import Link from 'next/link'
import LogoMark from './LogoMark'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-x">
        <div
          className="footer-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: '3rem',
            paddingBottom: '3rem',
          }}
        >
          <div>
            <Link href="/" className="logo">
              <LogoMark />
              Moskeye
            </Link>
            <p style={{ marginTop: '1rem', maxWidth: '24rem', fontSize: '14px', color: 'var(--slate-500)' }}>
              Specialized analog &amp; RF IC design services. US-based, senior-led, Corp-to-Corp.
            </p>
          </div>

          <div>
            <div
              className="mono"
              style={{
                fontSize: '11px',
                color: 'var(--slate-400)',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                marginBottom: '1rem',
              }}
            >
              Site
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.6rem' }}>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/partners">Partners</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <div
              className="mono"
              style={{
                fontSize: '11px',
                color: 'var(--slate-400)',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                marginBottom: '1rem',
              }}
            >
              Office
            </div>
            <p style={{ margin: 0, fontSize: '14px' }}>
              Austin, Texas<br />United States
            </p>
          </div>

          <div>
            <div
              className="mono"
              style={{
                fontSize: '11px',
                color: 'var(--slate-400)',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                marginBottom: '1rem',
              }}
            >
              Contact
            </div>
            <a href="mailto:hello@moskeye.com" style={{ fontSize: '14px' }}>
              hello@moskeye.com
            </a>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--slate-200)',
            paddingTop: '1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <span className="mono" style={{ fontSize: '12px' }}>© 2026 Moskeye, LLC</span>
          <span className="mono" style={{ fontSize: '12px' }}>
            Designed &amp; built in Austin, TX · 30.27°N 97.74°W
          </span>
        </div>
      </div>
    </footer>
  )
}
