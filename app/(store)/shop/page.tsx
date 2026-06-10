'use client'
import { useState } from 'react'
import Link from 'next/link'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'

const PRODUCTS = [
  { id: '1', name: 'Floral Maxi Dress', category: "Women's Collection", categorySlug: 'women', price: 1999, slug: 'floral-maxi-dress', badge: 'New', sizes: ['XS','S','M','L','XL'], colors: ['Blue','Rose','Ivory'], emoji: '👗' },
  { id: '2', name: 'Crystal Evening Gown', category: 'Party Wear', categorySlug: 'party-wear', price: 12999, slug: 'crystal-evening-gown', badge: 'Trending', sizes: ['S','M','L'], colors: ['Black','Midnight Blue'], emoji: '✨' },
  { id: '3', name: 'Royal Silk Saree', category: 'Ethnic Wear', categorySlug: 'ethnic-wear', price: 8999, slug: 'royal-silk-saree', badge: 'Bestseller', sizes: ['Free Size'], colors: ['Gold','Maroon'], emoji: '🥻' },
  { id: '4', name: 'Linen Shirt Dress', category: 'Casual Wear', categorySlug: 'casual-wear', price: 1499, slug: 'linen-shirt-dress', badge: '', sizes: ['XS','S','M','L','XL','XXL'], colors: ['White','Beige','Sage Green'], emoji: '🌿' },
  { id: '5', name: 'Velvet Blazer Dress', category: "Women's Collection", categorySlug: 'women', price: 3499, slug: 'velvet-blazer-dress', badge: 'Featured', sizes: ['XS','S','M','L'], colors: ['Burgundy','Forest Green'], emoji: '👔' },
  { id: '6', name: 'Anarkali Fusion Suit', category: 'Ethnic Wear', categorySlug: 'ethnic-wear', price: 4999, slug: 'anarkali-fusion-suit', badge: '', sizes: ['S','M','L','XL','XXL'], colors: ['Teal','Peach','Purple'], emoji: '🥻' },
  { id: '7', name: 'Sequin Mini Dress', category: 'Party Wear', categorySlug: 'party-wear', price: 2799, slug: 'sequin-mini-dress', badge: 'Hot', sizes: ['XS','S','M','L'], colors: ['Gold','Silver'], emoji: '💃' },
  { id: '8', name: 'Classic Kurta Pajama', category: "Men's Collection", categorySlug: 'men', price: 1799, slug: 'classic-kurta-pajama', badge: '', sizes: ['S','M','L','XL','XXL'], colors: ['White','Ivory'], emoji: '👘' },
  { id: '9', name: 'Princess Tutu Dress', category: "Kids' Wear", categorySlug: 'kids', price: 899, slug: 'princess-tutu-dress', badge: '', sizes: ['2Y','3Y','4Y','5Y'], colors: ['Pink','Lavender'], emoji: '🎀' },
  { id: '10', name: 'Wrap Midi Dress', category: 'Casual Wear', categorySlug: 'casual-wear', price: 1699, slug: 'wrap-midi-dress', badge: 'New', sizes: ['XS','S','M','L','XL'], colors: ['Terracotta','Navy'], emoji: '🌸' },
  { id: '11', name: 'Embroidered Lehenga', category: 'Ethnic Wear', categorySlug: 'ethnic-wear', price: 15999, slug: 'embroidered-lehenga', badge: 'Bridal', sizes: ['S','M','L','XL'], colors: ['Red','Pink'], emoji: '👰' },
  { id: '12', name: 'Off-Shoulder Cocktail Dress', category: 'Party Wear', categorySlug: 'party-wear', price: 3999, slug: 'off-shoulder-cocktail-dress', badge: '', sizes: ['XS','S','M','L'], colors: ['Black','Coral'], emoji: '🍸' },
]

const CATEGORIES = ['All', "Women's Collection", 'Ethnic Wear', 'Party Wear', 'Casual Wear', "Men's Collection", "Kids' Wear"]
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const SORT_OPTIONS = ['Latest', 'Price: Low to High', 'Price: High to Low', 'Most Popular']

export default function ShopPage() {
  const [selectedCat, setSelectedCat] = useState('All')
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [priceMax, setPriceMax] = useState(20000)
  const [sortBy, setSortBy] = useState('Latest')
  const [showFilters, setShowFilters] = useState(false)

  const toggleSize = (s: string) =>
    setSelectedSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])

  let filtered = PRODUCTS.filter(p => {
    if (selectedCat !== 'All' && p.category !== selectedCat) return false
    if (p.price > priceMax) return false
    if (selectedSizes.length > 0 && !p.sizes.some(s => selectedSizes.includes(s))) return false
    return true
  })

  if (sortBy === 'Price: Low to High') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sortBy === 'Price: High to Low') filtered = [...filtered].sort((a, b) => b.price - a.price)

  return (
    <div>
      {/* Page Hero */}
      <div className="page-hero">
        <span className="section-label">Our Collections</span>
        <h1 style={{ fontWeight: 300, marginBottom: '0.5rem' }}>Shop All Styles</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          {filtered.length} products
        </p>
      </div>

      <div className="container section">
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {CATEGORIES.map(c => (
              <button
                key={c}
                onClick={() => setSelectedCat(c)}
                className={`btn btn-sm ${selectedCat === c ? 'btn-gold' : 'btn-outline'}`}
                style={{ borderRadius: '100px' }}
              >
                {c}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <button className="btn btn-outline btn-sm" onClick={() => setShowFilters(!showFilters)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <SlidersHorizontal size={14} /> Filters
            </button>
            <div style={{ position: 'relative' }}>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="input"
                style={{ padding: '0.5rem 2rem 0.5rem 1rem', fontSize: '0.8rem', width: 'auto', appearance: 'none', cursor: 'pointer' }}
                id="sort-select"
              >
                {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown size={14} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />
            </div>
          </div>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            <div>
              <p className="filter-label">Price Range</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <input type="range" min={500} max={20000} step={500} value={priceMax} onChange={e => setPriceMax(+e.target.value)}
                  style={{ flex: 1, accentColor: 'var(--gold-500)' }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--gold-400)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  ₹{priceMax.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
            <div>
              <p className="filter-label">Sizes</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {SIZES.map(s => (
                  <button key={s} className={`size-btn ${selectedSizes.includes(s) ? 'active' : ''}`} onClick={() => toggleSize(s)}>{s}</button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button className="btn btn-outline btn-sm" onClick={() => { setSelectedSizes([]); setPriceMax(20000); setSelectedCat('All') }}>
                <X size={14} /> Clear All
              </button>
            </div>
          </div>
        )}

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '6rem 0' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
            <h3 style={{ marginBottom: '0.5rem' }}>No products found</h3>
            <p style={{ color: 'var(--text-muted)' }}>Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid-products">
            {filtered.map((p) => (
              <Link key={p.id} href={`/products/${p.slug}`} className="product-card" style={{ display: 'block', textDecoration: 'none' }}>
                <div className="product-card-img">
                  <div style={{
                    width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'var(--bg-elevated)', flexDirection: 'column', gap: '0.75rem'
                  }}>
                    <div style={{ fontSize: '5rem', lineHeight: 1 }}>{p.emoji}</div>
                    <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
                      {p.category}
                    </div>
                  </div>
                  <div className="product-card-overlay">
                    <button className="btn btn-gold btn-sm" style={{ flex: 1 }}>Quick View</button>
                  </div>
                  {p.badge && (
                    <div className="product-card-badge">
                      <span className="badge badge-gold">{p.badge}</span>
                    </div>
                  )}
                </div>
                <div className="product-card-body">
                  <p className="product-card-category">{p.category}</p>
                  <h3 className="product-card-name">{p.name}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                    <span className="product-card-price">₹{p.price.toLocaleString('en-IN')}</span>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {p.colors.slice(0, 3).map((c, i) => (
                        <span key={i} title={c} style={{
                          width: 14, height: 14, borderRadius: '50%',
                          border: '1.5px solid var(--border-subtle)',
                          background: c === 'Black' ? '#111' : c === 'White' || c === 'Ivory' ? '#f5f0e8' : c === 'Gold' ? '#C9A84C' : c === 'Red' ? '#EF4444' : c === 'Blue' || c === 'Midnight Blue' || c === 'Navy' ? '#3B82F6' : c === 'Pink' || c === 'Rose' ? '#EC4899' : c === 'Maroon' ? '#7F1D1D' : c === 'Teal' ? '#14B8A6' : c === 'Peach' ? '#FBBF24' : c === 'Burgundy' ? '#9F1239' : c === 'Terracotta' ? '#C2410C' : c === 'Silver' ? '#9CA3AF' : c === 'Coral' ? '#F97316' : '#C9A84C'
                        }} />
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
