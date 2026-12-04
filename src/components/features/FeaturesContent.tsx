'use client'

// Features page — from Marketing - Features.dc.html. Five tabs, six cards
// each (badged by unlocking tier), the editor showcase mid-page, an
// "included on every plan" strip, and FAQs.

import { useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image'
import SiteChrome from '@/components/SiteChrome'
import FaqSchema, { fromPairs } from '@/components/FaqSchema'
import AmbientOrbs from '@/components/AmbientOrbs'
import { routes } from '@/lib/routes'
import { FEATURE_GROUPS, ALWAYS_ON, FEATURES_FAQ, type FeatureGroupKey } from '@/lib/features-data'
import { INTEGRATION_ICONS, SOCIAL_FEED_ICONS, ENGAGEMENT_ICONS } from '@/lib/feature-icons-data'
import type { FeaturesContentShape } from '@/lib/marketing-content'
import { FaqList } from '@/components/FaqList'
import { seoH1 } from '@/lib/seo-h1'
import { PAGE_ROOT, CONTAINER_WIDE, CONTAINER_MED, CONTAINER_NARROW, CONTAINER_PROSE } from '@/lib/page-styles'

const TAB_KEYS = Object.keys(FEATURE_GROUPS) as FeatureGroupKey[]
const DEFAULT_CONTENT: FeaturesContentShape = { groups: FEATURE_GROUPS, alwaysOn: ALWAYS_ON, faqs: FEATURES_FAQ }

// Deferred: a below-the-fold, client-only interactive mockup with several
// images, the same way HomeContent.tsx already defers SavingsCalculator.
// ssr:false would drop it from the server HTML entirely (the CSS toggle
// between the two is how one of them is hidden per breakpoint, so both
// need to exist server-side), so this only keeps the toggle's own JS out
// of the page's initial bundle.
const EditorShowcase = dynamic(() => import('@/components/EditorShowcase'))
const EditorShowcaseMobile = dynamic(() => import('@/components/EditorShowcaseMobile'))

export default function FeaturesContent({ content = DEFAULT_CONTENT }: { content?: FeaturesContentShape }) {
  const [tab, setTab] = useState<FeatureGroupKey>('website')
  const [openFaq, setOpenFaq] = useState(0)

  const FEATURE_GROUPS_ACTIVE = content.groups
  const ALWAYS_ON_ACTIVE = content.alwaysOn
  const g = FEATURE_GROUPS_ACTIVE[tab]
  const FEATURES_FAQ_ACTIVE = content.faqs

  return (
    <div style={PAGE_ROOT}>
      <AmbientOrbs />
      <div className="page-content">
        <SiteChrome active="pricing">

        {/* Hero */}
        <section style={{ maxWidth: 1160, margin: '0 auto', padding: '56px 24px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, textAlign: 'center' }}>
          <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Features</span>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(30px, 5.2vw, 52px)', lineHeight: 1.07, letterSpacing: '-1.9px', color: 'var(--ink-1)' }}>
            {seoH1(content) ?? (
              <>Everything your website needs, <span className="marker">already included</span></>
            )}
          </h1>
          <p style={{ margin: 0, maxWidth: '36em', fontSize: 'clamp(14.5px, 1.7vw, 17.5px)', lineHeight: 1.62, color: 'var(--ink-4)' }}>
            No app store, no plugins to maintain, no surprise add-on bills. Every feature below is part of the platform — we just switch on the ones your business actually uses.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', paddingTop: 4 }}>
            <Link href={routes.pricing} className="btn-primary">See plans &amp; pricing</Link>
            <Link href={routes.websiteExamples} className="btn-secondary">See it in action</Link>
          </div>
        </section>

        {/* Tabs */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '44px 24px 0' }}>
          <div className="glass-nav-pill" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', padding: 7, borderRadius: 999, width: 'fit-content', margin: '0 auto', boxShadow: '0 12px 30px rgba(var(--scrim-rgb), 0.07), inset 0 1px 0 rgba(var(--ink-inverse-rgb), 0.95)' }}>
            {TAB_KEYS.map((k) => {
              const on = tab === k
              return (
                <button key={k} type="button" onClick={() => setTab(k)} style={{ all: 'unset', cursor: 'pointer', padding: '11px 22px', borderRadius: 999, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 13.5, whiteSpace: 'nowrap', color: on ? 'var(--ink-inverse)' : 'var(--ink-5)', background: on ? 'var(--navy)' : 'transparent', transition: 'background 180ms ease' }}>
                  {FEATURE_GROUPS_ACTIVE[k].label}
                </button>
              )
            })}
          </div>
        </section>

        {/* Feature cards */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '44px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center', marginBottom: 34 }}>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.8vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>{g.title}</h2>
            <p style={{ margin: 0, maxWidth: '34em', fontSize: 15.5, lineHeight: 1.6, color: 'var(--ink-4)' }}>{g.body}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 20 }}>
            {g.features.map((f) => (
              <div key={f.title} className="glass-card" style={{ padding: '26px 26px 28px', borderRadius: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                  <span style={{ width: 42, height: 42, flex: '0 0 auto', borderRadius: 13, background: 'var(--navy)', display: 'grid', placeItems: 'center' }}>
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="var(--butter)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={f.icon} /></svg>
                  </span>
                  {f.tag && <span style={{ marginLeft: 'auto', fontSize: 10.5, fontWeight: 700, letterSpacing: '0.7px', textTransform: 'uppercase', padding: '5px 10px', borderRadius: 999, color: f.tagInk, background: f.tagBg, whiteSpace: 'nowrap' }}>{f.tag}</span>}
                </div>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 18.5, letterSpacing: '-0.35px', color: 'var(--ink-1)' }}>{f.title}</h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--ink-5)' }}>{f.body}</p>
                <span style={{ marginTop: 'auto', paddingTop: 10, fontSize: 12.5, fontWeight: 600, color: 'var(--olive)' }}>{f.plan}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Editor showcase */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div className="glass-dark-panel" style={{ padding: 'clamp(26px, 3.6vw, 44px)', borderRadius: 30, display: 'flex', flexDirection: 'column', gap: 26 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginRight: 'auto', minWidth: 0 }}>
                <span style={{ fontSize: 12, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--moss-light)', fontWeight: 600 }}>The editor</span>
                <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-inverse)' }}>Change a photo. Take a booking. Start selling.</h2>
                <p style={{ margin: 0, maxWidth: '34em', fontSize: 15, lineHeight: 1.65, color: 'rgba(var(--ink-on-dark-rgb), 0.68)' }}>Switch between a product business and a service business and watch the buttons, panels and layout change with it. That&apos;s the same editor your site ships with.</p>
              </div>
              <Link className="btn-trace" href={routes.pricing} style={{ padding: '14px 24px', borderRadius: 999, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 14, color: 'var(--ink-on-butter)', background: 'var(--butter)' }}>Get the editor</Link>
            </div>
            <div className="showcase-desktop-only"><EditorShowcase /></div>
            <div className="showcase-mobile-only"><EditorShowcaseMobile /></div>
          </div>
        </section>

        {/* Always on */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', marginBottom: 34 }}>
            <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Included on every plan</span>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.8vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>The things other builders charge extra for</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 14 }}>
            {ALWAYS_ON_ACTIVE.map((label) => (
              <div key={label} className="glass-chip" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '18px 20px', borderRadius: 16 }}>
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="var(--olive)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto' }}><path d="m5 12.5 4.5 4.5L19 7" /></svg>
                <span style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.4, color: 'var(--ink-1)' }}>{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Feature & integration icon galleries */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', marginBottom: 34 }}>
            <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Integrations</span>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.8vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>Connects to the tools you already use</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))', gap: 16 }}>
            {INTEGRATION_ICONS.map((icon) => (
              <div key={icon.src} className="glass-card" style={{ padding: '18px 14px', borderRadius: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center' }}>
                <div style={{ position: 'relative', width: 44, height: 44 }}>
                  <Image src={icon.src} alt={icon.label} fill sizes="44px" style={{ objectFit: 'contain' }} />
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-1)' }}>{icon.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', marginBottom: 34 }}>
            <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Social media</span>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.8vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>Embed your social feeds, live</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18 }}>
            {SOCIAL_FEED_ICONS.map((icon) => (
              <div key={icon.src} className="glass-card" style={{ borderRadius: 18, overflow: 'hidden' }}>
                <div style={{ position: 'relative', width: '100%', aspectRatio: `${icon.width} / ${icon.height}` }}>
                  <Image src={icon.src} alt={icon.label} fill sizes="(max-width: 600px) 100vw, 320px" style={{ objectFit: 'cover' }} />
                </div>
                <p style={{ margin: 0, padding: '10px 14px', fontSize: 13, fontWeight: 600, color: 'var(--ink-1)' }}>{icon.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', marginBottom: 34 }}>
            <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>More ways to engage customers</span>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.8vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>Every widget, built in</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18 }}>
            {ENGAGEMENT_ICONS.map((icon) => (
              <div key={icon.src} className="glass-card" style={{ borderRadius: 18, overflow: 'hidden' }}>
                <div style={{ position: 'relative', width: '100%', aspectRatio: `${icon.width} / ${icon.height}` }}>
                  <Image src={icon.src} alt={icon.label} fill sizes="(max-width: 600px) 100vw, 320px" style={{ objectFit: 'cover' }} />
                </div>
                <p style={{ margin: 0, padding: '10px 14px', fontSize: 13, fontWeight: 600, color: 'var(--ink-1)' }}>{icon.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 34, alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 }}>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.1px', color: 'var(--ink-1)' }}>Feature <span style={{ background: 'var(--butter)', padding: '0 8px', borderRadius: 3, color: 'var(--ink-on-butter)' }}>questions</span></h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'var(--ink-4)' }}>Need something not listed here? Ask us — if it&apos;s reasonable, we usually build it.</p>
              <Link href={routes.help} className="btn-secondary" style={{ alignSelf: 'flex-start', marginTop: 6 }}>Talk to us</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
              <FaqList items={FEATURES_FAQ_ACTIVE.map(([q, a]) => ({ q, a }))} openIdx={openFaq} onToggle={setOpenFaq} />
            </div>
          </div>
        </section>

        <div style={{ height: 70 }} />
        {/* The questions were on the page and nowhere in the structured data. */}
        <FaqSchema faqs={fromPairs(FEATURES_FAQ_ACTIVE)} />
        </SiteChrome>
      </div>
    </div>
  )
}
