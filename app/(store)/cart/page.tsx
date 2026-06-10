'use client'
import Link from 'next/link'
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/lib/utils'

export default function CartPage() {
  const { items, removeItem, updateQty, total } = useCartStore()
  const subtotal = total()
  const shipping = subtotal >= 999 ? 0 : 99
  const grand = subtotal + shipping

  if (items.length === 0) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1.5rem', textAlign: 'center', padding: '4rem 2rem' }}>
        <ShoppingBag size={80} strokeWidth={0.8} color="var(--text-muted)" />
        <h2 style={{ fontWeight: 300 }}>Your cart is empty</h2>
        <p style={{ color: 'var(--text-muted)' }}>Add something beautiful to get started</p>
        <Link href="/shop" className="btn btn-gold btn-lg">
          Explore Collections <ArrowRight size={16} />
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="page-hero">
        <span className="section-label">My Bag</span>
        <h1 style={{ fontWeight: 300 }}>Shopping Cart</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{items.length} item{items.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="container section" style={{ paddingTop: '3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2.5rem', alignItems: 'start' }}>
          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-img" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>
                  🛍️
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <div>
                      <p style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{item.category}</p>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: '1.1rem', color: 'var(--text-primary)' }}>{item.name}</h4>
                    </div>
                    <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--gold-400)', fontWeight: 500, whiteSpace: 'nowrap' }}>
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    {item.size && <span>Size: <strong style={{ color: 'var(--text-secondary)' }}>{item.size}</strong></span>}
                    {item.color && <span>Color: <strong style={{ color: 'var(--text-secondary)' }}>{item.color}</strong></span>}
                    <span>Unit: <strong style={{ color: 'var(--text-secondary)' }}>{formatPrice(item.price)}</strong></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div className="qty-control">
                      <button className="qty-btn" onClick={() => updateQty(item.productId, item.quantity - 1, item.size, item.color)}>−</button>
                      <span className="qty-val">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQty(item.productId, item.quantity + 1, item.size, item.color)}>+</button>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId, item.size, item.color)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', transition: 'color 0.15s ease' }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#EF4444'}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'}
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '1rem' }}>
              <Link href="/shop" className="btn btn-outline btn-sm">Continue Shopping</Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="card" style={{ padding: '2rem', position: 'sticky', top: 'calc(var(--navbar-h) + 1.5rem)' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, marginBottom: '1.5rem', fontSize: '1.4rem' }}>Order Summary</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{formatPrice(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                <span style={{ color: shipping === 0 ? '#34A853' : 'var(--text-primary)', fontWeight: 500 }}>
                  {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                </span>
              </div>
              {shipping > 0 && (
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'var(--bg-elevated)', padding: '0.5rem 0.75rem', borderRadius: '2px' }}>
                  Add {formatPrice(999 - subtotal)} more for free shipping!
                </p>
              )}
            </div>

            <div className="divider" style={{ margin: '0 0 1.25rem' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.75rem' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--text-primary)' }}>Total</span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--gold-400)', fontWeight: 500 }}>{formatPrice(grand)}</span>
            </div>

            {/* Coupon */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <input className="input" placeholder="Coupon code" style={{ fontSize: '0.85rem' }} id="coupon-input" />
              <button className="btn btn-outline btn-sm" style={{ whiteSpace: 'nowrap' }}>Apply</button>
            </div>

            <Link href="/checkout" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem' }} id="checkout-btn">
              Proceed to Checkout <ArrowRight size={16} />
            </Link>

            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '1.25rem', flexWrap: 'wrap' }}>
              {['💳', '🏦', '📱', '🎯'].map((icon, i) => (
                <span key={i} style={{ fontSize: '1.25rem' }}>{icon}</span>
              ))}
            </div>
            <p style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Secure checkout · SSL encrypted
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
