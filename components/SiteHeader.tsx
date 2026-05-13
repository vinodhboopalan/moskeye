'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import LogoMark from './LogoMark'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/partners', label: 'Partners' },
  { href: '/contact', label: 'Contact' },
]

export default function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="site-header">
      <div
        className="container-x"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px' }}
      >
        <Link href="/" className="logo" aria-label="Moskeye home">
          <LogoMark />
          Moskeye
        </Link>

        <nav className="nav-links" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} className={`nav-link${pathname === href ? ' active' : ''}`}>
              {label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="btn btn-primary header-cta" style={{ padding: '0.55rem 1rem', fontSize: '14px' }}>
          Start a project →
        </Link>
      </div>
    </header>
  )
}
