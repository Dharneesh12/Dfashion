'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/lib/utils'
import { CheckCircle, MapPin, Phone, Mail, User } from 'lucide-react'
import toast from 'react-hot-toast'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total, clearCart } = useCartStore()
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', city: '', state: '', pincode: '', payment: 'COD' })

  const subtotal = total()
  const shipping = subtotal >= 999 ? 0 : 99
  const grand = subtotal + shipping

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.email || !form.address || !form.city || !form.pincode) {
      toast.error('Please fill all required fields'); return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1800))
    clearCart()
    setDone(true)
    setLoading(false)
  }

  if (done) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1.5rem', textAlign: 'center', padding: '4rem 2rem' }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(52,168,83,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <CheckCircle size={48} color="#34A853" />
        </div>
        <h2 style={{ fontWeight: 300, fontFamily: 'var(--font-serif)' }}>Order Placed Successfully!</h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: 400, lineHeight: 1.75 }}>
          Thank you for shopping with DÉVO Dress. Your order has been confirmed and will be shipped within 24 hours. You'll receive an email confirmation shortly.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={() => router.push('/account/orders')} className="btn btn-outline">View Orders</button>
          <button onClick={() => router.push('/shop')} className="btn btn-gold">Continue Shopping</button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="page-hero">
        <span className="section-label">Almost There</span>
        <h1 style={{ fontWeight: 300 }}>Checkout</h1>
      </div>

      <div className="container section" style={{ paddingTop: '3rem' }}>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2.5rem', alignItems: 'start' }}>
            {/* Left: Address */}
            <div>
              <div className="card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <MapPin size={20} color="var(--gold-500)" /> Delivery Address
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label>Full Name *</label>
                    <div style={{ position: 'relative' }}>
                      <User size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <input className="input" placeholder="Priya Sharma" style={{ paddingLeft: '2.5rem' }} value={form.name} onChange={e => setForm({...form, name: e.target.value})} id="checkout-name" required />
                    </div>
                  </div>
                  <div>
                    <label>Phone *</label>
                    <div style={{ position: 'relative' }}>
                      <Phone size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <input className="input" placeholder="+91 98765 43210" style={{ paddingLeft: '2.5rem' }} value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} id="checkout-phone" required />
                    </div>
                  </div>
                  <div>
                    <label>Email *</label>
                    <div style={{ position: 'relative' }}>
                      <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <input className="input" type="email" placeholder="you@email.com" style={{ paddingLeft: '2.5rem' }} value={form.email} onChange={e => setForm({...form, email: e.target.value})} id="checkout-email" required />
                    </div>
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label>Street Address *</label>
                    <input className="input" placeholder="Flat / House No., Street, Area" value={form.address} onChange={e => setForm({...form, address: e.target.value})} id="checkout-address" required />
                  </div>
                  <div>
                    <label>City *</label>
                    <input className="input" placeholder="Mumbai" value={form.city} onChange={e => setForm({...form, city: e.target.value})} id="checkout-city" required />
                  </div>
                  <div>
                    <label>State</label>
                    <input className="input" placeholder="Maharashtra" value={form.state} onChange={e => setForm({...form, state: e.target.value})} id="checkout-state" />
                  </div>
                  <div>
                    <label>Pincode *</label>
                    <input className="input" placeholder="400001" value={form.pincode} onChange={e => setForm({...form, pincode: e.target.value})} id="checkout-pincode" required />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="card" style={{ padding: '2rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, marginBottom: '1.5rem' }}>Payment Method</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    { value: 'COD', label: 'Cash on Delivery', icon: '💵' },
                    { value: 'UPI', label: 'UPI Payment', icon: '📱' },
                    { value: 'CARD', label: 'Credit / Debit Card', icon: '💳' },
                    { value: 'NETBANKING', label: 'Net Banking', icon: '🏦' },
                  ].map(opt => (
                    <label key={opt.value} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: `1px solid ${form.payment === opt.value ? 'var(--gold-500)' : 'var(--border-subtle)'}`, borderRadius: '3px', cursor: 'pointer', background: form.payment === opt.value ? 'rgba(201,168,76,0.05)' : 'transparent', transition: 'all 0.15s ease' }}>
                      <input type="radio" name="payment" value={opt.value} checked={form.payment === opt.value} onChange={e => setForm({...form, payment: e.target.value})} style={{ accentColor: 'var(--gold-500)' }} />
                      <span style={{ fontSize: '1.3rem' }}>{opt.icon}</span>
                      <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-primary)' }}>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Summary */}
            <div className="card" style={{ padding: '2rem', position: 'sticky', top: 'calc(var(--navbar-h) + 1.5rem)' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, marginBottom: '1.25rem' }}>Order Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
                {items.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                    <div>
                      <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{item.name}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                        {item.size && `${item.size} ·`} {item.color && `${item.color} ·`} Qty: {item.quantity}
                      </div>
                    </div>
                    <span style={{ color: 'var(--gold-400)', fontWeight: 600 }}>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="divider" style={{ margin: '0 0 1rem' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '1rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                <span style={{ color: shipping === 0 ? '#34A853' : 'inherit' }}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              <div className="divider" style={{ margin: '0 0 1rem' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.75rem' }}>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem' }}>Total</span>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: 'var(--gold-400)', fontWeight: 500 }}>{formatPrice(grand)}</span>
              </div>
              <button type="submit" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }} disabled={loading} id="place-order-btn">
                {loading ? 'Placing Order...' : `Place Order · ${formatPrice(grand)}`}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
