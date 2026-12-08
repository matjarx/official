'use client'

// Plan page — from Marketing - Plan*.dc.html. One template, four
// variants driven by planKey: breadcrumb, tag pill, hero with price/setup
// pair, "what you get" feature card, "who it's for" cards, a navy delta
// panel comparing against the adjacent tier, FAQs, and cards to the other
// three plans.

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import SiteChrome from '@/components/SiteChrome'
import AmbientOrbs from '@/components/AmbientOrbs'
import { routes, appSignup } from '@/lib/routes'
import { breadcrumbJsonLd } from '@/lib/schema'
import { escapeScriptHtml } from '@/lib/safe-script'
import { trackEvent } from '@/lib/analytics'
import { ALL_PLANS, PLAN_DATA, otherPlansFor, CYCLE_FACTOR, type PlanKey } from '@/lib/plan-data'
import { money } from '@/lib/money'
import { PLAN_TIER_ICONS } from '@/lib/partner-icons-data'
import type { PlanContentShape } from '@/lib/marketing-content'
import PlanDetailSections from './PlanDetailSections'
import { FaqList } from '@/components/FaqList'
import FaqSchema, { fromPairs } from '@/components/FaqSchema'
import { useCurrency } from '@/components/CurrencyProvider'
import { BUSINESS_PHONE_DISPLAY, WHATSAPP_HREF } from '@/lib/contact-details'
import { seoH1 } from '@/lib/seo-h1'
import BodyLinks from '@/components/BodyLinks'
import { PAGE_ROOT, CONTAINER_WIDE, CONTAINER_MED, CONTAINER_NARROW, CONTAINER_PROSE } from '@/lib/page-styles'
import { getVideoByNumber } from '@/lib/videos-data'
import VideoEmbedSection from '@/components/videos/VideoEmbedSection'
import SingleVideoSchema from '@/components/videos/SingleVideoSchema'

const DEFAULT_CONTENT: Record<PlanKey, PlanContentShape> = (Object.keys(ALL_PLANS) as PlanKey[]).reduce((acc, key) => {
  acc[key] = { ...ALL_PLANS[key], ...PLAN_DATA[key], detail: undefined }
  return acc
}, {} as Record<PlanKey, PlanContentShape>)

// Only Boost and Platinum have a matching video (see the Dec 2026
// video-match table); other plans render no embed at all.
const PLAN_VIDEO_NUMBER: Partial<Record<PlanKey, number>> = { boost: 14, platinum: 13 }

export default function PlanContent({ planKey, content = DEFAULT_CONTENT[planKey] }: { planKey: PlanKey; content?: PlanContentShape }) {
  const [openFaq, setOpenFaq] = useState(0)
  // The footer's selector drives these pages too -- a reader who switched to
  // AED on /pricing should not land on /launch-plan and be back in rupees.
  const { display, isBase, price } = useCurrency()

  const monthlyNum = Number(content.price.replace(/[^0-9]/g, '')) || 0
  const yearlySaving = monthlyNum * 12 - monthlyNum * 12 * CYCLE_FACTOR.yearly
  const twoYearSaving = monthlyNum * 24 - monthlyNum * 24 * CYCLE_FACTOR.two
  // `content` is this plan's full default data (ALL_PLANS + PLAN_DATA),
  // deep-merged with any admin override — `p`/`d` alias the same object
  // since both names were used historically for different subsets of it.
  const p = content
  const d = content
  const others = otherPlansFor(planKey)
  const videoNumber = PLAN_VIDEO_NUMBER[planKey]
  const video = videoNumber ? getVideoByNumber(videoNumber) : null
  // Approved caption: this plan's video says the offer ends 31 Dec 2026 --
  // review this embed (and whether the video needs replacing) on 1 Jan 2027.
  const videoCaption = planKey === 'platinum' ? 'Rs. 140,000 one-time setup, then Rs. 55,000 a month.' : video?.body

  return (
    <div style={PAGE_ROOT}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(breadcrumbJsonLd([
        ['Home', routes.home],
        ['Plans', routes.pricing],
        [p.name, routes.plan(planKey)],
      ]))) }} />
      <FaqSchema faqs={fromPairs(d.faqs)} />
      {video && <SingleVideoSchema video={video} />}
      <AmbientOrbs />
      <div className="page-content">
        <SiteChrome active="pricing">

        {/* Breadcrumb */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '46px 24px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap', fontSize: 12.5, color: 'var(--ink-muted)' }}>
            <Link href={routes.home}>Home</Link>
            <span>/</span>
            <Link href={routes.pricing}>Plans</Link>
            <span>/</span>
            <span style={{ fontWeight: 600, color: 'var(--ink-1)' }}>{p.name}</span>
          </div>
        </section>

        {/* Hero */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '30px 24px 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: 'clamp(30px, 4vw, 54px)', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, minWidth: 0 }}>
            <span style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 9, padding: '8px 16px 8px 12px', borderRadius: 999, background: d.tagBg, border: `1px solid ${d.tagLine}`, fontSize: 12.5, fontWeight: 600, color: d.tagInk }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: d.tagDot }} />
              {d.tag}
            </span>

            <h1 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 14, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(30px, 5vw, 52px)', lineHeight: 1.06, letterSpacing: '-1.9px', color: 'var(--ink-1)' }}>
              {seoH1(content) ?? (
                <>{PLAN_TIER_ICONS[p.name as keyof typeof PLAN_TIER_ICONS] && (
                <span style={{ position: 'relative', width: 40, height: 40, flex: '0 0 auto' }}>
                  <Image src={PLAN_TIER_ICONS[p.name as keyof typeof PLAN_TIER_ICONS]} alt="" fill sizes="40px" style={{ objectFit: 'contain' }} />
                </span>
              )}
              <span>{p.name} Plan — <span className="marker">{d.headline}</span></span></>
              )}
            </h1>

            <p style={{ margin: 0, maxWidth: '34em', fontSize: 'clamp(14.5px, 1.7vw, 17.5px)', lineHeight: 1.6, color: 'var(--ink-4)' }}>{d.subhead}</p>

            {planKey === 'custom' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingTop: 4 }}>
                <span style={{ fontSize: 11.5, letterSpacing: '1.3px', textTransform: 'uppercase', color: 'var(--ink-muted)', fontWeight: 600 }}>Pricing</span>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(26px, 3.6vw, 34px)', letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>Typically Rs. 500,000 – 15M+</span>
                <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Scoped and quoted on a discovery call — no surprises</span>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18, flexWrap: 'wrap', paddingTop: 4 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span style={{ fontSize: 11.5, letterSpacing: '1.3px', textTransform: 'uppercase', color: 'var(--ink-muted)', fontWeight: 600 }}>Monthly</span>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
                    <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(30px, 4vw, 40px)', letterSpacing: '-1.4px', color: 'var(--ink-1)' }}>{display(p.price)}</span>
                    <span style={{ fontSize: 14, color: 'var(--ink-muted)' }}>/ mo</span>
                  </div>
                </div>
                <span style={{ width: 1, height: 44, background: 'rgba(var(--scrim-rgb), 0.14)' }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span style={{ fontSize: 11.5, letterSpacing: '1.3px', textTransform: 'uppercase', color: 'var(--ink-muted)', fontWeight: 600 }}>One-time setup</span>
                  <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(22px, 3vw, 28px)', letterSpacing: '-0.9px', color: 'var(--ink-1)' }}>{display(p.setup)}</span>
                </div>
                {/* Explains the mixed units: the worked examples and
                    comparison tables lower down are written copy quoting PKR,
                    not price tags this can convert. */}
                {!isBase && <span style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Approximate — billed in PKR</span>}
              </div>
            )}

            {planKey !== 'custom' && monthlyNum > 0 && (
              <p style={{ margin: 0, fontSize: 12.5, color: 'var(--olive)' }}>
                Pay yearly and save {price(yearlySaving) ?? money(yearlySaving)}, or two years upfront and save {price(twoYearSaving) ?? money(twoYearSaving)} — <Link href={routes.pricing} style={{ fontWeight: 600 }}>see the full breakdown</Link>
              </p>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 6 }}>
              {planKey === 'custom' ? (
                <Link href={routes.contact} onClick={() => trackEvent('cta_click', { label: `plan_${planKey}_cta` })} className="btn-primary">{d.ctaLabel}</Link>
              ) : (
                <a href={appSignup(planKey)} onClick={() => trackEvent('cta_click', { label: `plan_${planKey}_cta` })} className="btn-primary">{d.ctaLabel}</a>
              )}
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="btn-secondary">Ask a question</a>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 26px', paddingTop: 6 }}>
              {d.heroTicks.map((t) => (
                <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: 'var(--ink-4)' }}>
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="var(--olive)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto' }}><path d="m5 12.5 4.5 4.5L19 7" /></svg>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="glass-card" style={{ padding: '28px 30px 30px', borderRadius: 26, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 18, letterSpacing: '-0.4px', color: 'var(--ink-1)', marginRight: 'auto' }}>What you get</span>
                <span style={{ fontSize: 11.5, fontWeight: 600, padding: '6px 12px', borderRadius: 999, color: 'var(--ink-on-butter-alt)', background: 'var(--butter)', whiteSpace: 'nowrap' }}>{d.features.length} included</span>
              </div>
              {d.inherits && <span style={{ fontSize: 13.5, fontWeight: 700, fontFamily: 'var(--font-lato), Lato, sans-serif', color: 'var(--olive)' }}>{d.inherits}</span>}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {d.features.map((f) => (
                  <span key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 11, fontSize: 14.5, lineHeight: 1.5, color: 'var(--ink-4-alt)' }}>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="var(--olive)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto', marginTop: 3 }}><path d="m5 12.5 4.5 4.5L19 7" /></svg>
                    {f}
                  </span>
                ))}
              </div>
            </div>
            <span style={{ textAlign: 'center', fontSize: 12.5, lineHeight: 1.55, color: 'var(--ink-muted)' }}>
              Prices in PKR. Gulf clients are quoted in AED — <Link href={routes.contact} style={{ fontWeight: 600 }}>ask for a quote</Link>.
            </span>
          </div>
        </section>

        {/* Who it's for */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', marginBottom: 38 }}>
            <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Who it&apos;s for</span>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(25px, 4vw, 36px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>{d.forTitle}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 20 }}>
            {d.audiences.map((a) => (
              <div key={a.title} className="glass-card" style={{ padding: '26px 26px 28px', borderRadius: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span style={{ width: 42, height: 42, borderRadius: 13, background: 'var(--navy)', display: 'grid', placeItems: 'center' }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="var(--butter)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={a.icon} /></svg>
                </span>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 18, letterSpacing: '-0.35px', color: 'var(--ink-1)' }}>{a.title}</h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--ink-5)' }}>{a.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Video (Boost and Platinum only — see the Dec 2026 video-match table) */}
        {video && (
          <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
            <VideoEmbedSection
              heading={`See ${p.name} in action`}
              title={video.title}
              url={video.url}
              caption={videoCaption || video.body}
            />
          </section>
        )}

        {/* Compare with adjacent tier */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div className="glass-dark-panel" style={{ padding: 'clamp(26px, 3.6vw, 44px)', borderRadius: 30, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 'clamp(26px, 4vw, 42px)', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
              <span style={{ fontSize: 12, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--moss-light)', fontWeight: 600 }}>Compared with {d.compareWith}</span>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-inverse)' }}>{d.compareTitle}</h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: 'rgba(var(--ink-on-dark-rgb), 0.68)' }}>{d.compareBody}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 4 }}>
                <Link className="btn-trace" href={routes.pricing} style={{ padding: '14px 24px', borderRadius: 999, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 14, color: 'var(--ink-on-butter)', background: 'var(--butter)' }}>Compare all plans</Link>
                <Link href={d.otherHref} className="btn-ghost">{d.otherLabel}</Link>
              </div>
            </div>
            <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {d.deltas.map((delta) => (
                <div key={delta.label} className="glass-dark-inner" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '15px 17px', borderRadius: 15 }}>
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke={delta.ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto' }}><path d={delta.icon} /></svg>
                  <span style={{ fontSize: 13.5, lineHeight: 1.45, color: 'rgba(var(--ink-on-dark-strong-rgb), 0.86)' }}>{delta.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <BodyLinks path={routes.plan(planKey)} />

        {/* FAQs */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 34, alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 }}>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.1px', color: 'var(--ink-1)' }}>{p.name} <span style={{ background: 'var(--butter)', padding: '0 8px', borderRadius: 3, color: 'var(--ink-on-butter)' }}>questions</span></h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'var(--ink-4)' }}>Anything else, call us on {BUSINESS_PHONE_DISPLAY} — a real person answers.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
              <FaqList items={d.faqs.map(([q, a]) => ({ q, a }))} openIdx={openFaq} onToggle={setOpenFaq} />
            </div>
          </div>
        </section>

        <PlanDetailSections planKey={planKey} />

        {/* Other plans */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <span style={{ display: 'block', marginBottom: 20, fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Other plans</span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 18 }}>
            {others.map((o) => (
              <Link key={o.name} href={o.href} className="plan-other-card glass-card" style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '24px 26px 26px', borderRadius: 22, color: 'var(--ink-1)' }}>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 20, letterSpacing: '-0.5px', color: 'var(--ink-1)' }}>{o.name}</span>
                <span style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--ink-5)' }}>{o.pitch}</span>
                <span style={{ display: 'flex', alignItems: 'baseline', gap: 5, paddingTop: 4 }}>
                  <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 20, letterSpacing: '-0.6px', color: 'var(--ink-1)' }}>{display(o.price)}</span>
                  {o.name !== 'Custom' && <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>/ mo</span>}
                </span>
                <span style={{ marginTop: 4, fontSize: 13, fontWeight: 600, color: 'var(--olive)' }}>See the {o.name} plan →</span>
              </Link>
            ))}
          </div>
        </section>

        <div style={{ height: 70 }} />
        </SiteChrome>
      </div>
    </div>
  )
}
