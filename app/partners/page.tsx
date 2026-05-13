import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Partners' }

const moskeyeContributions = [
  { title: 'US presence & client access.', body: 'Direct relationships with US semiconductor companies, startups, and systems teams.' },
  { title: 'Technical credibility.', body: 'Senior US-based engineers as the technical face of joint engagements.' },
  { title: 'Contracting infrastructure.', body: 'US-based legal entity, MSAs, NDAs, IP assignment, export compliance.' },
  { title: 'Time-zone coverage.', body: 'Daily overlap with US clients during their working hours.' },
]

const partnerContributions = [
  { title: 'Deep technical bench.', body: 'Senior IC engineers across analog, RF, mixed-signal, power, layout.' },
  { title: 'Production track record.', body: 'Demonstrable tape-outs that shipped — not just simulation results.' },
  { title: 'Process / EDA fluency.', body: 'Familiarity with major foundries and industry-standard tool flows.' },
  { title: 'Operational rigor.', body: 'Documented process, version control, structured reviews, references on request.' },
]

const models = [
  { id: 'MODEL 01', title: 'Co-delivery', body: 'We win the engagement; you co-deliver specific blocks. Moskeye is the contracting entity and primary technical lead; partner team contributes named senior engineers.', best: 'single-project scaling' },
  { id: 'MODEL 02', title: 'Joint proposals', body: 'We pursue larger programs together — RFPs, multi-block engagements, full subsystem deliveries — leveraging combined credentials and bench depth.', best: 'programs > 6 months' },
  { id: 'MODEL 03', title: 'Bidirectional referrals', body: 'Lightweight, structured referrals for engagements outside our core scope or capacity. Clear referral fees and clean handoffs.', best: 'capacity overflow' },
  { id: 'MODEL 04', title: 'Strategic alliance', body: 'A formal, named partnership with a shared go-to-market plan, joint marketing, and pre-cleared contracting framework for fast project starts.', best: 'long-term partners' },
]

const criteria = [
  { title: 'Analog & RF design houses', body: 'With production tape-outs in the last 24 months, not just legacy projects.' },
  { title: 'India-based teams with global ambitions', body: 'Looking to expand into US client engagements through a credible US partner.' },
  { title: 'Senior, named engineers', body: 'Not generic resource pools. We name the engineers on every engagement.' },
  { title: 'Operationally mature', body: 'Documented design process, version control, structured reviews, references on request.' },
  { title: 'Long-term oriented', body: "We're building a small, deliberate network — not a vendor list." },
]

const steps = [
  { num: '01', title: 'Introduction', body: 'A short note about your firm, your team, and the kind of work you do.' },
  { num: '02', title: 'Mutual NDA', body: 'Quick paperwork so we can talk about real projects, teams, and capabilities.' },
  { num: '03', title: 'Technical conversation', body: "Engineer-to-engineer review of your work, our pipeline, and the right model." },
  { num: '04', title: 'Framework agreement', body: 'A pre-cleared MSA so the first joint engagement starts in days, not weeks.' },
]

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ marginTop: '2px' }}>
      <path d="M4 10l4 4 8-8" stroke="#0EA5E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function PartnersPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section style={{ position: 'relative', padding: '6rem 0 4rem', overflow: 'hidden' }}>
        <div className="dot-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.6 }} />
        <div className="container-x" style={{ position: 'relative' }}>
          <div style={{ maxWidth: '48rem' }}>
            <span className="tag tag-sky" style={{ marginBottom: '1.25rem' }}>
              <span className="dot" /> Open to partnerships
            </span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4rem)', lineHeight: 1.04, margin: '0.75rem 0 1.25rem' }}>
              Let&apos;s build silicon together.
            </h1>
            <p style={{ fontSize: '1.18rem', color: 'var(--slate-700)', maxWidth: '38rem', margin: '0 0 2rem', lineHeight: 1.55 }}>
              Moskeye actively partners with established analog &amp; RF design houses — especially in India — to co-deliver on US client engagements. We bring the US presence and client relationships. You bring the technical depth and bench scale. Together, we ship better silicon.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link href="/contact#partners" className="btn btn-primary">
                Become a partner <span className="btn-arrow">→</span>
              </Link>
              <a href="#models" className="btn btn-secondary">See partnership models</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUE PROP ── */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container-x">
          <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', border: '1px solid var(--slate-200)', borderRadius: '12px', overflow: 'hidden' }}>
            <div style={{ padding: '2.5rem', borderRight: '1px solid var(--slate-200)' }}>
              <div className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>What we bring</div>
              <h3 style={{ fontSize: '1.3rem', margin: '0.75rem 0 1.25rem' }}>Moskeye contributes</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
                {moskeyeContributions.map(({ title, body }) => (
                  <li key={title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <span style={{ flexShrink: 0, marginTop: '0.4rem', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--sky-500)' }} />
                    <div>
                      <strong style={{ color: 'var(--slate-900)' }}>{title}</strong>
                      <p style={{ margin: '0.2rem 0 0', color: 'var(--slate-700)', fontSize: '0.96rem' }}>{body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ padding: '2.5rem', background: 'var(--slate-50)' }}>
              <div className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>What you bring</div>
              <h3 style={{ fontSize: '1.3rem', margin: '0.75rem 0 1.25rem' }}>Partners contribute</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
                {partnerContributions.map(({ title, body }) => (
                  <li key={title} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <span style={{ flexShrink: 0, marginTop: '0.4rem', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--slate-900)' }} />
                    <div>
                      <strong style={{ color: 'var(--slate-900)' }}>{title}</strong>
                      <p style={{ margin: '0.2rem 0 0', color: 'var(--slate-700)', fontSize: '0.96rem' }}>{body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNERSHIP MODELS ── */}
      <section id="models" className="bg-tint" style={{ padding: '6rem 0', borderTop: '1px solid var(--slate-200)', borderBottom: '1px solid var(--slate-200)' }}>
        <div className="container-x">
          <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', marginBottom: '3rem' }}>
            <div>
              <div className="eyebrow">Partnership models</div>
              <h2 style={{ fontSize: '2.25rem', lineHeight: 1.1, margin: '0.75rem 0 0' }}>Four ways we work together.</h2>
            </div>
            <p style={{ color: 'var(--slate-700)', fontSize: '1.05rem', alignSelf: 'end' }}>
              Engagement structures range from project-by-project co-delivery to long-term alliances. We&apos;re flexible on the model; we&apos;re inflexible on quality and IP handling.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {models.map(({ id, title, body, best }) => (
              <div key={id} className="card" style={{ background: '#fff' }}>
                <div className="mono" style={{ fontSize: '12px', color: 'var(--sky-600)', marginBottom: '1rem' }}>{id}</div>
                <h3 style={{ fontSize: '1.2rem', margin: '0 0 0.6rem' }}>{title}</h3>
                <p style={{ margin: '0 0 1rem', color: 'var(--slate-700)', fontSize: '0.96rem' }}>{body}</p>
                <div className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)' }}>→ Best for: {best}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO WE'RE LOOKING FOR ── */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container-x">
          <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem' }}>
            <div>
              <div className="eyebrow">Who we&apos;re looking for</div>
              <h2 style={{ fontSize: '2rem', lineHeight: 1.1, margin: '0.75rem 0 1rem' }}>
                Established firms with a real track record.
              </h2>
              <p style={{ color: 'var(--slate-500)', margin: 0 }}>
                We&apos;re selective because our clients are. The list on the right is a starting point, not a checklist — get in touch and we can talk.
              </p>
            </div>
            <div style={{ display: 'grid', gap: 0 }}>
              {criteria.map(({ title, body }, i) => (
                <div key={title} style={{ display: 'grid', gridTemplateColumns: '28px 1fr', gap: '1rem', padding: '1.1rem 0', borderBottom: i < criteria.length - 1 ? '1px solid var(--slate-200)' : undefined, alignItems: 'start' }}>
                  <CheckIcon />
                  <div>
                    <strong style={{ color: 'var(--slate-900)' }}>{title}</strong>
                    <p style={{ margin: '0.1rem 0 0', color: 'var(--slate-700)', fontSize: '0.95rem' }}>{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT STARTS ── */}
      <section className="bg-deep" style={{ padding: '6rem 0' }}>
        <div className="container-x">
          <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              <div className="eyebrow">How it starts</div>
              <h2 style={{ fontSize: '2.25rem', lineHeight: 1.1, margin: '0.75rem 0 1.25rem', color: '#fff' }}>
                A simple intake.
              </h2>
              <p style={{ color: 'var(--slate-400)', maxWidth: '32rem', margin: '0 0 2rem' }}>
                First contact is intentionally lightweight. If there&apos;s an obvious fit, we&apos;ll arrange a deeper technical conversation under NDA.
              </p>
              <Link href="/contact#partners" className="btn" style={{ background: '#fff', color: 'var(--slate-900)' }}>
                Reach out about partnership <span className="btn-arrow">→</span>
              </Link>
            </div>

            <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {steps.map(({ num, title, body }, i) => (
                <li key={num} style={{ display: 'grid', gridTemplateColumns: '3rem 1fr', gap: '1.25rem', padding: '1.5rem 0', borderBottom: i < steps.length - 1 ? '1px solid rgba(255,255,255,0.1)' : undefined }}>
                  <span className="mono" style={{ color: '#7DD3FC', fontSize: '13px' }}>{num}</span>
                  <div>
                    <h4 style={{ color: '#fff', fontSize: '1.05rem', margin: '0 0 0.3rem' }}>{title}</h4>
                    <p style={{ margin: 0, color: 'var(--slate-400)', fontSize: '0.95rem' }}>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
