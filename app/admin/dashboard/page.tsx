'use client'
import { useEffect, useState } from 'react'
import { formatPrice } from '@/lib/utils'
import { format } from 'date-fns'
import Link from 'next/link'
import { ShoppingBag, ShoppingCart, Users, DollarSign } from 'lucide-react'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    productsCount: 0,
    ordersCount: 0,
    customersCount: 0,
    revenue: 0
  })
  const [recentOrders, setRecentOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const [resProducts, resOrders, resCustomers] = await Promise.all([
          fetch('/api/products').then(r => r.json()),
          fetch('/api/orders').then(r => r.json()),
          fetch('/api/customers').then(r => r.json())
        ])

        const productsCount = Array.isArray(resProducts) ? resProducts.length : 0
        const ordersCount = Array.isArray(resOrders) ? resOrders.length : 0
        const customersCount = Array.isArray(resCustomers) ? resCustomers.length : 0
        const revenue = Array.isArray(resOrders)
          ? resOrders.reduce((sum, o) => o.status !== 'CANCELLED' ? sum + o.totalAmount : sum, 0)
          : 0

        setStats({ productsCount, ordersCount, customersCount, revenue })
        setRecentOrders(Array.isArray(resOrders) ? resOrders.slice(0, 5) : [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  if (loading) {
    return <p>Loading dashboard stats...</p>
  }

  const cards = [
    { label: 'Total Revenue', value: formatPrice(stats.revenue), icon: DollarSign, color: '#C9A84C' },
    { label: 'Total Orders', value: stats.ordersCount, icon: ShoppingCart, color: '#3B82F6' },
    { label: 'Total Products', value: stats.productsCount, icon: ShoppingBag, color: '#8B5CF6' },
    { label: 'Total Customers', value: stats.customersCount, icon: Users, color: '#10B981' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      {/* Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        {cards.map((card, idx) => {
          const Icon = card.icon
          return (
            <div key={idx} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{card.label}</span>
                <p style={{ fontSize: '1.75rem', fontWeight: 600, marginTop: '0.5rem' }}>{card.value}</p>
              </div>
              <div style={{ background: `rgba(201, 168, 76, 0.1)`, padding: '0.75rem', borderRadius: '8px', color: card.color }}>
                <Icon size={24} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Row with Recent Orders and simple CSS Chart */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        {/* Recent Orders */}
        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>Recent Orders</h3>
            <Link href="/admin/orders" style={{ fontSize: '0.85rem', color: 'var(--gold-500)', textDecoration: 'underline' }}>View All</Link>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table" style={{ width: '100%', minWidth: '400px' }}>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', padding: '2rem' }}>No orders found</td>
                  </tr>
                ) : (
                  recentOrders.map((o) => (
                    <tr key={o.id}>
                      <td style={{ fontWeight: 500 }}>{o.user?.name}</td>
                      <td>{format(new Date(o.createdAt), 'MMM dd, yyyy')}</td>
                      <td style={{ color: 'var(--gold-500)', fontWeight: 600 }}>{formatPrice(o.totalAmount)}</td>
                      <td>
                        <span style={{
                          display: 'inline-block',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          background: 'rgba(201, 168, 76, 0.15)',
                          color: 'var(--gold-500)'
                        }}>
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* simple CSS Bar Chart representing sales or orders */}
        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '10px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>Performance Overview</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Mock performance indicator graph (orders created vs completed)</p>
          
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '200px', padding: '1rem 0', borderBottom: '1px solid var(--border-color)' }}>
            {[
              { label: 'Jan', val: 30 },
              { label: 'Feb', val: 50 },
              { label: 'Mar', val: 80 },
              { label: 'Apr', val: 65 },
              { label: 'May', val: 95 },
              { label: 'Jun', val: 120 }
            ].map((bar, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', width: '40px' }}>
                <div style={{
                  width: '24px',
                  height: `${bar.val}px`,
                  background: 'linear-gradient(to top, var(--gold-start), var(--gold-end))',
                  borderRadius: '4px 4px 0 0',
                  transition: 'height 0.5s ease',
                }} />
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{bar.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
