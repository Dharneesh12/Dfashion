import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const role = (session.user as any).role
    const userId = (session.user as any).id

    if (role === 'ADMIN') {
      const orders = await prisma.order.findMany({
        include: {
          user: { select: { name: true, email: true } },
          orderItems: { include: { product: true } }
        },
        orderBy: { createdAt: 'desc' }
      })
      return NextResponse.json(orders)
    } else {
      const orders = await prisma.order.findMany({
        where: { userId },
        include: {
          orderItems: { include: { product: true } }
        },
        orderBy: { createdAt: 'desc' }
      })
      return NextResponse.json(orders)
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized. Please login to place an order.' }, { status: 401 })
    }

    const userId = (session.user as any).id
    const body = await req.json()
    const { items, shippingAddress, paymentMethod } = body

    if (!items || items.length === 0 || !shippingAddress) {
      return NextResponse.json({ error: 'Missing order details' }, { status: 400 })
    }

    // Calculate total amount from products in DB
    let totalAmount = 0
    const itemsToCreate = []

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId }
      })
      if (!product) {
        return NextResponse.json({ error: `Product ${item.name} not found` }, { status: 404 })
      }
      if (product.stock < item.quantity) {
        return NextResponse.json({ error: `Product ${product.name} is out of stock or insufficient stock.` }, { status: 400 })
      }

      totalAmount += product.price * item.quantity
      itemsToCreate.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
        size: item.size || null,
        color: item.color || null,
      })
    }

    // Start a transaction to create order, order items and decrease product stock
    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          userId,
          totalAmount,
          shippingAddress,
          paymentMethod: paymentMethod || 'COD',
          orderItems: {
            create: itemsToCreate
          }
        },
        include: {
          orderItems: true
        }
      })

      // Update product stocks
      for (const item of itemsToCreate) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: {
              decrement: item.quantity
            }
          }
        })
      }

      return newOrder
    })

    return NextResponse.json(order)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
