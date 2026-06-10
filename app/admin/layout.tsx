'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { useEffect } from 'react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LayoutDashboard, ShoppingBag, FolderHeart, ShoppingCart, Users, ArrowLeft, LogOut } from 'lucide-react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    // Don't apply auth checks on login page
    if (pathname === '/admin/login') {
      return
    }

    // For all other admin pages, check auth
    if (status === 'unauthenticated') {
      router.push('/admin/login')
    } else if (status === 'authenticated') {
      const role = (session.user as any).role
      if (role !== 'ADMIN') {
        router.push('/')
      }
    }
  }, [status, pathname, router, session])

  // Don't show admin sidebar if on login page
  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  if (status === 'loading') {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
        <p>Verifying admin session...</p>
      </div>
    )
  }

  if (!session || (session.user as any).role !== 'ADMIN') {
    return null
  }

  const sidebarLinks = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/products', label: 'Products', icon: ShoppingBag },
    { href: '/admin/categories', label: 'Categories', icon: FolderHeart },
    { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
    { href: '/admin/customers', label: 'Customers', icon: Users },
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Sidebar */}
      <aside style={{ width: '280px', borderRight: '1px solid var(--border-color)', background: 'var(--bg-secondary)', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem', position: 'sticky', top: 0, height: '100vh' }}>
        <div>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
            <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
              <path d="M8 8h14c7.732 0 14 6.268 14 14s-6.268 14-14 14H8V8z" fill="none" stroke="url(#admin-g1)" strokeWidth="2.5"/>
              <defs>
                <linearGradient id="admin-g1" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#C9A84C"/>
                  <stop offset="0.5" stopColor="#F0D080"/>
                  <stop offset="1" stopColor="#C9A84C"/>
                </linearGradient>
              </defs>
            </svg>
            <div>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 600, background: 'var(--gold-gradient-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', letterSpacing: '0.05em' }}>
                DÉVO ADMIN
              </span>
            </div>
          </Link>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          {sidebarLinks.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.85rem 1rem',
                  borderRadius: '6px',
                  color: isActive ? 'var(--gold-500)' : 'var(--text-secondary)',
                  background: isActive ? 'rgba(201, 168, 76, 0.08)' : 'transparent',
                  border: isActive ? '1px solid rgba(201, 168, 76, 0.2)' : '1px solid transparent',
                  textDecoration: 'none',
                  fontWeight: isActive ? 600 : 400,
                  transition: 'all 0.2s',
                }}
              >
                <Icon size={18} />
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Appearance</span>
            <ThemeToggle />
          </div>
          <Link
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              fontSize: '0.9rem',
              padding: '0.5rem 0'
            }}
          >
            <ArrowLeft size={16} />
            Back to Shop
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              color: '#EF4444',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.9rem',
              padding: '0.5rem 0',
              textAlign: 'left'
            }}
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '2.5rem', overflowY: 'auto', maxHeight: '100vh' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', textTransform: 'capitalize' }}>
              {pathname.split('/').pop()} Overview
            </h1>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Welcome, Administrator</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--bg-secondary)', padding: '0.5rem 1rem', borderRadius: '30px', border: '1px solid var(--border-color)' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#34A853' }} />
            <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{session.user?.name}</span>
          </div>
        </header>

        {children}
      </main>
    </div>
  )
}
