'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function CustomerProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/account/login?callbackUrl=/account/profile')
    } else if (status === 'authenticated') {
      setName(session.user?.name || '')
      setEmail(session.user?.email || '')
      // Fetch actual phone if needed, or use session values
      fetch('/api/orders') // Just dummy load to verify auth works
    }
  }, [status, router, session])

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulating profile update
    setTimeout(() => {
      toast.success('Profile updated successfully (Mock)')
      setLoading(false)
    }, 800)
  }

  if (status === 'loading') {
    return (
      <div className="container" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading your profile...</p>
      </div>
    )
  }

  return (
    <div className="container" style={{ padding: '4rem 1rem', minHeight: '80vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', background: 'var(--gold-gradient-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Profile Settings</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Manage your personal information</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/account/orders" className="btn btn-outline btn-sm">View Orders</Link>
          <button onClick={() => window.location.href = '/api/auth/signout'} className="btn btn-outline btn-sm" style={{ color: 'var(--danger-color, #EF4444)', borderColor: 'var(--danger-color, #EF4444)' }}>
            Sign Out
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '600px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '2.5rem' }}>
        <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Full Name</label>
            <input
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Email Address (Unchangeable)</label>
            <input
              type="email"
              className="form-input"
              value={email}
              disabled
              style={{ opacity: 0.6, cursor: 'not-allowed' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Phone Number</label>
            <input
              type="tel"
              className="form-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 XXXXX XXXXX"
            />
          </div>

          <button type="submit" className="btn btn-gold" style={{ marginTop: '1rem', width: 'fit-content', padding: '0.75rem 2rem' }} disabled={loading}>
            {loading ? 'Saving Changes...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  )
}
