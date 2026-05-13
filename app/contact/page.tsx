import type { Metadata } from 'next'
import ContactForms from '@/components/ContactForms'

export const metadata: Metadata = { title: 'Contact' }

const info = [
  { label: 'Office', title: 'Austin, Texas', body: <>United States<br /><span className="mono" style={{ fontSize: '12px', color: 'var(--slate-500)' }}>30.2672° N · 97.7431° W</span></> },
  { label: 'General', title: 'hello@moskeye.com', body: 'For everything else.' },
  { label: 'Hours', title: 'Mon — Fri', body: <>9:00 — 18:00 CT<br />Replies within 2 business days.</> },
  { label: 'Engagement', title: 'Corp-to-Corp', body: 'MSA / NDA on file before kickoff.' },
]

export default function ContactPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section style={{ padding: '5rem 0 3rem' }}>
        <div className="container-x">
          <div style={{ maxWidth: '48rem' }}>
            <div className="eyebrow">Contact</div>
            <h1 style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 1.05, margin: '1rem 0 1rem' }}>
              Get in touch.
            </h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--slate-500)', maxWidth: '38rem' }}>
              Two ways in. Pick the one that fits — we route every message to the right person.
            </p>
          </div>
        </div>
      </section>

      {/* ── FORMS ── */}
      <ContactForms />

      {/* ── LOCATION / INFO ── */}
      <section className="bg-tint" style={{ padding: '5rem 0', borderTop: '1px solid var(--slate-200)' }}>
        <div className="container-x">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
            {info.map(({ label, title, body }) => (
              <div key={label}>
                <div className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: '0.75rem' }}>{label}</div>
                <h3 style={{ fontSize: '1.1rem', margin: '0 0 0.4rem' }}>{title}</h3>
                <p style={{ margin: 0, color: 'var(--slate-700)', fontSize: '0.95rem' }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
