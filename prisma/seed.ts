import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding DÉVO Dress database...')

  // Create Admin User
  const hashedPassword = await bcrypt.hash('Dharn@123', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'dharneeshthangavel1@gmail.com' },
    update: {},
    create: {
      name: 'DÉVO Admin',
      email: 'dharneeshthangavel1@gmail.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })
  console.log('✅ Admin user created:', admin.email)

  // Create demo customer
  const customerPassword = await bcrypt.hash('Customer@123', 12)
  await prisma.user.upsert({
    where: { email: 'demo@customer.com' },
    update: {},
    create: {
      name: 'Priya Sharma',
      email: 'demo@customer.com',
      password: customerPassword,
      role: 'CUSTOMER',
      phone: '+91 98765 43210',
    },
  })

  // Create Categories
  const categories = [
    { name: "Women's Collection", slug: 'women', description: 'Elegant dresses for the modern woman', imageUrl: '/images/categories/women.jpg' },
    { name: "Men's Collection", slug: 'men', description: 'Sophisticated style for men', imageUrl: '/images/categories/men.jpg' },
    { name: "Kids' Wear", slug: 'kids', description: 'Adorable fashion for little ones', imageUrl: '/images/categories/kids.jpg' },
    { name: 'Party Wear', slug: 'party-wear', description: 'Glamorous looks for every celebration', imageUrl: '/images/categories/party.jpg' },
    { name: 'Casual Wear', slug: 'casual-wear', description: 'Effortless everyday style', imageUrl: '/images/categories/casual.jpg' },
    { name: 'Ethnic Wear', slug: 'ethnic-wear', description: 'Celebrating cultural heritage in style', imageUrl: '/images/categories/ethnic.jpg' },
  ]

  const createdCategories: Record<string, string> = {}
  for (const cat of categories) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    })
    createdCategories[cat.slug] = created.id
  }
  console.log('✅ Categories created')

  // Create Products
  const products = [
    {
      name: 'Floral Maxi Dress',
      slug: 'floral-maxi-dress',
      description: 'A breathtaking floral maxi dress crafted from premium chiffon fabric. Perfect for summer evenings and garden parties. Features a delicate v-neckline, flowing silhouette, and intricate floral print.',
      price: 1999,
      stock: 50,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Blue', 'Rose', 'Ivory'],
      images: ['/images/products/floral-maxi-1.jpg', '/images/products/floral-maxi-2.jpg'],
      categorySlug: 'women',
      featured: true,
      trending: true,
    },
    {
      name: 'Royal Silk Saree',
      slug: 'royal-silk-saree',
      description: 'Exquisite Banarasi silk saree with gold zari work. A timeless piece that celebrates Indian craftsmanship. Includes a matching blouse piece.',
      price: 8999,
      stock: 20,
      sizes: ['Free Size'],
      colors: ['Gold', 'Maroon', 'Green'],
      images: ['/images/products/silk-saree-1.jpg'],
      categorySlug: 'ethnic-wear',
      featured: true,
      trending: false,
    },
    {
      name: 'Crystal Evening Gown',
      slug: 'crystal-evening-gown',
      description: 'Dazzling evening gown with Swarovski-inspired crystal embellishments. Floor-length silhouette with elegant draping. Perfect for galas and special occasions.',
      price: 12999,
      stock: 15,
      sizes: ['S', 'M', 'L'],
      colors: ['Black', 'Midnight Blue', 'Champagne'],
      images: ['/images/products/evening-gown-1.jpg'],
      categorySlug: 'party-wear',
      featured: true,
      trending: true,
    },
    {
      name: 'Linen Shirt Dress',
      slug: 'linen-shirt-dress',
      description: 'Minimalist linen shirt dress for effortless everyday elegance. Breathable fabric, button-front closure, and side pockets. A wardrobe essential.',
      price: 1499,
      stock: 80,
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: ['White', 'Beige', 'Sage Green'],
      images: ['/images/products/linen-dress-1.jpg'],
      categorySlug: 'casual-wear',
      featured: false,
      trending: true,
    },
    {
      name: 'Velvet Blazer Dress',
      slug: 'velvet-blazer-dress',
      description: 'Power meets elegance in this stunning velvet blazer dress. Sharp tailoring with a feminine touch. Oversized lapels and a cinched waist create an authoritative silhouette.',
      price: 3499,
      stock: 30,
      sizes: ['XS', 'S', 'M', 'L'],
      colors: ['Burgundy', 'Forest Green', 'Navy'],
      images: ['/images/products/velvet-blazer-1.jpg'],
      categorySlug: 'women',
      featured: true,
      trending: false,
    },
    {
      name: 'Anarkali Fusion Suit',
      slug: 'anarkali-fusion-suit',
      description: 'Contemporary Anarkali suit blending traditional Indian aesthetics with modern design. Georgette fabric with intricate embroidery. Comes with matching dupatta.',
      price: 4999,
      stock: 25,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Teal', 'Peach', 'Purple'],
      images: ['/images/products/anarkali-1.jpg'],
      categorySlug: 'ethnic-wear',
      featured: false,
      trending: true,
    },
    {
      name: 'Sequin Mini Dress',
      slug: 'sequin-mini-dress',
      description: 'Shine bright in this all-over sequin mini dress. Perfect for nightclub outings and bachelorette parties. Stretchy fabric ensures comfort while dancing.',
      price: 2799,
      stock: 40,
      sizes: ['XS', 'S', 'M', 'L'],
      colors: ['Gold', 'Silver', 'Rose Gold'],
      images: ['/images/products/sequin-mini-1.jpg'],
      categorySlug: 'party-wear',
      featured: false,
      trending: true,
    },
    {
      name: 'Classic Kurta Pajama',
      slug: 'classic-kurta-pajama',
      description: 'Elegant cotton kurta pajama set for men. Subtle embroidery on the collar and cuffs. Comfortable fit for festive occasions and casual gatherings.',
      price: 1799,
      stock: 60,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['White', 'Ivory', 'Light Blue'],
      images: ['/images/products/kurta-1.jpg'],
      categorySlug: 'men',
      featured: false,
      trending: false,
    },
    {
      name: 'Princess Tutu Dress',
      slug: 'princess-tutu-dress',
      description: 'Make your little one feel like royalty in this magical tutu dress. Layers of soft tulle with a satin bodice and bow detail. Perfect for birthdays and special events.',
      price: 899,
      stock: 35,
      sizes: ['2Y', '3Y', '4Y', '5Y', '6Y', '7Y'],
      colors: ['Pink', 'Lavender', 'Mint'],
      images: ['/images/products/tutu-dress-1.jpg'],
      categorySlug: 'kids',
      featured: false,
      trending: true,
    },
    {
      name: 'Wrap Midi Dress',
      slug: 'wrap-midi-dress',
      description: 'Versatile wrap midi dress that flatters every figure. V-neckline, adjustable tie waist, and flowing fabric make this a go-to piece for work and leisure.',
      price: 1699,
      stock: 55,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Terracotta', 'Navy', 'Emerald'],
      images: ['/images/products/wrap-midi-1.jpg'],
      categorySlug: 'casual-wear',
      featured: true,
      trending: false,
    },
    {
      name: 'Embroidered Lehenga',
      slug: 'embroidered-lehenga',
      description: 'Stunning bridal-inspired lehenga with heavy hand embroidery and mirror work. A showstopper piece for weddings and sangeet ceremonies. Includes blouse and dupatta.',
      price: 15999,
      stock: 10,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Red', 'Pink', 'Orange'],
      images: ['/images/products/lehenga-1.jpg'],
      categorySlug: 'ethnic-wear',
      featured: true,
      trending: true,
    },
    {
      name: 'Off-Shoulder Cocktail Dress',
      slug: 'off-shoulder-cocktail-dress',
      description: 'Sophisticated off-shoulder cocktail dress in premium crepe fabric. Asymmetric hem and ruched detail add a modern edge to classic elegance.',
      price: 3999,
      stock: 22,
      sizes: ['XS', 'S', 'M', 'L'],
      colors: ['Black', 'Coral', 'Dusty Rose'],
      images: ['/images/products/cocktail-dress-1.jpg'],
      categorySlug: 'party-wear',
      featured: false,
      trending: false,
    },
  ]

  for (const product of products) {
    const { categorySlug, ...productData } = product
    await prisma.product.upsert({
      where: { slug: productData.slug },
      update: {},
      create: {
        ...productData,
        categoryId: createdCategories[categorySlug],
      },
    })
  }
  console.log('✅ 12 products seeded')
  console.log('🎉 DÉVO Dress database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
