'use client'
// Link component replaced with anchor tags
import { ArrowRight, Sparkles, Star, ChevronRight } from 'lucide-react'

const FEATURED_PRODUCTS = [
  { id: '1', name: 'Floral Maxi Dress', category: "Women's Collection", price: 1999, slug: 'floral-maxi-dress', badge: 'New', color: '#C9A84C' },
  { id: '2', name: 'Crystal Evening Gown', category: 'Party Wear', price: 12999, slug: 'crystal-evening-gown', badge: 'Trending', color: '#8B5CF6' },
  { id: '3', name: 'Royal Silk Saree', category: 'Ethnic Wear', price: 8999, slug: 'royal-silk-saree', badge: 'Bestseller', color: '#EC4899' },
  { id: '4', name: 'Velvet Blazer Dress', category: "Women's Collection", price: 3499, slug: 'velvet-blazer-dress', badge: 'Featured', color: '#10B981' },
]

const CATEGORIES = [
  { name: "Women's", slug: 'women', emoji: '👗', desc: '120+ Styles' },
  { name: 'Ethnic', slug: 'ethnic-wear', emoji: '🥻', desc: '80+ Styles' },
  { name: 'Party', slug: 'party-wear', emoji: '✨', desc: '60+ Styles' },
  { name: 'Casual', slug: 'casual-wear', emoji: '🌿', desc: '90+ Styles' },
  { name: "Men's", slug: 'men', emoji: '👔', desc: '50+ Styles' },
  { name: "Kids'", slug: 'kids', emoji: '🎀', desc: '40+ Styles' },
]

const STATS = [
  { value: '10K+', label: 'Happy Customers' },
  { value: '500+', label: 'Unique Styles' },
  { value: '6', label: 'Collections' },
  { value: '4.9★', label: 'Average Rating' },
]

function ProductPlaceholder({ product }: { product: typeof FEATURED_PRODUCTS[0] }) {
  return (
    <a href={`/products/${product.slug}`} className="product-card" style={{ display: 'block', textDecoration: 'none' }}>
      <div className="product-card-img">
        {/* Artistic placeholder */}
        <div style={{
          width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: `radial-gradient(ellipse at 30% 30%, ${product.color}22 0%, transparent 60%), var(--bg-elevated)`,
          flexDirection: 'column', gap: '0.5rem'
        }}>
          <div style={{ fontSize: '4rem', lineHeight: 1 }}>
            {product.category.includes('Women') ? '👗' : product.category.includes('Party') ? '✨' : product.category.includes('Ethnic') ? '🥻' : '👔'}
          </div>
          <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            {product.category}
          </div>
        </div>
        <div className="product-card-overlay">
          <button className="btn btn-gold btn-sm" style={{ flex: 1 }}>Quick View</button>
          <button className="btn btn-outline btn-sm">♡</button>
        </div>
        <div className="product-card-badge">
          <span className="badge badge-gold">{product.badge}</span>
        </div>
      </div>
      <div className="product-card-body">
        <p className="product-card-category">{product.category}</p>
        <h3 className="product-card-name">{product.name}</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
          <span className="product-card-price">₹{product.price.toLocaleString('en-IN')}</span>
          <div style={{ display: 'flex', gap: '4px' }}>
            {['#C9A84C', '#1a1a1a', '#e2d9d0'].map((c, i) => (
              <span key={i} className="color-dot" style={{ backgroundColor: c, width: 14, height: 14, border: '1.5px solid var(--border-subtle)' }} />
            ))}
          </div>
        </div>
      </div>
    </a>
  )
}

export default function HomePage() {
  return (
    <div style={{ paddingTop: 0 }}>

      {/* ── OFFERS STRIP ── */}
      <div className="offers-strip">
        <div className="offers-strip-inner">
          {Array(8).fill(null).map((_, i) => (
            <span key={i} className="offers-strip-item">
              <Sparkles size={12} />
              Free Shipping on orders above ₹999
              <span style={{ opacity: 0.4 }}>•</span>
              New Collection — 30% off first order
              <span style={{ opacity: 0.4 }}>•</span>
              Easy Returns within 15 days
              <Sparkles size={12} />
            </span>
          ))}
        </div>
      </div>

      {/* ── HERO SECTION ── */}
      <section className="hero" style={{ paddingTop: 0, minHeight: 'calc(100vh - 36px)' }}>
        <div className="hero-bg" />
        <div className="hero-grid-line" />
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', padding: '6rem var(--section-px)' }}>
          <div className="animate-fadeUp">
            <span className="section-label">New Season 2024</span>
            <h1 style={{ marginBottom: '1.5rem', fontWeight: 300 }}>
              Wear Your
              <br />
              <span className="gold-text" style={{ fontStyle: 'italic', fontWeight: 500 }}>Story</span>
            </h1>
            <p style={{ fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: '480px', color: 'var(--text-secondary)' }}>
              Discover handpicked fashion that speaks to every occasion — from silk sarees to sequin gowns, 
              casual linen to bridal lehengas. DÉVO Dress is where elegance finds you.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="/shop" className="btn btn-gold btn-lg">
                Shop Now <ArrowRight size={16} />
              </a>
              <a href="/categories" className="btn btn-outline btn-lg">
                Explore Collections
              </a>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border-subtle)' }}>
              {STATS.map((s) => (
                <div key={s.label}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--gold-400)', fontWeight: 500 }}>{s.value}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual */}
          <div className="animate-fadeUp delay-200" style={{ position: 'relative' }}>
            <div style={{
              aspectRatio: '3/4', borderRadius: '4px', overflow: 'hidden',
              background: 'radial-gradient(ellipse at 30% 20%, rgba(201,168,76,0.15) 0%, transparent 60%), var(--bg-elevated)',
              border: '1px solid var(--border-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', gap: '1rem', position: 'relative'
            }}>
              <div style={{ fontSize: '8rem', lineHeight: 1, filter: 'drop-shadow(0 8px 32px rgba(201,168,76,0.3))' }}>👗</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--text-primary)', opacity: 0.5 }}>
                New Arrivals
              </div>
              {/* Floating badge */}
              <div style={{
                position: 'absolute', top: '1.5rem', right: '1.5rem',
                background: 'var(--gold-gradient)', color: '#0A0A0B',
                padding: '0.5rem 1rem', borderRadius: '2px',
                fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase'
              }}>
                Season 2024
              </div>
            </div>
            {/* Decorative card */}
            <div className="glass" style={{
              position: 'absolute', bottom: '-1.5rem', left: '-1.5rem',
              padding: '1.25rem 1.5rem', borderRadius: '3px', minWidth: '200px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="var(--gold-400)" color="var(--gold-400)" />)}
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-primary)', margin: 0, fontWeight: 500 }}>
                "Absolutely stunning quality!"
              </p>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: '0.25rem 0 0' }}>— Priya S., Mumbai</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-label">Explore</span>
            <h2>Shop by Collection</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '1rem' }}>
            {CATEGORIES.map((cat) => (
              <a key={cat.slug} href={`/shop?category=${cat.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ padding: '1.75rem 1rem', textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{cat.emoji}</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    {cat.name}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>{cat.desc}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '3rem' }}>
            <div>
              <span className="section-label">Handpicked</span>
              <h2>New Arrivals</h2>
            </div>
            <a href="/shop" className="btn btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              View All <ChevronRight size={16} />
            </a>
          </div>
          <div className="grid-products">
            {FEATURED_PRODUCTS.map((p) => (
              <ProductPlaceholder key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TRENDING BANNER ── */}
      <section style={{ background: 'var(--bg-secondary)', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
            <div>
              <span className="section-label">Trending Now</span>
              <h2 style={{ marginBottom: '1rem' }}>The Ethnic<br /><span className="gold-text" style={{ fontStyle: 'italic' }}>Revival</span></h2>
              <p style={{ marginBottom: '2rem', maxWidth: '400px', lineHeight: 1.8 }}>
                Step into the season with our curated ethnic wear — Banarasi silks, hand-embroidered lehengas, and contemporary Anarkali suits that celebrate India's rich textile heritage.
              </p>
              <a href="/shop?category=ethnic-wear" className="btn btn-gold">
                Explore Ethnic Wear <ArrowRight size={16} />
              </a>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {['🥻', '💎', '🪔', '🌺'].map((emoji, i) => (
                <div key={i} className="card" style={{
                  aspectRatio: i % 2 === 0 ? '3/4' : '1',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '3rem',
                  background: `radial-gradient(ellipse at 50% 30%, rgba(201,168,76,${0.05 + i * 0.02}) 0%, transparent 60%), var(--bg-card)`
                }}>
                  {emoji}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-label">Loved by Thousands</span>
            <h2>What Our Customers Say</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {[
              { name: 'Ananya K.', city: 'Mumbai', review: 'The Floral Maxi Dress is everything! Perfect fit, gorgeous quality. Wore it to a wedding and got so many compliments.', rating: 5 },
              { name: 'Deepika R.', city: 'Delhi', review: 'Ordered the Silk Saree for my sister\'s wedding. The packaging was luxurious and the saree exceeded all expectations.', rating: 5 },
              { name: 'Meera P.', city: 'Bangalore', review: 'Fast delivery, authentic quality, and the sizing guide was spot on. DÉVO Dress is my go-to for all occasions now!', rating: 5 },
            ].map((t, i) => (
              <div key={i} className="card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '1rem' }}>
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={14} fill="var(--gold-400)" color="var(--gold-400)" />)}
                </div>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.75, marginBottom: '1.5rem', color: 'var(--text-primary)', fontStyle: 'italic' }}>
                  "{t.review}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--gold-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>{t.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="newsletter-section">
        <div className="container" style={{ maxWidth: '600px' }}>
          <span className="section-label">Stay in Style</span>
          <h2 style={{ marginBottom: '1rem' }}>Join the DÉVO Circle</h2>
          <p style={{ marginBottom: '2rem' }}>Get exclusive access to new arrivals, private sales, and style inspiration delivered to your inbox.</p>
          <div style={{ display: 'flex', gap: '0.75rem', maxWidth: '480px', margin: '0 auto' }}>
            <input className="input" type="email" placeholder="Enter your email address" id="newsletter-email" />
            <button className="btn btn-gold">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  )
}
