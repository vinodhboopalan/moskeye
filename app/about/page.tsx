import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'About' }

const stats = [
  { label: 'Production tape-outs', value: '50+', sub: "Across the team's careers.", last: false },
  { label: 'Process nodes', value: '180nm → 7nm', sub: 'Mature and advanced, multiple foundries.', last: false },
  { label: 'Years of senior experience', value: '75+', sub: 'Combined across the principals.', last: false },
  { label: 'Headquarters', value: 'Austin, TX', sub: 'United States.', small: true, last: true },
]

const principles = [
  { num: '01', title: 'Senior, not staffed.', body: 'Every engagement is led by a principal engineer. You talk to the person doing the work.' },
  { num: '02', title: 'Specialized, not generalist.', body: 'We do analog, RF, and the silicon to support them — and we say no to work outside that scope.' },
  { num: '03', title: 'Outcomes, not hours.', body: 'Scope is framed around tape-out milestones and lab results — what you actually need to ship.' },
  { num: '04', title: 'US-based, by design.', body: 'Onshore base of operations for IP, compliance, and time-zone alignment with US clients.' },
]

export default function AboutPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section style={{ padding: '6rem 0 3rem' }}>
        <div className="container-x">
          <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '5rem', alignItems: 'start' }}>
            <div>
              <div className="eyebrow">About Moskeye</div>
              <h1 style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 1.05, margin: '1rem 0 0' }}>
                A focused IC design firm based in Austin, Texas.
              </h1>
            </div>
            <div style={{ paddingTop: '1.5rem' }}>
              <p style={{ fontSize: '1.15rem', color: 'var(--slate-700)', margin: '0 0 1.25rem' }}>
                Moskeye is a specialized analog and RF IC design firm. We were founded on a single premise: a small team of senior engineers, working directly with the client, delivers better silicon than a large staffing bench ever will.
              </p>
              <p style={{ fontSize: '1.05rem', color: 'var(--slate-500)', margin: 0 }}>
                We work with US semiconductor companies, hardware startups, and systems teams who need a partner that knows the difference between a schematic that simulates and a part that yields.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ padding: '3rem 0 5rem' }}>
        <div className="container-x">
          <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 0, borderTop: '1px solid var(--slate-200)', borderBottom: '1px solid var(--slate-200)' }}>
            {stats.map(({ label, value, sub, small, last }, i) => (
              <div
                key={label}
                style={{
                  padding: last ? '2rem 0 2rem 1.5rem' : i === 0 ? '2rem 1.5rem 2rem 0' : '2rem 1.5rem',
                  borderRight: last ? undefined : '1px solid var(--slate-200)',
                }}
              >
                <div className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: '0.75rem' }}>
                  {label}
                </div>
                <div className="stat-num" style={small ? { fontSize: '1.5rem', fontWeight: 600 } : undefined}>
                  {value}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)', margin: '0.5rem 0 0' }}>{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW WE WORK ── */}
      <section className="bg-tint" style={{ padding: '6rem 0', borderTop: '1px solid var(--slate-200)', borderBottom: '1px solid var(--slate-200)' }}>
        <div className="container-x">
          <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '4rem', marginBottom: '3rem' }}>
            <div>
              <div className="eyebrow">How we work</div>
              <h2 style={{ fontSize: '2rem', lineHeight: 1.1, margin: '0.75rem 0 0' }}>Principles we hold to.</h2>
            </div>
            <p style={{ color: 'var(--slate-700)', fontSize: '1.05rem' }}>
              We&apos;re not trying to be everything. The shape of the firm is deliberate, and the way we engage reflects what we&apos;ve learned over decades of shipping silicon — most of it the hard way.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.25rem' }}>
            {principles.map(({ num, title, body }) => (
              <div key={num} className="card" style={{ background: '#fff' }}>
                <div className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)' }}>{num}</div>
                <h3 style={{ fontSize: '1.1rem', margin: '0.75rem 0 0.5rem' }}>{title}</h3>
                <p style={{ margin: 0, color: 'var(--slate-700)', fontSize: '0.96rem' }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP ── */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container-x">
          <div style={{ marginBottom: '3rem', maxWidth: '48rem' }}>
            <div className="eyebrow">Leadership</div>
            <h2 style={{ fontSize: '2rem', lineHeight: 1.1, margin: '0.75rem 0 0' }}>
              Founded by senior analog &amp; RF engineers.
            </h2>
          </div>

          <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem', alignItems: 'start', border: '1px solid var(--slate-200)', borderRadius: '12px', padding: '2.5rem' }}>
            <div style={{ aspectRatio: '1', background: 'repeating-linear-gradient(45deg, var(--slate-100), var(--slate-100) 8px, var(--slate-50) 8px, var(--slate-50) 16px)', borderRadius: '8px', border: '1px solid var(--slate-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '220px' }}>
              <span className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>
                [ founder portrait ]
              </span>
            </div>

            <div>
              <div className="mono" style={{ fontSize: '12px', color: 'var(--slate-500)', marginBottom: '0.5rem' }}>
                FOUNDER &amp; PRINCIPAL ENGINEER
              </div>
              <h3 style={{ fontSize: '1.65rem', margin: '0 0 0.5rem' }}>[ Founder name ]</h3>
              <p style={{ margin: '0 0 1.25rem', color: 'var(--slate-700)' }}>
                Two decades of analog and RF IC design across mature and advanced nodes. Previously held senior design roles at major US semiconductor companies, with multiple production tape-outs in cellular RF, high-speed converters, and integrated power.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', paddingTop: '1.25rem', borderTop: '1px solid var(--slate-200)' }}>
                {[
                  { label: 'Focus', value: 'RF transceivers, data converters, references' },
                  { label: 'Education', value: 'MS / PhD in Electrical Engineering' },
                  { label: 'Based in', value: 'Austin, Texas' },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>{label}</div>
                    <p style={{ margin: '0.3rem 0 0', fontSize: '0.95rem' }}>{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p style={{ marginTop: '2rem', color: 'var(--slate-500)', fontSize: '0.95rem' }}>
            The principal team is supported by a small, vetted bench of senior contributors.{' '}
            <Link href="/contact" className="text-link">Get in touch</Link> for detailed bios under NDA.
          </p>
        </div>
      </section>

      {/* ── LOCATION ── */}
      <section className="bg-deep" style={{ padding: '5rem 0' }}>
        <div className="container-x">
          <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <div className="eyebrow">Headquartered in</div>
              <h2 style={{ fontSize: '3rem', lineHeight: 1.05, margin: '0.75rem 0 1.25rem', color: '#fff' }}>
                Austin, Texas.
              </h2>
              <p style={{ color: 'var(--slate-400)', maxWidth: '32rem', margin: '0 0 1.5rem' }}>
                We chose Austin deliberately. It puts us in the center of US semiconductor activity, with direct access to fabless companies, foundry partners, and a deep pool of senior IC talent.
              </p>
              <div className="mono" style={{ fontSize: '13px', color: '#7DD3FC' }}>
                30.2672° N, 97.7431° W
              </div>
            </div>

            <div style={{ position: 'relative', aspectRatio: '4/3', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '2rem', background: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px) 0 0 / 100% 24px, linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px) 0 0 / 24px 100%' }}>
              <div className="mono" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>
                United States
              </div>
              <div className="mono" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', position: 'absolute', bottom: '1rem', right: '1rem' }}>
                Travis County, TX
              </div>
              <div style={{ position: 'absolute', top: '55%', left: '38%', transform: 'translate(-50%, -50%)' }}>
                <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#0EA5E9', boxShadow: '0 0 0 4px rgba(14,165,233,0.25), 0 0 0 10px rgba(14,165,233,0.12)' }} />
              </div>
              <div style={{ position: 'absolute', top: '55%', left: '38%', transform: 'translate(8px, -50%)', paddingLeft: '1.5rem' }}>
                <div className="mono" style={{ fontSize: '12px', color: '#fff' }}>Moskeye HQ</div>
                <div className="mono" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Austin, TX</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
