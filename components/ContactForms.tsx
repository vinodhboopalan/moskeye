'use client'

import { useState } from 'react'
import Link from 'next/link'

function SuccessMessage({ text }: { text: string }) {
  return (
    <div style={{ padding: '2rem', textAlign: 'center', border: '1px solid var(--slate-200)', borderRadius: '12px', background: 'var(--slate-50)' }}>
      <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>✓</div>
      <p style={{ margin: 0, color: 'var(--slate-700)', fontWeight: 500 }}>{text}</p>
      <p style={{ margin: '0.5rem 0 0', color: 'var(--slate-500)', fontSize: '0.9rem' }}>We&apos;ll be in touch within 2 business days.</p>
    </div>
  )
}

export default function ContactForms() {
  const [customerSent, setCustomerSent] = useState(false)
  const [partnerSent, setPartnerSent] = useState(false)

  return (
    <section style={{ padding: '2rem 0 5rem' }}>
      <div className="container-x">
        {/* Tab nav */}
        <div className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
          <a href="#customers" className="contact-tab-link">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="mono" style={{ fontSize: '11px', color: 'var(--sky-600)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>For customers</div>
                <div style={{ fontWeight: 600, fontSize: '1.1rem', color: 'var(--slate-900)', marginTop: '0.3rem' }}>Start a project →</div>
              </div>
              <span style={{ fontSize: '1.2rem', color: 'var(--slate-400)' }}>↓</span>
            </div>
          </a>
          <a href="#partners" className="contact-tab-link">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="mono" style={{ fontSize: '11px', color: 'var(--sky-600)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>For partners</div>
                <div style={{ fontWeight: 600, fontSize: '1.1rem', color: 'var(--slate-900)', marginTop: '0.3rem' }}>Explore a partnership →</div>
              </div>
              <span style={{ fontSize: '1.2rem', color: 'var(--slate-400)' }}>↓</span>
            </div>
          </a>
        </div>

        {/* ── Customer intake ── */}
        <div id="customers" className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem', padding: '3rem 0', borderTop: '1px solid var(--slate-200)' }}>
          <div>
            <div className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>01 / Customers</div>
            <h2 style={{ fontSize: '1.75rem', lineHeight: 1.15, margin: '0.75rem 0 1rem' }}>Start a project</h2>
            <p style={{ color: 'var(--slate-700)', margin: '0 0 1.5rem' }}>
              Tell us about the part, the schedule, and what success looks like. We respond within two business days with a clear next step.
            </p>
            <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--slate-200)' }}>
              <div className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: '0.6rem' }}>Email directly</div>
              <a href="mailto:projects@moskeye.com" className="text-link" style={{ fontWeight: 500 }}>projects@moskeye.com</a>
            </div>
          </div>

          {customerSent ? (
            <SuccessMessage text="Message sent to projects@moskeye.com" />
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setCustomerSent(true) }}
              style={{ border: '1px solid var(--slate-200)', borderRadius: '12px', padding: '2rem', background: 'var(--slate-50)' }}
            >
              <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="label" htmlFor="c-name">Name</label>
                  <input className="input" id="c-name" name="name" type="text" required />
                </div>
                <div>
                  <label className="label" htmlFor="c-company">Company</label>
                  <input className="input" id="c-company" name="company" type="text" required />
                </div>
              </div>
              <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                <div>
                  <label className="label" htmlFor="c-email">Email</label>
                  <input className="input" id="c-email" name="email" type="email" required />
                </div>
                <div>
                  <label className="label" htmlFor="c-service">Primary interest</label>
                  <select className="input" id="c-service" name="service" required defaultValue="">
                    <option value="" disabled>Select…</option>
                    <option>Analog &amp; Mixed-Signal</option>
                    <option>RF &amp; Wireless</option>
                    <option>Power Management</option>
                    <option>Process Porting / Migration</option>
                    <option>Silicon Validation &amp; Yield</option>
                    <option>Technical Consulting</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <label className="label" htmlFor="c-message">Tell us about the project</label>
                <textarea className="textarea" id="c-message" name="message" rows={5} placeholder="Spec sheet, target schedule, foundry/node if known, anything else relevant." required />
              </div>
              <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--slate-500)' }}>Replies within 2 business days.</span>
                <button type="submit" className="btn btn-primary">Send inquiry <span className="btn-arrow">→</span></button>
              </div>
            </form>
          )}
        </div>

        {/* ── Partner intake ── */}
        <div id="partners" className="stack-mobile" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem', padding: '3rem 0', borderTop: '1px solid var(--slate-200)' }}>
          <div>
            <div className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>02 / Partners</div>
            <h2 style={{ fontSize: '1.75rem', lineHeight: 1.15, margin: '0.75rem 0 1rem' }}>Partner with Moskeye</h2>
            <p style={{ color: 'var(--slate-700)', margin: '0 0 1.5rem' }}>
              For analog &amp; RF design houses interested in co-delivery, joint proposals, or referrals. See the{' '}
              <Link href="/partners" className="text-link">Partners page</Link> for the full overview.
            </p>
            <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--slate-200)' }}>
              <div className="mono" style={{ fontSize: '11px', color: 'var(--slate-400)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: '0.6rem' }}>Email directly</div>
              <a href="mailto:partners@moskeye.com" className="text-link" style={{ fontWeight: 500 }}>partners@moskeye.com</a>
            </div>
          </div>

          {partnerSent ? (
            <SuccessMessage text="Message sent to partners@moskeye.com" />
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setPartnerSent(true) }}
              style={{ border: '1px solid var(--slate-200)', borderRadius: '12px', padding: '2rem' }}
            >
              <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="label" htmlFor="p-name">Your name</label>
                  <input className="input" id="p-name" name="name" type="text" required />
                </div>
                <div>
                  <label className="label" htmlFor="p-firm">Firm name</label>
                  <input className="input" id="p-firm" name="firm" type="text" required />
                </div>
              </div>
              <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                <div>
                  <label className="label" htmlFor="p-email">Email</label>
                  <input className="input" id="p-email" name="email" type="email" required />
                </div>
                <div>
                  <label className="label" htmlFor="p-region">Region / HQ</label>
                  <input className="input" id="p-region" name="region" type="text" placeholder="e.g. Bengaluru, India" required />
                </div>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <label className="label" htmlFor="p-model">Partnership model of interest</label>
                <select className="input" id="p-model" name="model" required defaultValue="">
                  <option value="" disabled>Select…</option>
                  <option>Co-delivery</option>
                  <option>Joint proposals</option>
                  <option>Bidirectional referrals</option>
                  <option>Strategic alliance</option>
                  <option>Open to discussion</option>
                </select>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <label className="label" htmlFor="p-message">Tell us about your firm</label>
                <textarea className="textarea" id="p-message" name="message" rows={5} placeholder="Team size, areas of expertise, recent tape-outs, foundries/nodes you work in, link to firm website." />
              </div>
              <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--slate-500)' }}>All submissions reviewed under NDA on request.</span>
                <button type="submit" className="btn btn-primary">Send introduction <span className="btn-arrow">→</span></button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
