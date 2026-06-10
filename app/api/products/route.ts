import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { slugify } from '@/lib/utils'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const featured = searchParams.get('featured')
    const trending = searchParams.get('trending')
    const categorySlug = searchParams.get('category')
    const search = searchParams.get('search')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')

    const where: any = {}

    if (featured === 'true') {
      where.featured = true
    }
    if (trending === 'true') {
      where.trending = true
    }
    if (categorySlug) {
      where.category = { slug: categorySlug }
    }
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ]
    }
    if (minPrice || maxPrice) {
      where.price = {}
      if (minPrice) where.price.gte = parseFloat(minPrice)
      if (maxPrice) where.price.lte = parseFloat(maxPrice)
    }

    const products = await prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(products)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { name, categoryId, description, price, stock, sizes, colors, images, featured, trending } = body

    if (!name || !categoryId || !description || price === undefined || stock === undefined) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    const slug = slugify(name) + '-' + Math.floor(Math.random() * 1000)

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        categoryId,
        description,
        price: parseFloat(price),
        stock: parseInt(stock),
        sizes: sizes || [],
        colors: colors || [],
        images: images || [],
        featured: !!featured,
        trending: !!trending,
      },
    })

    return NextResponse.json(product)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
