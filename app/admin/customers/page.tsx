'use client'
import { useEffect, useState } from 'react'
import { formatPrice } from '@/lib/utils'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadCustomers() {
      try {
        const res = await fetch('/api/customers')
        const data = await res.json()
        if (Array.isArray(data)) {
          setCustomers(data)
        }
      } catch (err) {
        toast.error('Failed to load customers')
      } finally {
        setLoading(false)
      }
    }
    loadCustomers()
  }, [])

  if (loading) return <p>Loading customers list...</p>

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
        <table className="admin-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Joined Date</th>
              <th>Total Orders</th>
              <th style={{ textAlign: 'right' }}>Total Spend</th>
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>No customers registered yet</td>
              </tr>
            ) : (
              customers.map((c) => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 500 }}>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone || 'N/A'}</td>
                  <td>{format(new Date(c.createdAt), 'MMM dd, yyyy')}</td>
                  <td>{c.orderCount} Orders</td>
                  <td style={{ textAlign: 'right', color: 'var(--gold-500)', fontWeight: 600 }}>{formatPrice(c.totalSpend)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
