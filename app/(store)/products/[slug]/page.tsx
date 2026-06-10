'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ShoppingBag, Heart, ChevronRight, Star, Shield, Truck, RotateCcw } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import toast from 'react-hot-toast'

const PRODUCTS: Record<string, any> = {
  'floral-maxi-dress': { name: 'Floral Maxi Dress', category: "Women's Collection", price: 1999, description: 'A breathtaking floral maxi dress crafted from premium chiffon fabric. Perfect for summer evenings and garden parties. Features a delicate v-neckline, flowing silhouette, and intricate floral print that catches the light beautifully.', sizes: ['XS','S','M','L','XL'], colors: ['Blue','Rose','Ivory'], badge: 'New Arrival', emoji: '👗', rating: 4.8, reviews: 124, stock: 50, sku: 'DV-WM-001' },
  'crystal-evening-gown': { name: 'Crystal Evening Gown', category: 'Party Wear', price: 12999, description: 'Dazzling evening gown with Swarovski-inspired crystal embellishments. Floor-length silhouette with elegant draping. Perfect for galas, award nights, and special celebrations. The crystals catch every ray of light.', sizes: ['S','M','L'], colors: ['Black','Midnight Blue','Champagne'], badge: 'Trending', emoji: '✨', rating: 4.9, reviews: 87, stock: 15, sku: 'DV-PW-002' },
  'royal-silk-saree': { name: 'Royal Silk Saree', category: 'Ethnic Wear', price: 8999, description: 'Exquisite Banarasi silk saree with gold zari work. A timeless piece that celebrates Indian craftsmanship at its finest. Includes a matching unstitched blouse piece. Dry clean recommended.', sizes: ['Free Size'], colors: ['Gold','Maroon','Green'], badge: 'Bestseller', emoji: '🥻', rating: 4.9, reviews: 203, stock: 20, sku: 'DV-EW-003' },
  'linen-shirt-dress': { name: 'Linen Shirt Dress', category: 'Casual Wear', price: 1499, description: 'Minimalist linen shirt dress for effortless everyday elegance. Breathable fabric, button-front closure, and practical side pockets. A wardrobe essential that transitions from desk to dinner with ease.', sizes: ['XS','S','M','L','XL','XXL'], colors: ['White','Beige','Sage Green'], badge: '', emoji: '🌿', rating: 4.7, reviews: 341, stock: 80, sku: 'DV-CW-004' },
  'velvet-blazer-dress': { name: 'Velvet Blazer Dress', category: "Women's Collection", price: 3499, description: 'Power meets elegance in this stunning velvet blazer dress. Sharp tailoring with a feminine touch. Oversized lapels and a cinched waist create an authoritative silhouette perfect for boardrooms and events.', sizes: ['XS','S','M','L'], colors: ['Burgundy','Forest Green','Navy'], badge: 'Featured', emoji: '👔', rating: 4.8, reviews: 96, stock: 30, sku: 'DV-WM-005' },
  'anarkali-fusion-suit': { name: 'Anarkali Fusion Suit', category: 'Ethnic Wear', price: 4999, description: 'Contemporary Anarkali suit blending traditional Indian aesthetics with modern design. Georgette fabric with intricate embroidery at the hem and yoke. Comes with matching churidar and dupatta.', sizes: ['S','M','L','XL','XXL'], colors: ['Teal','Peach','Purple'], badge: '', emoji: '🥻', rating: 4.6, reviews: 78, stock: 25, sku: 'DV-EW-006' },
  'sequin-mini-dress': { name: 'Sequin Mini Dress', category: 'Party Wear', price: 2799, description: 'Shine bright in this all-over sequin mini dress. Perfect for nightclub outings and bachelorette parties. Stretchy fabric ensures you can dance all night in comfort.', sizes: ['XS','S','M','L'], colors: ['Gold','Silver','Rose Gold'], badge: 'Hot', emoji: '💃', rating: 4.7, reviews: 156, stock: 40, sku: 'DV-PW-007' },
  'classic-kurta-pajama': { name: 'Classic Kurta Pajama', category: "Men's Collection", price: 1799, description: 'Elegant cotton kurta pajama set for men. Subtle embroidery on the collar and cuffs adds sophistication. Comfortable fit perfect for festive occasions, Eid, Diwali, and casual gatherings.', sizes: ['S','M','L','XL','XXL'], colors: ['White','Ivory','Light Blue'], badge: '', emoji: '👘', rating: 4.5, reviews: 189, stock: 60, sku: 'DV-MN-008' },
  'princess-tutu-dress': { name: 'Princess Tutu Dress', category: "Kids' Wear", price: 899, description: "Make your little one feel like royalty in this magical tutu dress. Layers of soft tulle with a satin bodice and bow detail. Perfect for birthdays, dance recitals, and special family events.", sizes: ['2Y','3Y','4Y','5Y','6Y','7Y'], colors: ['Pink','Lavender','Mint'], badge: '', emoji: '🎀', rating: 4.9, reviews: 234, stock: 35, sku: 'DV-KD-009' },
  'wrap-midi-dress': { name: 'Wrap Midi Dress', category: 'Casual Wear', price: 1699, description: 'Versatile wrap midi dress that flatters every figure. V-neckline, adjustable tie waist, and flowing fabric make this a go-to piece for work meetings and weekend brunches alike.', sizes: ['XS','S','M','L','XL'], colors: ['Terracotta','Navy','Emerald'], badge: 'New', emoji: '🌸', rating: 4.8, reviews: 112, stock: 55, sku: 'DV-CW-010' },
  'embroidered-lehenga': { name: 'Embroidered Lehenga', category: 'Ethnic Wear', price: 15999, description: 'Stunning bridal-inspired lehenga with heavy hand embroidery and real mirror work. A showstopper piece for weddings, sangeet ceremonies, and receptions. Includes heavily embellished blouse and dupatta.', sizes: ['S','M','L','XL'], colors: ['Red','Pink','Orange'], badge: 'Bridal', emoji: '👰', rating: 5.0, reviews: 67, stock: 10, sku: 'DV-EW-011' },
  'off-shoulder-cocktail-dress': { name: 'Off-Shoulder Cocktail Dress', category: 'Party Wear', price: 3999, description: 'Sophisticated off-shoulder cocktail dress in premium crepe fabric. Asymmetric hem and ruched detail add a modern edge to classic evening elegance. A confident, head-turning choice.', sizes: ['XS','S','M','L'], colors: ['Black','Coral','Dusty Rose'], badge: '', emoji: '🍸', rating: 4.7, reviews: 93, stock: 22, sku: 'DV-PW-012' },
}

const COLOR_MAP: Record<string, string> = {
  'Black': '#111', 'White': '#f5f0e8', 'Ivory': '#f5f0e8', 'Gold': '#C9A84C',
  'Red': '#EF4444', 'Blue': '#3B82F6', 'Midnight Blue': '#1e3a6e', 'Navy': '#1e3a8a',
  'Pink': '#EC4899', 'Rose': '#FB7185', 'Maroon': '#7F1D1D', 'Teal': '#14B8A6',
  'Peach': '#FBBF24', 'Burgundy': '#9F1239', 'Terracotta': '#C2410C', 'Silver': '#9CA3AF',
  'Coral': '#F97316', 'Green': '#16A34A', 'Sage Green': '#84CC16', 'Beige': '#D6B896',
  'Forest Green': '#166534', 'Purple': '#7C3AED', 'Lavender': '#C084FC',
  'Mint': '#6EE7B7', 'Orange': '#EA580C', 'Emerald': '#059669', 'Champagne': '#F5E6A3',
  'Rose Gold': '#E8B4B8', 'Dusty Rose': '#D4868A', 'Light Blue': '#93C5FD',
}

export default function ProductDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const product = PRODUCTS[slug]
  const addItem = useCartStore(s => s.addItem)

  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [qty, setQty] = useState(1)
  const [activeImg, setActiveImg] = useState(0)

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '8rem 2rem' }}>
        <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🔍</div>
        <h2>Product not found</h2>
        <Link href="/shop" className="btn btn-gold" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
          Back to Shop
        </Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    if (!selectedSize) { toast.error('Please select a size'); return }
    if (!selectedColor) { toast.error('Please select a color'); return }
    addItem({ id: `${slug}-${selectedSize}-${selectedColor}`, productId: slug, name: product.name, price: product.price, image: '', quantity: qty, size: selectedSize, color: selectedColor, category: product.category })
    toast.success(`${product.name} added to cart! 🛍️`)
  }

  const imgs = Array(4).fill(product.emoji)

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '5rem' }}>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link href="/">Home</Link>
        <ChevronRight size={14} />
        <Link href="/shop">Shop</Link>
        <ChevronRight size={14} />
        <Link href={`/shop?category=${product.category}`}>{product.category}</Link>
        <ChevronRight size={14} />
        <span style={{ color: 'var(--text-secondary)' }}>{product.name}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
        {/* Gallery */}
        <div>
          <div className="gallery-main">
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(ellipse at 40% 30%, rgba(201,168,76,0.1) 0%, transparent 60%), var(--bg-elevated)', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ fontSize: '10rem', lineHeight: 1 }}>{imgs[activeImg]}</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>{product.category}</div>
            </div>
            {product.badge && (
              <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                <span className="badge badge-gold">{product.badge}</span>
              </div>
            )}
          </div>
          <div className="gallery-thumbs">
            {imgs.map((em, i) => (
              <div key={i} className={`gallery-thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', background: 'var(--bg-elevated)', cursor: 'pointer' }}>
                {em}
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div style={{ position: 'sticky', top: 'calc(var(--navbar-h) + 2rem)' }}>
          <div style={{ marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold-500)' }}>
              {product.category}
            </span>
          </div>
          <h1 style={{ fontWeight: 400, marginBottom: '1rem', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>{product.name}</h1>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', gap: '2px' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} fill={i < Math.floor(product.rating) ? 'var(--gold-400)' : 'none'} color="var(--gold-400)" />
              ))}
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 600 }}>{product.rating}</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div style={{ marginBottom: '1.75rem' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--gold-400)', fontWeight: 500 }}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '0.75rem' }}>Incl. of all taxes</span>
          </div>

          <div className="divider" />

          {/* Color Selector */}
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
              Color: {selectedColor && <span style={{ color: 'var(--gold-400)', textTransform: 'none', letterSpacing: 0 }}>{selectedColor}</span>}
            </p>
            <div style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap' }}>
              {product.colors.map((c: string) => (
                <button key={c} title={c} onClick={() => setSelectedColor(c)}
                  style={{
                    width: 32, height: 32, borderRadius: '50%', border: `2px solid ${selectedColor === c ? 'var(--gold-500)' : 'var(--border-subtle)'}`,
                    background: COLOR_MAP[c] || '#888', cursor: 'pointer',
                    outline: selectedColor === c ? '2px solid var(--gold-300)' : 'none', outlineOffset: 2,
                    transition: 'all 0.15s ease'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div style={{ marginBottom: '1.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <p style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                Size: {selectedSize && <span style={{ color: 'var(--gold-400)', textTransform: 'none', letterSpacing: 0 }}>{selectedSize}</span>}
              </p>
              <button className="btn-ghost btn" style={{ fontSize: '0.72rem', padding: '0', color: 'var(--gold-500)' }}>Size Guide</button>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {product.sizes.map((s: string) => (
                <button key={s} className={`size-btn ${selectedSize === s ? 'active' : ''}`} onClick={() => setSelectedSize(s)}>{s}</button>
              ))}
            </div>
          </div>

          {/* Qty + CTA */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', alignItems: 'center' }}>
            <div className="qty-control">
              <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span className="qty-val">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button className="btn btn-gold" style={{ flex: 1 }} onClick={handleAddToCart} id="add-to-cart-btn">
              <ShoppingBag size={16} /> Add to Cart
            </button>
            <button className="nav-icon-btn" title="Add to Wishlist" aria-label="Wishlist">
              <Heart size={18} strokeWidth={1.5} />
            </button>
          </div>

          <Link href="/cart" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginBottom: '1.5rem' }} onClick={handleAddToCart}>
            Buy Now
          </Link>

          {/* Trust Badges */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {[
              { icon: Truck, label: 'Free Shipping', sub: 'On orders ₹999+' },
              { icon: Shield, label: 'Secure Payment', sub: '100% safe' },
              { icon: RotateCcw, label: 'Easy Returns', sub: '15 day policy' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: '130px' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(201,168,76,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={16} color="var(--gold-400)" />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>{label}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="divider" />

          {/* Description */}
          <div>
            <p style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              Description
            </p>
            <p style={{ lineHeight: 1.85, fontSize: '0.95rem' }}>{product.description}</p>
            <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              SKU: {product.sku} · In Stock: {product.stock} units
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
