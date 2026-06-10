'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { ShoppingBag, Search, User, Menu, X, Heart } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { useCartStore } from '@/store/cartStore'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const cartCount = useCartStore((s) => s.items.reduce((acc, i) => acc + i.quantity, 0))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/categories', label: 'Collections' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
              <path d="M8 8h14c7.732 0 14 6.268 14 14s-6.268 14-14 14H8V8z" fill="none" stroke="url(#g1)" strokeWidth="2"/>
              <path d="M14 14h8c4.418 0 8 3.582 8 8s-3.582 8-8 8h-8V14z" fill="none" stroke="url(#g1)" strokeWidth="1.5" opacity="0.5"/>
              <line x1="20" y1="8" x2="28" y2="20" stroke="url(#g1)" strokeWidth="1.5"/>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#C9A84C"/>
                  <stop offset="0.5" stopColor="#F0D080"/>
                  <stop offset="1" stopColor="#C9A84C"/>
                </linearGradient>
              </defs>
            </svg>
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 600, background: 'var(--gold-gradient-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', letterSpacing: '0.06em', lineHeight: 1 }}>
                DÉVO
              </div>
              <div style={{ fontSize: '0.5rem', letterSpacing: '0.35em', color: 'var(--gold-500)', textTransform: 'uppercase', fontWeight: 600, lineHeight: 1, marginTop: '1px' }}>
                DRESS
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={pathname === link.href ? 'active' : ''}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="nav-actions">
            <ThemeToggle />
            <button className="nav-icon-btn" title="Search" aria-label="Search">
              <Search size={18} strokeWidth={1.5} />
            </button>
            <button className="nav-icon-btn" title="Wishlist" aria-label="Wishlist">
              <Heart size={18} strokeWidth={1.5} />
            </button>
            <Link href="/cart" className="nav-icon-btn" title="Cart" aria-label="Cart" style={{ position: 'relative' }}>
              <ShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </Link>
            <Link href="/account/login" className="nav-icon-btn" title="Account" aria-label="Account">
              <User size={18} strokeWidth={1.5} />
            </Link>
            <button
              className="nav-icon-btn"
              style={{ display: 'none' }}
              id="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
            <button
              className="nav-icon-btn"
              style={{ display: 'flex' }}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              id="hamburger-btn"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`mobile-overlay ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <button
          onClick={() => setMobileOpen(false)}
          style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
          aria-label="Close menu"
        >
          <X size={24} strokeWidth={1.5} />
        </button>
                {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="mobile-nav-link"
            onClick={() => setMobileOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
          <a href="/account/login" className="btn btn-outline btn-sm">Login</a>
          <a href="/account/register" className="btn btn-gold btn-sm">Register</a>
        </div>
      </div>
    </>
  )
}
