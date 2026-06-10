'use client'
import Link from 'next/link'
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 600, background: 'var(--gold-gradient-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', letterSpacing: '0.08em' }}>
              DÉVO
            </div>
            <div style={{ fontSize: '0.6rem', letterSpacing: '0.35em', color: 'var(--gold-500)', textTransform: 'uppercase', fontWeight: 600, marginTop: '-4px', marginBottom: '1rem' }}>
              DRESS
            </div>
            <p>Where elegance meets everyday — curated fashion for the modern Indian woman and beyond.</p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: '1px solid var(--border-subtle)', color: 'var(--text-muted)', transition: 'all var(--transition-fast)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold-500)'; (e.currentTarget as HTMLElement).style.color = 'var(--gold-400)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)' }}>
                  <Icon size={15} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <p className="footer-heading">Shop</p>
            <ul className="footer-links">
              {["Women's Collection", "Men's Collection", "Kids' Wear", 'Party Wear', 'Casual Wear', 'Ethnic Wear'].map(l => (
                <li key={l}><Link href="/shop">{l}</Link></li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <p className="footer-heading">Help</p>
            <ul className="footer-links">
              {['About Us', 'Contact Us', 'Size Guide', 'Shipping Policy', 'Return Policy', 'FAQ'].map(l => (
                <li key={l}><Link href="/about">{l}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="footer-heading">Contact</p>
            <ul className="footer-links">
              <li><a href="tel:+919876543210">+91 98765 43210</a></li>
              <li><a href="mailto:hello@devodress.com">hello@devodress.com</a></li>
              <li style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                123 Fashion Street,<br />Mumbai, Maharashtra 400001
              </li>
            </ul>
            <div style={{ marginTop: '1.25rem' }}>
              <p className="footer-heading" style={{ marginBottom: '0.75rem' }}>Newsletter</p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input className="input" type="email" placeholder="your@email.com" style={{ flex: 1, padding: '0.625rem 1rem', fontSize: '0.8rem' }} />
                <button className="btn btn-gold btn-sm">Join</button>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 DÉVO Dress. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="/privacy" style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
