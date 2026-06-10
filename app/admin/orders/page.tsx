'use client'
import { useEffect, useState } from 'react'
import { formatPrice } from '@/lib/utils'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import { Eye, X } from 'lucide-react'

const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED']

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null)

  const loadOrders = async () => {
    try {
      const res = await fetch('/api/orders')
      const data = await res.json()
      if (Array.isArray(data)) {
        setOrders(data)
      }
    } catch (err) {
      toast.error('Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadOrders()
  }, [])

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      })

      if (res.ok) {
        toast.success(`Order status updated to ${newStatus}`)
        loadOrders()
        if (selectedOrder && selectedOrder.id === id) {
          const updated = await res.json()
          setSelectedOrder(updated)
        }
      } else {
        toast.error('Failed to update status')
      }
    } catch (err) {
      toast.error('An error occurred')
    }
  }

  if (loading) return <p>Loading orders list...</p>

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
        <table className="admin-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>No orders placed yet</td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o.id}>
                  <td style={{ fontWeight: 600, fontSize: '0.85rem' }}>{o.id}</td>
                  <td>
                    <div>
                      <p style={{ fontWeight: 500 }}>{o.user?.name}</p>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{o.user?.email}</span>
                    </div>
                  </td>
                  <td>{format(new Date(o.createdAt), 'MMM dd, yyyy HH:mm')}</td>
                  <td style={{ color: 'var(--gold-500)', fontWeight: 600 }}>{formatPrice(o.totalAmount)}</td>
                  <td>
                    <select
                      value={o.status}
                      onChange={(e) => handleStatusChange(o.id, e.target.value)}
                      style={{
                        padding: '0.25rem 0.5rem',
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        color: 'var(--text-primary)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      {ORDER_STATUSES.map(st => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn btn-outline btn-sm" onClick={() => setSelectedOrder(o)} title="View details">
                      <Eye size={14} /> View Details
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Details Modal */}
      {selectedOrder && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', width: '100%', maxWidth: '650px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>Order Details</h2>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>ID: {selectedOrder.id}</span>
              </div>
              <button onClick={() => setSelectedOrder(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Customer Details</h4>
                  <p style={{ fontWeight: 500 }}>{selectedOrder.user?.name}</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{selectedOrder.user?.email}</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{selectedOrder.shippingAddress?.phone || 'No phone'}</p>
                </div>
                <div>
                  <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Shipping Address</h4>
                  <p style={{ fontSize: '0.85rem', whiteSpace: 'pre-line', lineHeight: 1.4 }}>
                    {selectedOrder.shippingAddress?.address}<br />
                    {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state}<br />
                    {selectedOrder.shippingAddress?.zipCode}
                  </p>
                </div>
              </div>

              <div>
                <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.25rem' }}>Items Ordered</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {selectedOrder.orderItems.map((item: any) => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <span style={{ fontSize: '1.5rem', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)', borderRadius: '4px' }}>
                          {item.product?.images?.[0] || '👗'}
                        </span>
                        <div>
                          <p style={{ fontWeight: 500, fontSize: '0.9rem' }}>{item.product?.name}</p>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            Size: {item.size || 'N/A'} | Color: {item.color || 'N/A'} | Qty: {item.quantity} x {formatPrice(item.price)}
                          </span>
                        </div>
                      </div>
                      <p style={{ fontWeight: 500, fontSize: '0.9rem' }}>{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Payment Method</span>
                  <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{selectedOrder.paymentMethod}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Total Paid</span>
                  <p style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--gold-500)' }}>{formatPrice(selectedOrder.totalAmount)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
