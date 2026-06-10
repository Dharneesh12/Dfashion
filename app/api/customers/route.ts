import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const customers = await prisma.user.findMany({
      where: { role: 'CUSTOMER' },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        createdAt: true,
        _count: {
          select: { orders: true }
        },
        orders: {
          select: {
            totalAmount: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
    })

    // Map to include total spend
    const formattedCustomers = customers.map(c => {
      const totalSpend = c.orders.reduce((sum, o) => sum + o.totalAmount, 0)
      return {
        id: c.id,
        name: c.name,
        email: c.email,
        phone: c.phone,
        createdAt: c.createdAt,
        orderCount: c._count.orders,
        totalSpend
      }
    })

    return NextResponse.json(formattedCustomers)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
