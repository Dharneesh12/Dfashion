'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { formatPrice } from '@/lib/utils'
import { format } from 'date-fns'
import Link from 'next/link'
import { useSession } from 'next-auth/react'

export default function CustomerOrdersPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/account/login?callbackUrl=/account/orders')
    } else if (status === 'authenticated') {
      fetch('/api/orders')
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setOrders(data)
          }
        })
        .finally(() => setLoading(false))
    }
  }, [status, router])

  if (status === 'loading' || loading) {
    return (
      <div className="container" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading your orders...</p>
      </div>
    )
  }

  return (
    <div className="container" style={{ padding: '4rem 1rem', minHeight: '80vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', background: 'var(--gold-gradient-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>My Account</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Welcome back, {session?.user?.name}</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/account/profile" className="btn btn-outline btn-sm">Edit Profile</Link>
          <Link href="/shop" className="btn btn-gold btn-sm">Continue Shopping</Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Order History</h2>

        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>You haven't placed any orders yet.</p>
            <Link href="/shop" className="btn btn-gold">Browse Collections</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {orders.map((order) => (
              <div key={order.id} style={{ border: '1px solid var(--border-color)', borderRadius: '8px', background: 'var(--bg-secondary)', padding: '1.5rem', overflow: 'hidden' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Order ID</span>
                    <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{order.id}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Date Placed</span>
                    <p style={{ fontSize: '0.9rem' }}>{format(new Date(order.createdAt), 'dd MMMM yyyy')}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Status</span>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600, color: order.status === 'DELIVERED' ? '#34A853' : order.status === 'PENDING' ? '#FBBF24' : 'var(--gold-500)' }}>
                      {order.status}
                    </p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Total Amount</span>
                    <p style={{ fontWeight: 600, color: 'var(--gold-500)', fontSize: '0.95rem' }}>{formatPrice(order.totalAmount)}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {order.orderItems.map((item: any) => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ fontSize: '1.5rem', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
                          {item.product?.images?.[0] || '👗'}
                        </div>
                        <div>
                          <p style={{ fontWeight: 500 }}>{item.product?.name || 'Product item'}</p>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            Size: {item.size || 'N/A'} | Color: {item.color || 'N/A'} | Qty: {item.quantity}
                          </span>
                        </div>
                      </div>
                      <p style={{ fontWeight: 500 }}>{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
