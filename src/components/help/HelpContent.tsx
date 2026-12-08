'use client'

// Help page — from Marketing - Help.dc.html. Search bar, 7 topic cards,
// 6 most-read links, 4 contact channels, full contact form with a
// subject-chip selector, navy contact-info panel, butter "already a
// client?" panel.

import { useState } from 'react'
import Link from 'next/link'
import SiteChrome from '@/components/SiteChrome'
import FaqSchema, { fromPairs } from '@/components/FaqSchema'
import AmbientOrbs from '@/components/AmbientOrbs'
import { routes, appLogin } from '@/lib/routes'
import { HELP_TOPICS, HELP_POPULAR, HELP_CHANNELS, HELP_SUBJECTS, HELP_CONTACT_ROWS, HELP_FAQS, HELP_VIDEOS, HELP_BY_PLAN, HELP_TROUBLESHOOTING, HELP_KNOWLEDGE_BASE, HELP_BEST_PRACTICES, HELP_QUICK_LINKS } from '@/lib/help-data'
import { FaqList } from '@/components/FaqList'
import LeadForm from '@/components/LeadForm'
import { seoH1 } from '@/lib/seo-h1'
import { PAGE_ROOT, CONTAINER_WIDE, CONTAINER_MED, CONTAINER_NARROW, CONTAINER_PROSE } from '@/lib/page-styles'

function slugFor(topic: string) {
  return HELP_TOPICS.find((t) => t.title === topic)?.slug
}

export type HelpHubContentShape = { topics: typeof HELP_TOPICS; popular: typeof HELP_POPULAR; faqs: typeof HELP_FAQS }
const DEFAULT_CONTENT: HelpHubContentShape = { topics: HELP_TOPICS, popular: HELP_POPULAR, faqs: HELP_FAQS }

export default function HelpContent({ content = DEFAULT_CONTENT }: { content?: HelpHubContentShape }) {
  const [openFaq, setOpenFaq] = useState(0)
  const HELP_TOPICS_ACTIVE = content.topics
  const HELP_POPULAR_ACTIVE = content.popular
  const HELP_FAQS_ACTIVE = content.faqs

  return (
    <div style={PAGE_ROOT}>
      <AmbientOrbs />
      <div className="page-content">
        <SiteChrome active="company">

        {/* Hero */}
        <section style={{ maxWidth: 1160, margin: '0 auto', padding: '56px 24px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, textAlign: 'center' }}>
          <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Help centre</span>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(30px, 5.2vw, 52px)', lineHeight: 1.07, letterSpacing: '-1.9px', color: 'var(--ink-1)' }}>
            {seoH1(content) ?? (
              <>How can we <span className="marker">help you</span>?</>
            )}
          </h1>
          <p style={{ margin: 0, maxWidth: '32em', fontSize: 'clamp(14.5px, 1.7vw, 17px)', lineHeight: 1.6, color: 'var(--ink-4)' }}>Search the guides below, or talk to a real person — whichever you prefer.</p>

          <div className="glass-chip" style={{ width: 'min(560px, 100%)', display: 'flex', alignItems: 'center', gap: 12, padding: '15px 18px', borderRadius: 16 }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--ink-muted)" strokeWidth="1.9" strokeLinecap="round" style={{ flex: '0 0 auto' }}><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
            <input type="search" name="q" placeholder="Search help articles…" style={{ all: 'unset', flex: 1, minWidth: 0, fontFamily: 'var(--font-open-sans), sans-serif', fontSize: 14.5, color: 'var(--ink-2)' }} />
          </div>
        </section>

        {/* Topic cards */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '46px 24px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 20 }}>
            {HELP_TOPICS_ACTIVE.map((t) => (
              <Link key={t.slug} href={routes.helpArticle(t.slug)} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '26px 26px 28px', borderRadius: 22 }}>
                <span style={{ width: 42, height: 42, borderRadius: 13, background: 'var(--navy)', display: 'grid', placeItems: 'center' }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="var(--butter)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={t.icon} /></svg>
                </span>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 18.5, letterSpacing: '-0.35px', color: 'var(--ink-1)' }}>{t.title}</span>
                <span style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--ink-5)' }}>{t.body}</span>
                <span style={{ marginTop: 'auto', paddingTop: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--olive)', marginLeft: 'auto' }}>Read the guide →</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Most read */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <span style={{ display: 'block', marginBottom: 22, fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Most read this month</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 14 }}>
            {HELP_POPULAR_ACTIVE.map((p) => {
              const topicSlug = slugFor(p.topic)
              return (
                <Link key={p.title} href={topicSlug ? routes.helpArticle(topicSlug) : routes.help} className="glass-chip" style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '18px 20px', borderRadius: 16 }}>
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="var(--olive)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto' }}><path d="M7 3.5h7l4 4v13H7zM14 3.5v4h4M10 13h6M10 16.5h4" /></svg>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.4, color: 'var(--ink-1)' }}>{p.title}</span>
                    <span style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>{p.topic}</span>
                  </span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* FAQ */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <span style={{ display: 'block', marginBottom: 22, fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Common questions answered</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <FaqList items={HELP_FAQS_ACTIVE.map(([q, a]) => ({ q, a }))} openIdx={openFaq} onToggle={setOpenFaq} itemKey={(_, i) => i} />
          </div>
        </section>

        {/* Video tutorials */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <span style={{ display: 'block', marginBottom: 22, fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Learn by watching</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 20 }}>
            {HELP_VIDEOS.map((v) => (
              <div key={v.group} className="glass-card" style={{ padding: '24px 26px 26px', borderRadius: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 16.5, color: 'var(--ink-1)' }}>{v.group}</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {v.items.map((it) => (
                    <span key={it} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13.5, color: 'var(--ink-5)' }}>
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="var(--olive)" strokeWidth="1.9" style={{ flex: '0 0 auto' }}><circle cx="12" cy="12" r="9" /><path d="m10 9 5 3-5 3z" /></svg>
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* By plan */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <span style={{ display: 'block', marginBottom: 22, fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Help for your plan</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18 }}>
            {HELP_BY_PLAN.map((p) => (
              <div key={p.plan} style={{ padding: '22px 24px 24px', borderRadius: 20, background: 'var(--surface)', border: '1px solid rgba(var(--ink-1-rgb), 0.08)', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 16, color: 'var(--ink-1)' }}>{p.plan} plan members</span>
                {p.items.map((it) => (
                  <span key={it} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, lineHeight: 1.5, color: 'var(--ink-5)' }}>
                    <span style={{ width: 7, height: 7, flex: '0 0 auto', marginTop: 6, borderRadius: '50%', background: 'var(--olive)' }} />
                    {it}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Troubleshooting */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <span style={{ display: 'block', marginBottom: 22, fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Common issues &amp; solutions</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 14 }}>
            {HELP_TROUBLESHOOTING.map((t) => {
              const slug = slugFor(t.topic)
              return (
                <Link key={t.issue} href={slug ? routes.helpArticle(slug) : routes.help} className="glass-chip" style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '18px 20px', borderRadius: 16 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-1)' }}>{t.issue}</span>
                  <span style={{ fontSize: 12.5, color: 'var(--olive)', fontWeight: 600 }}>{t.topic} guide →</span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* Knowledge base */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <span style={{ display: 'block', marginBottom: 22, fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Complete documentation</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 18 }}>
            {HELP_KNOWLEDGE_BASE.map((k) => (
              <div key={k.group} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 15.5, color: 'var(--ink-1)' }}>{k.group}</span>
                {k.items.map((it) => (
                  <span key={it} style={{ fontSize: 13.5, color: 'var(--ink-5)' }}>{it}</span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Best practices */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <span style={{ display: 'block', marginBottom: 22, fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Tips for success</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18 }}>
            {HELP_BEST_PRACTICES.map((b) => (
              <div key={b.group} className="glass-card" style={{ padding: '22px 24px 24px', borderRadius: 20, display: 'flex', flexDirection: 'column', gap: 9 }}>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 16, color: 'var(--ink-1)' }}>{b.group}</span>
                {b.items.map((it) => (
                  <span key={it} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, lineHeight: 1.5, color: 'var(--ink-5)' }}>
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="var(--olive)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto', marginTop: 3 }}><path d="m5 12.5 4.5 4.5L19 7" /></svg>
                    {it}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Getting help with... quick links table */}
        <section style={{ maxWidth: CONTAINER_NARROW, margin: '0 auto', padding: '76px 24px 0' }}>
          <span style={{ display: 'block', marginBottom: 22, fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Quick links by topic</span>
          <div className="glass-card" style={{ borderRadius: 20, overflow: 'hidden' }}>
            {HELP_QUICK_LINKS.map((row, i) => {
              const slug = slugFor(row.goTo)
              return (
                <Link key={row.topic} href={slug ? routes.helpArticle(slug) : routes.help} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, padding: '15px 22px', borderTop: i > 0 ? '1px solid rgba(var(--ink-1-rgb), 0.07)' : undefined }}>
                  <span style={{ fontSize: 14.5, color: 'var(--ink-3)' }}>{row.topic}</span>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--olive)', whiteSpace: 'nowrap' }}>{row.goTo} →</span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* Talk to us channels */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', marginBottom: 38 }}>
            <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Talk to us</span>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(25px, 4vw, 38px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>A real person, not a ticket queue</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 18 }}>
            {HELP_CHANNELS.map((c) => (
              <div key={c.title} style={{ display: 'flex', flexDirection: 'column', gap: 11, padding: '26px 26px 28px', borderRadius: 22, background: c.bg, border: `1.5px solid ${c.line}`, backdropFilter: 'blur(22px)', boxShadow: c.shadow }}>
                <span style={{ width: 42, height: 42, borderRadius: 13, background: c.iconBg, display: 'grid', placeItems: 'center' }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={c.iconInk} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={c.icon} /></svg>
                </span>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 17.5, letterSpacing: '-0.3px', color: c.ink }}>{c.title}</span>
                <span style={{ fontSize: 14.5, fontWeight: 600, color: c.valueInk, wordBreak: 'break-word' }}>{c.value}</span>
                <span style={{ fontSize: 13, lineHeight: 1.55, color: c.muted }}>{c.note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Contact form + info */}
        <section id="contact" style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '46px 24px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 22, alignItems: 'start' }}>

              <LeadForm
                source="help_center"
                topics={HELP_SUBJECTS}
                topicLabel="What&rsquo;s this about?"
                heading="Send us a message"
                intro="Karachi office: Monday to Saturday, 10am to 8pm. We reply the same working day."
                headingStyle={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.4vw, 30px)', letterSpacing: '-1px', color: 'var(--ink-1)' }}
                messageLabel="How can we help?"
                messagePlaceholder="Tell us what you need — the more detail, the better we can answer first time."
                style={{ padding: '32px 32px 34px', borderRadius: 26, background: 'rgba(var(--surface-rgb), 0.66)', border: '1px solid rgba(var(--ink-inverse-rgb), 0.9)', backdropFilter: 'blur(22px)', boxShadow: '0 20px 48px rgba(var(--scrim-rgb), 0.09), inset 0 1px 0 rgba(var(--ink-inverse-rgb), 0.95)', display: 'flex', flexDirection: 'column', gap: 18, minWidth: 0 }}
                submitClassName="btn-primary"
                chipBg="var(--cream)"
              />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, minWidth: 0 }}>
              <div className="glass-dark-panel" style={{ padding: '28px 30px 30px', borderRadius: 26, display: 'flex', flexDirection: 'column', gap: 20 }}>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 20, letterSpacing: '-0.5px', color: 'var(--ink-inverse)' }}>Contact information</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {HELP_CONTACT_ROWS.map((r) => (
                    <div key={r.label} style={{ display: 'flex', gap: 13, alignItems: 'flex-start' }}>
                      <span style={{ width: 34, height: 34, flex: '0 0 auto', borderRadius: 10, background: 'rgba(var(--moss-light-rgb), 0.16)', border: '1px solid rgba(var(--moss-light-rgb), 0.3)', display: 'grid', placeItems: 'center' }}>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="var(--moss-light)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={r.icon} /></svg>
                      </span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
                        <span style={{ fontSize: 11, letterSpacing: '1.3px', textTransform: 'uppercase', color: 'rgba(var(--ink-on-dark-rgb), 0.45)', fontWeight: 600 }}>{r.label}</span>
                        <span style={{ fontSize: 14.5, lineHeight: 1.5, color: 'rgba(var(--ink-inverse-rgb), 0.9)' }}>{r.value}</span>
                        {r.note && <span style={{ fontSize: 12.5, lineHeight: 1.5, color: 'rgba(var(--ink-on-dark-rgb), 0.55)' }}>{r.note}</span>}
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ height: 168, borderRadius: 16, background: 'linear-gradient(150deg, #1B4B6E, var(--ink-2))', border: '1px solid rgba(var(--ink-inverse-rgb), 0.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--moss-light)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /></svg>
                  <span style={{ fontSize: 12.5, color: 'rgba(var(--ink-on-dark-rgb), 0.55)' }}>Zamzama, Clifton, Karachi</span>
                </div>
              </div>

              <div style={{ padding: '26px 28px 28px', borderRadius: 26, background: 'linear-gradient(150deg, rgba(var(--butter-rgb), 0.9), rgba(var(--moss-light-rgb), 0.9))', border: '1px solid rgba(var(--ink-inverse-rgb), 0.7)', backdropFilter: 'blur(22px)', boxShadow: '0 22px 50px rgba(var(--olive-rgb), 0.22), inset 0 1px 0 rgba(var(--ink-inverse-rgb), 0.85)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span style={{ fontSize: 11.5, letterSpacing: '1.6px', textTransform: 'uppercase', color: '#4A5518', fontWeight: 700 }}>Already a client?</span>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 22, lineHeight: 1.18, letterSpacing: '-0.7px', color: '#1F2A08' }}>Message your concierge from the dashboard for a reply within 30 minutes, Monday to Friday, 10am–8pm.</span>
                <a href={appLogin} className="btn-navy" style={{ alignSelf: 'flex-start', marginTop: 6 }}>Open my dashboard</a>
              </div>
            </div>
          </div>
        </section>

        <div style={{ height: 70 }} />
        {/* The questions were on the page and nowhere in the structured data. */}
        <FaqSchema faqs={fromPairs(HELP_FAQS_ACTIVE)} />
        </SiteChrome>
      </div>
    </div>
  )
}
