import Link from 'next/link'

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section style={{ position: 'relative', padding: '7rem 0 6rem', overflow: 'hidden' }}>
        <div className="dot-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
        <div className="container-narrow" style={{ position: 'relative', textAlign: 'center' }}>
          <span className="tag tag-sky" style={{ marginBottom: '1.5rem' }}>
            <span className="dot" /> Austin, Texas · est. 2024
          </span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1.02, margin: '0.75rem 0 1.25rem' }}>
            Specialized Analog &amp; RF IC<br />
            design, delivered from the US.
          </h1>
          <p style={{ fontSize: '1.18rem', color: 'var(--slate-500)', maxWidth: '38rem', margin: '0 auto 2.25rem', lineHeight: 1.55 }}>
            Moskeye is a US-based silicon design firm focused on analog, mixed-signal, and RF integrated circuits — backed by decades of production tape-out experience.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn-primary">
              Start a project <span className="btn-arrow">→</span>
            </Link>
            <Link href="/partners" className="btn btn-secondary">
              Explore partnership
            </Link>
          </div>

          <div className="specialty-strip" style={{ marginTop: '5rem', display: 'flex', flexWrap: 'wrap', gap: '2.5rem 3rem', justifyContent: 'center', alignItems: 'center', opacity: 0.85 }}>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.18em' }}>Specialties</span>
            <span className="mono" style={{ fontSize: '13px', color: 'var(--slate-700)' }}>Analog / Mixed-Signal</span>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--slate-300)' }} />
            <span className="mono" style={{ fontSize: '13px', color: 'var(--slate-700)' }}>RF &amp; Wireless</span>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--slate-300)' }} />
            <span className="mono" style={{ fontSize: '13px', color: 'var(--slate-700)' }}>Power Management</span>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--slate-300)' }} />
            <span className="mono" style={{ fontSize: '13px', color: 'var(--slate-700)' }}>Process Porting</span>
          </div>
        </div>
      </section>

      {/* ── WHY MOSKEA ── */}
      <section className="bg-tint" style={{ padding: '6rem 0', borderTop: '1px solid var(--slate-200)', borderBottom: '1px solid var(--slate-200)' }}>
        <div className="container-x">
          <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '4rem', alignItems: 'start', marginBottom: '3.5rem' }}>
            <div>
              <div className="eyebrow">01 / Why Moskeye</div>
              <h2 style={{ fontSize: '2.25rem', lineHeight: 1.1, margin: '0.75rem 0 0' }}>
                Senior IC engineering — without the overhead of a Tier-1 vendor.
              </h2>
            </div>
            <p style={{ color: 'var(--slate-700)', fontSize: '1.05rem', marginTop: '0.5rem' }}>
              We deliver production-quality silicon design for hardware startups, semiconductor companies, and systems teams who need a focused partner rather than a large services bench. Every engagement is led by senior engineers who have shipped real parts.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {[
              { id: 'A', title: 'Deep technical bench', body: 'Engineers with multiple production tape-outs across analog, mixed-signal, and RF — across mature and advanced nodes.' },
              { id: 'B', title: 'US-based delivery', body: 'Headquartered in Austin, Texas. Compliant, communicative, and aligned with your engineering hours.' },
              { id: 'C', title: 'Outcome-aligned', body: 'Engagements are scoped around milestones — schematic, layout, tape-out, validation — not generic staffing hours.' },
            ].map(({ id, title, body }) => (
              <div key={id} className="card">
                <div className="mono" style={{ fontSize: '12px', color: 'var(--slate-400)' }}>{id}</div>
                <h3 style={{ fontSize: '1.15rem', margin: '0.85rem 0 0.5rem' }}>{title}</h3>
                <p style={{ color: 'var(--slate-700)', fontSize: '0.96rem', margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE DELIVER ── */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container-x">
          <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'end', marginBottom: '2.5rem' }}>
            <div>
              <div className="eyebrow">02 / What we deliver</div>
              <h2 style={{ fontSize: '2.25rem', lineHeight: 1.1, margin: '0.75rem 0 0' }}>A focused set of services.</h2>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Link href="/services" className="btn btn-ghost">
                See all services <span className="btn-arrow">→</span>
              </Link>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 0, borderTop: '1px solid var(--slate-200)' }}>
            {[
              { num: '01', href: '/services#analog',     title: 'Analog & Mixed-Signal Design',  sub: 'ADCs, DACs, PLLs, references, comparators.', borderRight: true },
              { num: '02', href: '/services#rf',         title: 'RF & Wireless Design',           sub: 'LNAs, mixers, VCOs, full transceivers.',      borderRight: true },
              { num: '03', href: '/services#power',      title: 'Power Management',               sub: 'LDOs, DC-DC converters, charging ICs.',        borderRight: false },
              { num: '04', href: '/services#porting',    title: 'Process Porting & Migration',    sub: 'Between nodes and foundries with verified spec parity.', borderRight: true },
              { num: '05', href: '/services#validation', title: 'Silicon Validation & Yield',     sub: 'Bring-up, characterization, yield triage.',    borderRight: true },
              { num: '06', href: '/services#consulting', title: 'Technical Consulting',           sub: 'Architecture reviews, due diligence, roadmap support.', borderRight: false },
            ].map(({ num, href, title, sub, borderRight }) => (
              <Link
                key={num}
                href={href}
                className="grid-service-link"
                style={{
                  padding: '1.5rem',
                  borderBottom: '1px solid var(--slate-200)',
                  borderRight: borderRight ? '1px solid var(--slate-200)' : undefined,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '1rem' }}>
                  <div>
                    <div className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)' }}>{num}</div>
                    <h3 style={{ fontSize: '1.05rem', margin: '0.4rem 0 0.25rem' }}>{title}</h3>
                    <p style={{ color: 'var(--slate-500)', fontSize: '0.92rem', margin: 0 }}>{sub}</p>
                  </div>
                  <span style={{ color: 'var(--slate-400)' }}>→</span>
                </div>
              </Link>
            ))}
          </div>

          <p style={{ marginTop: '2rem', color: 'var(--slate-500)', fontSize: '0.95rem' }}>
            All engagements run on a <span className="mono" style={{ color: 'var(--slate-900)' }}>Corp-to-Corp</span> basis.{' '}
            <Link href="/services" className="text-link">Learn more →</Link>
          </p>
        </div>
      </section>

      {/* ── PARTNER TEASER ── */}
      <section className="bg-deep" style={{ padding: '5rem 0' }}>
        <div className="container-x">
          <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <div className="eyebrow">03 / For design partners</div>
              <h2 style={{ fontSize: '2.1rem', lineHeight: 1.15, margin: '0.75rem 0 1rem' }}>
                Partner with Moskeye on US client work.
              </h2>
              <p style={{ color: 'var(--slate-400)', fontSize: '1.05rem', margin: '0 0 1.75rem', maxWidth: '38rem' }}>
                We collaborate with established analog &amp; RF design houses — particularly in India — on co-delivery, joint proposals, and referrals. If your team has the technical depth, we&apos;d like to hear from you.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link href="/partners" className="btn" style={{ background: '#fff', color: 'var(--slate-900)' }}>
                  Read about partnership <span className="btn-arrow">→</span>
                </Link>
                <Link href="/contact" className="btn" style={{ background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,0.25)' }}>
                  Get in touch
                </Link>
              </div>
            </div>

            <div style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', padding: '1.75rem', background: 'rgba(255,255,255,0.02)' }}>
              <div className="mono" style={{ fontSize: '11px', color: '#7DD3FC', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: '1rem' }}>
                Partnership models
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.85rem' }}>
                {[
                  'Co-delivery on US client engagements',
                  'Joint proposals for larger programs',
                  'Bidirectional referrals',
                  'Long-term strategic alliances',
                ].map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.85rem', alignItems: 'baseline' }}>
                    <span className="mono" style={{ color: '#7DD3FC', fontSize: '12px', minWidth: '1.5rem' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span style={{ color: '#E2E8F0' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
