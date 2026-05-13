'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import LogoMark from './LogoMark'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/partners', label: 'Partners' },
  { href: '/contact', label: 'Contact' },
]

function HamburgerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export default function SiteHeader() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  // Close menu on navigation
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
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

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <HamburgerIcon />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`mobile-nav-link${pathname === href ? ' active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="btn btn-primary"
            style={{ marginTop: '0.75rem', justifyContent: 'center' }}
            onClick={() => setMenuOpen(false)}
          >
            Start a project →
          </Link>
        </nav>
      )}
    </>
  )
}
