'use client'

// Renders everything from service-detail-data.ts (the real per-service
// content from files/matjarx_{done_for_you,local_seo,concierge,growth_
// marketing}_content.md) that ServicesContent.tsx's existing compact hero/
// 3-block/6-grid/testimonial view never carried. Appended after
// ServicesContent's existing sections, per the active tab.

import { useState } from 'react'
import FaqSchema from '@/components/FaqSchema'
import type { ServiceKey } from '@/lib/services-data'
import { DFY, SEO, CONCIERGE, GROWTH, type ServiceDetail } from '@/lib/service-detail-data'
import { FaqList, bullet } from '@/components/FaqList'
import { H2, BlockList, CompareTable, TestimonialGrid } from '@/components/DetailPrimitives'
import { useCurrency } from '@/components/CurrencyProvider'
import { CONTAINER_WIDE, CONTAINER_MED, CONTAINER_NARROW, CONTAINER_PROSE } from '@/lib/page-styles'
import { getVideoByNumber } from '@/lib/videos-data'
import VideoEmbedSection from '@/components/videos/VideoEmbedSection'
import SingleVideoSchema from '@/components/videos/SingleVideoSchema'

const DETAIL: Record<ServiceKey, ServiceDetail> = { dfy: DFY, seo: SEO, concierge: CONCIERGE, growth: GROWTH }

// Hardcoded (not part of `content`/ServicesContentShape) so this block
// survives a copy change made through the content editor — same reasoning
// as AUDIT_VIDEO in WebsiteAuditContent.tsx.
const DFY_VIDEO = getVideoByNumber(18)

export default function ServiceDetailSections({ svc }: { svc: ServiceKey }) {
  // The service pages quote setup fees and monthly figures throughout.
  const { inText } = useCurrency()
  const d = DETAIL[svc]
  const [openFaq, setOpenFaq] = useState(-1)

  return (
    <>
      {/* Challenge */}
      <section style={{ maxWidth: CONTAINER_NARROW, margin: '0 auto', padding: '76px 24px 0' }}>
        <h2 style={H2}>{d.challenge.title}</h2>
        {d.challenge.intro && <p style={{ margin: '-10px 0 16px', fontSize: 15, lineHeight: 1.62, color: 'var(--ink-4)' }}>{d.challenge.intro}</p>}
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>{d.challenge.points.map((it, i) => bullet(it, i))}</ul>
      </section>

      {/* Solution / how it works */}
      <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '66px 24px 0' }}>
        <h2 style={H2}>{d.solution.title}</h2>
        {d.solution.intro && <p style={{ margin: '-10px 0 22px', fontSize: 15, lineHeight: 1.62, color: 'var(--ink-4)' }}>{d.solution.intro}</p>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 16 }}>
          {d.solution.steps.map((s, i) => (
            <div key={s.title} className="glass-card" style={{ padding: '20px 24px 24px', borderRadius: 20 }}>
              <span style={{ display: 'block', marginBottom: 8, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 24, color: 'var(--moss-light)' }}>{i + 1}</span>
              <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 14.5, color: 'var(--ink-1)' }}>{s.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink-5)' }}>{inText(s.body)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Video — DFY only (see DFY_VIDEO above) */}
      {svc === 'dfy' && (
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '66px 24px 0' }}>
          <VideoEmbedSection
            heading="See it in action"
            title={DFY_VIDEO.title}
            url={DFY_VIDEO.url}
            caption={DFY_VIDEO.body}
          />
        </section>
      )}

      {/* Who we serve */}
      {d.whoWeServe && (
        <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '66px 24px 0' }}>
          <h2 style={H2}>{d.whoWeServe.title}</h2>
          <p style={{ margin: '-10px 0 20px', fontSize: 14.5, color: 'var(--ink-5)' }}>{d.whoWeServe.intro}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {d.whoWeServe.groups.map((g) => (
              <div key={g.title} className="glass-card" style={{ padding: '16px 20px', borderRadius: 16 }}>
                <span style={{ display: 'block', marginBottom: 4, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 14, color: 'var(--ink-1)' }}>{g.title}</span>
                <span style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--ink-5)' }}>{g.items}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Timeline */}
      {d.timeline && (
        <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '66px 24px 0' }}>
          <h2 style={H2}>{d.timeline.title}</h2>
          <CompareTable headers={['When', 'What Happens']} rows={d.timeline.rows} />
        </section>
      )}

      {/* Included */}
      <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '66px 24px 0' }}>
        <h2 style={H2}>{d.included.title}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 18 }}>
          {d.included.sections.map((s) => (
            <div key={s.title} className="glass-card" style={{ padding: '22px 24px 24px', borderRadius: 20 }}>
              <h3 style={{ margin: '0 0 14px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 16.5, color: 'var(--ink-1)' }}>{s.title}</h3>
              <BlockList blocks={s.blocks} />
            </div>
          ))}
        </div>
      </section>

      {/* Differentiator (DFY DIY/agency, Concierge "what counts") */}
      {d.differentiator && (
        <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '66px 24px 0' }}>
          <h2 style={H2}>{d.differentiator.title}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
            {d.differentiator.groups.map((g) => (
              <div key={g.title} className="glass-card" style={{ padding: '20px 24px 24px', borderRadius: 20, border: g.positive ? '1.5px solid var(--olive)' : undefined }}>
                <h3 style={{ margin: '0 0 10px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 15, color: g.positive ? 'var(--olive)' : 'var(--ink-1)' }}>{g.title}</h3>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>{g.items.map((it, i) => bullet(it, i))}</ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Process (SEO) */}
      {d.process && (
        <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '66px 24px 0' }}>
          <h2 style={H2}>{d.process.title}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
            {d.process.phases.map((ph) => (
              <div key={ph.title} className="glass-card" style={{ padding: '20px 24px 24px', borderRadius: 20 }}>
                <h3 style={{ margin: '0 0 10px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 14.5, color: 'var(--ink-1)' }}>{ph.title}</h3>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>{ph.items.map((it, i) => bullet(it, i))}</ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Numbers / ROI (SEO) */}
      {d.numbers && (
        <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '66px 24px 0' }}>
          <h2 style={H2}>{d.numbers.title}</h2>
          <CompareTable headers={['Metric', 'Value']} rows={d.numbers.rows} />
          {d.numbers.footnote && <p style={{ margin: '16px 0 0', fontSize: 13, lineHeight: 1.6, color: 'var(--ink-5)' }}>{inText(d.numbers.footnote)}</p>}
        </section>
      )}

      {/* Plan table (SEO) */}
      {d.planTable && (
        <section style={{ maxWidth: CONTAINER_NARROW, margin: '0 auto', padding: '66px 24px 0' }}>
          <h2 style={H2}>{d.planTable.title}</h2>
          <CompareTable headers={d.planTable.table.headers} rows={d.planTable.table.rows} />
          {d.planTable.note && <p style={{ margin: '16px 0 0', fontSize: 13, color: 'var(--ink-5)' }}>{inText(d.planTable.note)}</p>}
        </section>
      )}

      {/* Marketing journey (Growth) */}
      {d.marketingJourney && (
        <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '66px 24px 0' }}>
          <h2 style={H2}>{d.marketingJourney.title}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {d.marketingJourney.months.map((m) => (
              <div key={m.title} className="glass-card" style={{ padding: '22px 24px 24px', borderRadius: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 18 }}>
                <div>
                  <h3 style={{ margin: '0 0 4px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 15.5, color: 'var(--ink-1)' }}>{m.title}</h3>
                  <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--olive)' }}>{m.focus}</span>
                </div>
                <div>
                  <span style={{ display: 'block', marginBottom: 6, fontSize: 11.5, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--ink-5)', fontWeight: 600 }}>What We Do</span>
                  <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>{m.weDo.map((it, i) => bullet(it, i))}</ul>
                </div>
                <div>
                  <span style={{ display: 'block', marginBottom: 6, fontSize: 11.5, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--ink-5)', fontWeight: 600 }}>Your Action</span>
                  <ul style={{ margin: '0 0 8px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>{m.yourAction.map((it, i) => bullet(it, i))}</ul>
                  <span style={{ fontSize: 12.5, color: 'var(--ink-5)' }}><strong>Outcome:</strong> {m.outcome}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Case studies */}
      {d.caseStudies && d.caseStudies.items.length > 0 && (
      <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '66px 24px 0' }}>
        <h2 style={H2}>{d.caseStudies.title}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 18 }}>
          {d.caseStudies.items.map((c) => (
            <div key={c.title} className="glass-card" style={{ padding: '22px 24px 24px', borderRadius: 20 }}>
              <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 15.5, color: 'var(--ink-1)' }}>{c.title}</h3>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>{c.lines.map((it, i) => bullet(it, i))}</ul>
            </div>
          ))}
        </div>
      </section>
      )}

      {/* More testimonials */}
      {d.testimonials && (
        <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '66px 24px 0' }}>
          <h2 style={H2}>What Customers Say</h2>
          <TestimonialGrid items={d.testimonials.items} />
        </section>
      )}

      {/* Slavi's story (Growth) */}
      {d.slaviStory && (
        <section style={{ maxWidth: CONTAINER_NARROW, margin: '0 auto', padding: '66px 24px 0' }}>
          <div className="glass-dark-panel" style={{ padding: 'clamp(26px, 3.6vw, 40px)', borderRadius: 26 }}>
            <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 19, color: 'var(--ink-inverse)' }}>{d.slaviStory.title}</h3>
            <p style={{ margin: '0 0 14px', fontSize: 14.5, lineHeight: 1.65, color: 'rgba(var(--ink-on-dark-rgb), 0.82)' }}>&ldquo;{inText(d.slaviStory.quote)}&rdquo;</p>
            <span style={{ display: 'block', marginBottom: 12, fontSize: 13, fontWeight: 600, color: 'var(--moss-light)' }}>{d.slaviStory.name}</span>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
              {d.slaviStory.points.map((p, i) => <li key={i} style={{ fontSize: 13, color: 'rgba(var(--ink-on-dark-rgb), 0.7)' }}>• {p}</li>)}
            </ul>
          </div>
        </section>
      )}

      {/* Pricing detail (DFY) */}
      {d.pricing && (
        <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '66px 24px 0' }}>
          <h2 style={H2}>{d.pricing.title}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 18 }}>
            {d.pricing.setup && (
              <div className="glass-card" style={{ padding: '22px 24px 24px', borderRadius: 20 }}>
                <span style={{ display: 'block', marginBottom: 10, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 18, color: 'var(--ink-1)' }}>{inText(d.pricing.setup.amount)}</span>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>{d.pricing.setup.items.map((it, i) => bullet(it, i))}</ul>
              </div>
            )}
            {d.pricing.monthly && (
              <div className="glass-card" style={{ padding: '22px 24px 24px', borderRadius: 20 }}>
                <span style={{ display: 'block', marginBottom: 10, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 18, color: 'var(--ink-1)' }}>{inText(d.pricing.monthly.amount)}</span>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>{d.pricing.monthly.items.map((it, i) => bullet(it, i))}</ul>
              </div>
            )}
          </div>
          {d.pricing.note && <p style={{ margin: '18px 0 0', fontSize: 13.5, fontWeight: 600, color: 'var(--olive)' }}>{inText(d.pricing.note)}</p>}
        </section>
      )}

      {/* Why choose */}
      <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '66px 24px 0' }}>
        <h2 style={H2}>{d.whyChoose.title}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 16 }}>
          {d.whyChoose.items.map((it) => (
            <div key={it.h} className="glass-card" style={{ padding: '20px 24px 24px', borderRadius: 20 }}>
              <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 14.5, color: 'var(--ink-1)' }}>{it.h}</h3>
              {it.body && <p style={{ margin: '0 0 8px', fontSize: 13.5, color: 'var(--ink-5)' }}>{inText(it.body)}</p>}
              {it.items && <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>{it.items.map((x, i) => bullet(x, i))}</ul>}
            </div>
          ))}
        </div>
      </section>

      {/* Access & communication (Concierge) */}
      {d.access && (
        <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '66px 24px 0' }}>
          <h2 style={H2}>{d.access.title}</h2>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>{d.access.channels.map((it, i) => bullet(it, i))}</ul>
        </section>
      )}

      {/* FAQ */}
      <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '66px 24px 0' }}>
        {/* Rendered since launch, never declared. */}
        <FaqSchema faqs={d.faqs.items.map((f) => ({ question: f.q, answer: f.a }))} />
        {svc === 'dfy' && <SingleVideoSchema video={DFY_VIDEO} />}
        <h2 style={{ ...H2, textAlign: 'center' }}>{d.faqs.title}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <FaqList items={d.faqs.items} openIdx={openFaq} onToggle={setOpenFaq} bullets />
        </div>
      </section>

      {/* Closing + bottom line */}
      <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '66px 24px 0' }}>
        <div style={{ padding: 'clamp(28px, 4vw, 44px)', borderRadius: 26, background: 'var(--navy-deepest)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center' }}>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 32px)', color: 'var(--ink-inverse)' }}>{d.closing.title}</h2>
          {d.closing.body && <p style={{ margin: 0, maxWidth: '34em', fontSize: 14.5, color: 'rgba(var(--ink-inverse-rgb), 0.68)' }}>{inText(d.closing.body)}</p>}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', paddingTop: 6 }}>
            {d.closing.ctas.map((c, i) => {
              const label = inText(typeof c === 'string' ? c : c.label)
              const href = typeof c === 'string' ? null : c.href
              const style = { padding: '13px 20px', borderRadius: 999, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 13.5, textDecoration: 'none', display: 'inline-block', color: i === 0 ? 'var(--ink-on-butter)' : 'var(--ink-inverse)', background: i === 0 ? 'var(--butter)' : 'rgba(var(--ink-inverse-rgb), 0.09)', border: i === 0 ? undefined : '1.5px solid rgba(var(--ink-inverse-rgb), 0.2)' }
              // A string with no destination still renders inert rather than
              // as a link to nowhere -- but every CTA in the data has one.
              return href ? (
                <a key={label} href={href} style={style}>{label}</a>
              ) : (
                <span key={label} style={style}>{label}</span>
              )
            })}
          </div>
        </div>
      </section>

      {d.bottomLine && (
        <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '46px 24px 0', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 'clamp(20px, 2.8vw, 26px)', color: 'var(--ink-1)' }}>{d.bottomLine.title}</h3>
          {d.bottomLine.body.map((p) => <p key={p} style={{ margin: '0 0 6px', fontSize: 14.5, color: 'var(--ink-5)' }}>{p}</p>)}
        </section>
      )}
    </>
  )
}
