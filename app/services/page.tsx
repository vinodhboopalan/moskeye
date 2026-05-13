import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Services' }

const services = [
  {
    id: 'analog',
    num: '01',
    title: 'Analog & Mixed-Signal Design',
    body: 'Production-grade analog and mixed-signal blocks designed against your spec sheet — from initial architecture through GDS sign-off and post-silicon support.',
    tags: ['ADC / DAC', 'PLL / DLL', 'Bandgap & references', 'Comparators', 'SerDes front-end'],
  },
  {
    id: 'rf',
    num: '02',
    title: 'RF & Wireless Design',
    body: 'RF blocks and full transceiver design across sub-GHz, cellular, and mm-wave bands. We handle the noise, linearity, and matching tradeoffs that make or break a wireless product.',
    tags: ['LNAs & mixers', 'VCOs & synths', 'PAs & drivers', 'Full transceivers'],
  },
  {
    id: 'power',
    num: '03',
    title: 'Power Management Solutions',
    body: 'Efficient, well-characterized power blocks — from low-quiescent LDOs and switched-mode converters to multi-cell battery management for portable and IoT systems.',
    tags: ['LDOs', 'Buck / boost / buck-boost', 'Battery charging', 'PMICs'],
  },
  {
    id: 'porting',
    num: '04',
    title: 'Process Porting & Migration',
    body: 'Move proven designs between nodes or foundries — TSMC, GlobalFoundries, Samsung, UMC, SMIC — with verified spec parity and a clear sign-off package.',
    tags: ['Node-to-node porting', 'Foundry migration', 'Re-characterization', 'PDK qualification'],
  },
  {
    id: 'validation',
    num: '05',
    title: 'Silicon Validation & Yield Support',
    body: 'Lab bring-up, full characterization across PVT, and structured yield triage — including ATE program development and post-silicon debug.',
    tags: ['Lab bring-up', 'PVT characterization', 'ATE programs', 'Yield triage'],
  },
  {
    id: 'consulting',
    num: '06',
    title: 'Technical Consulting',
    body: 'Architecture reviews, second opinions on critical blocks, technical due diligence for investors, and roadmap guidance for early-stage hardware teams.',
    tags: ['Architecture review', 'Due diligence', 'Roadmap planning', 'Expert witness'],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section style={{ padding: '6rem 0 3rem' }}>
        <div className="container-x">
          <div style={{ maxWidth: '48rem' }}>
            <div className="eyebrow">Services</div>
            <h1 style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 1.05, margin: '1rem 0 1.25rem' }}>
              Six core practices.<br />
              One senior team.
            </h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--slate-500)', maxWidth: '38rem' }}>
              Each practice is led by an engineer with multiple production tape-outs. Engagements run on a Corp-to-Corp basis with milestone-aligned billing.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            {services.map(({ id, num, title }) => (
              <a key={id} href={`#${id}`} className="tag">
                {num} · {title.split(' ').slice(0, 2).join(' ')}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES LIST ── */}
      <section style={{ padding: '3rem 0 5rem' }}>
        <div className="container-x">
          {services.map(({ id, num, title, body, tags }) => (
            <article key={id} id={id} className="service-row">
              <div className="service-num">{num}</div>
              <div>
                <h2 style={{ fontSize: '1.5rem', margin: '0 0 0.6rem' }}>{title}</h2>
                <p style={{ margin: '0 0 1rem', color: 'var(--slate-700)', maxWidth: '42rem' }}>{body}</p>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="row-action">
                <Link href="/contact" className="btn btn-ghost">Discuss →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── ENGAGEMENT / C2C ── */}
      <section className="bg-tint" style={{ padding: '5rem 0', borderTop: '1px solid var(--slate-200)', borderBottom: '1px solid var(--slate-200)' }}>
        <div className="container-x">
          <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '4rem' }}>
            <div>
              <div className="eyebrow">Engagement</div>
              <h2 style={{ fontSize: '2rem', lineHeight: 1.1, margin: '0.75rem 0 0' }}>How we work together.</h2>
            </div>
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              {[
                {
                  id: 'A',
                  title: 'Corp-to-Corp engagements',
                  body: (
                    <>All work is contracted on a <span className="mono" style={{ color: 'var(--slate-900)' }}>C2C</span> basis between Moskeye, LLC and your business entity. No 1099 / W-2 placements, no payroll complications.</>
                  ),
                },
                {
                  id: 'B',
                  title: 'Milestone-based delivery',
                  body: 'Engagements are scoped around concrete deliverables — architecture, schematic, layout, tape-out, validation — with associated billing milestones.',
                },
                {
                  id: 'C',
                  title: 'IP & confidentiality',
                  body: 'Standard NDAs, IP assignment, and export-controlled work where applicable. Your IP is yours — full stop.',
                },
              ].map(({ id, title, body }) => (
                <div key={id} className="card" style={{ background: '#fff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <span className="mono" style={{ fontSize: '12px', color: 'var(--slate-400)' }}>{id}</span>
                    <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{title}</h3>
                  </div>
                  <p style={{ margin: 0, color: 'var(--slate-700)', fontSize: '0.96rem' }}>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container-narrow" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', lineHeight: 1.15, margin: '0 0 1rem' }}>Have a project in mind?</h2>
          <p style={{ color: 'var(--slate-500)', margin: '0 auto 1.75rem', maxWidth: '32rem' }}>
            Tell us about the part, the schedule, and the constraints. We&apos;ll come back with a concrete scope.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Start a conversation <span className="btn-arrow">→</span>
          </Link>
        </div>
      </section>
    </>
  )
}
