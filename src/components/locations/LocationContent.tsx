'use client'

// Location page template — real per-city content (files/matjarx_website_
// design_*.md) driving one shared template across all 63 cities. The 3
// major cities (Karachi/Lahore/Islamabad) additionally carry the original
// design handoff's handcrafted stats/areas-served/testimonial, rendered
// only when present so the other 60 cities degrade gracefully.

import { useState } from 'react'
import Link from 'next/link'
import SiteChrome from '@/components/SiteChrome'
import AmbientOrbs from '@/components/AmbientOrbs'
import TestimonialColumn from '@/components/TestimonialColumn'
import PillarCta from '@/components/PillarCta'
import { PILLAR_CTA } from '@/lib/pillars'
import type { BlogCard } from '@/lib/marketing-content'
import { routes } from '@/lib/routes'
import { breadcrumbJsonLd } from '@/lib/schema'
import { escapeScriptHtml } from '@/lib/safe-script'
import { CITY_DATA, otherCitiesFor, type CityKey } from '@/lib/location-data'
import { CITY_DETAIL, type CityProcessStep, type CityPlanTier, type CityCompareGroup } from '@/lib/location-detail-data'
import { FaqList, bullet } from '@/components/FaqList'
import FaqSchema, { fromPairs } from '@/components/FaqSchema'
import { useCurrency } from '@/components/CurrencyProvider'
import { BUSINESS_PHONE_DISPLAY, TEL_HREF } from '@/lib/contact-details'
import { seoH1 } from '@/lib/seo-h1'
import { ORGANIZATION_ID } from '@/lib/schema'
import BodyLinks from '@/components/BodyLinks'
import { PAGE_ROOT, CONTAINER_WIDE, CONTAINER_MED, CONTAINER_NARROW, CONTAINER_PROSE } from '@/lib/page-styles'

export type LocationContentShape = (typeof CITY_DATA)[CityKey] & {
  detail: { process: CityProcessStep[]; plans: CityPlanTier[]; whyOver: CityCompareGroup[] }
}

export default function LocationContent({ locationKey, content, related = [] }: { locationKey: CityKey; content?: LocationContentShape; related?: BlogCard[] }) {
  // Every city page quotes the plans, so they follow the footer's currency
  // like every other price. The list items go through the shared bullet,
  // which converts on its own.
  const { inText } = useCurrency()
  const [openFaq, setOpenFaq] = useState(0)
  const d = content ?? { ...CITY_DATA[locationKey], detail: CITY_DETAIL[locationKey] }
  const detail = d.detail
  const others = otherCitiesFor(locationKey)
  const pageUrl = `https://matjarx.com${routes.location(locationKey)}`

  // What this page is actually offering, and where.
  //
  // These 63 pages rank for "website design <city>" and had no signal tying
  // the service to the city -- only FAQPage, BreadcrumbList and the sitewide
  // Organization, none of which say "we do this, there".
  //
  // Service with areaServed, NOT LocalBusiness. A LocalBusiness asserts
  // premises you can visit, and MatjarX has offices in four cities, not 63.
  // Emitting one per city, each with an address that does not exist, across
  // 63 near-identical pages is the doorway-page pattern Google acts on --
  // and doing it on the site that sells SEO is not a risk worth taking.
  // Service + areaServed says the true thing instead: we serve this city.
  //
  // provider points at the Organization @id from the root layout, so this
  // reads as the same business rather than 63 unrelated providers.
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Website Design ${d.name}`,
    serviceType: 'Website design and development',
    url: pageUrl,
    provider: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: 'MatjarX',
      url: 'https://matjarx.com/',
    },
    areaServed: {
      '@type': 'City',
      name: d.name,
      containedInPlace: { '@type': 'Country', name: 'Pakistan' },
    },
  }

  return (
    <div style={PAGE_ROOT}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(breadcrumbJsonLd([
        ['Home', routes.home],
        ['Locations', routes.locations],
        [d.name, routes.location(locationKey)],
      ]))) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(serviceJsonLd)) }} />
      <FaqSchema faqs={fromPairs(d.faqs)} />
      <AmbientOrbs />
      <div className="page-content">
        <SiteChrome active="services">

        {/* Breadcrumb */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '44px 24px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap', fontSize: 12.5, color: 'var(--ink-muted)' }}>
            <Link href={routes.home}>Home</Link>
            <span>/</span>
            <Link href={routes.locations}>Locations</Link>
            <span>/</span>
            <span style={{ fontWeight: 600, color: 'var(--ink-1)' }}>{d.name}</span>
          </div>
        </section>

        {/* Hero */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '28px 24px 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: 'clamp(30px, 4vw, 52px)', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, minWidth: 0 }}>
            {d.built && (
              <span className="glass-chip" style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 9, padding: '8px 16px 8px 12px', borderRadius: 999, fontSize: 12.5, fontWeight: 600, color: 'var(--ink-4-alt)' }}>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="var(--olive)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto' }}><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /></svg>
                {d.built}
              </span>
            )}

            <h1 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(28px, 4.6vw, 48px)', lineHeight: 1.1, letterSpacing: '-1.7px', color: 'var(--ink-1)' }}>
              {seoH1(content) ?? (
                <>Website design in <span className="marker">{d.name}</span> — launched in 7 days</>
              )}
            </h1>

            <p style={{ margin: 0, maxWidth: '34em', fontSize: 'clamp(14.5px, 1.7vw, 17.5px)', lineHeight: 1.6, color: 'var(--ink-4)' }}>{d.intro[0]}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 4 }}>
              <Link href={routes.pricing} className="btn-primary">Start my website</Link>
              <a href={TEL_HREF} className="btn-secondary">Call {BUSINESS_PHONE_DISPLAY}</a>
            </div>
          </div>

          <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="glass-dark-panel" style={{ padding: '26px 28px 28px', borderRadius: 26, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 19, letterSpacing: '-0.5px', color: 'var(--ink-inverse)' }}>{d.name} at a glance</span>
              {d.stats ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                  {d.stats.map((s) => (
                    <div key={s.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 26, letterSpacing: '-0.8px', color: 'var(--butter)' }}>{s.value}</span>
                      <span style={{ fontSize: 12.5, lineHeight: 1.45, color: 'rgba(var(--ink-on-dark-rgb), 0.62)' }}>{s.label}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'rgba(var(--ink-on-dark-rgb), 0.8)' }}>{d.intro[1] ?? d.intro[0]}</p>
              )}
              <div style={{ height: 150, borderRadius: 16, background: d.tint ?? 'linear-gradient(150deg, var(--navy), var(--olive))', border: '1px solid rgba(var(--ink-inverse-rgb), 0.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '0 20px', textAlign: 'center' }}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="var(--moss-light)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /></svg>
                <span style={{ fontSize: 12.5, color: 'rgba(var(--ink-on-dark-rgb), 0.78)' }}>{d.areasLine ?? `Serving ${d.name} and the surrounding area`}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Business districts — only for cities with a written-up local geography (tier-2 pilot) */}
        {d.districts && (
          <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
            <h2 style={{ margin: '0 0 22px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.1px', color: 'var(--ink-1)' }}>{d.districts.heading}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: CONTAINER_PROSE }}>
              {d.districts.paragraphs.map((p, i) => (
                <p key={i} style={{ margin: 0, fontSize: 16, lineHeight: 1.75, color: 'var(--ink-4)' }}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {/* Why this city chooses us */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', marginBottom: 38 }}>
            <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Local, not generic</span>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(25px, 4vw, 38px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>Why {d.name} businesses choose MatjarX</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 20 }}>
            {d.why.map((f) => (
              <div key={f.title} className="glass-card" style={{ padding: '26px 26px 28px', borderRadius: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span style={{ width: 42, height: 42, borderRadius: 13, background: 'var(--navy)', display: 'grid', placeItems: 'center' }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="var(--butter)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7" /></svg>
                </span>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 18, letterSpacing: '-0.35px', color: 'var(--ink-1)' }}>{f.title}</h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--ink-5)' }}>{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Industries served */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div className="glass-cream" style={{ padding: 'clamp(26px, 3.4vw, 40px)', borderRadius: 26, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>What we build</span>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(22px, 3.2vw, 30px)', lineHeight: 1.16, letterSpacing: '-1px', color: 'var(--ink-1)' }}>Websites for {d.name}&rsquo;s industries</h2>
            </div>
            {d.industries.some((i) => i.body) ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 16 }}>
                {d.industries.map((i) => (
                  <div key={i.title} style={{ padding: '18px 20px', borderRadius: 16, background: 'rgba(var(--surface-rgb), 0.72)', border: '1px solid rgba(var(--ink-inverse-rgb), 0.9)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 14.5, color: 'var(--ink-1)' }}>{i.title}</span>
                    {i.body && <span style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--ink-5)' }}>{i.body}</span>}
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                {d.industries.map((i) => (
                  <span key={i.title} style={{ padding: '10px 16px', borderRadius: 999, fontSize: 13, fontWeight: 600, color: 'var(--ink-4-alt)', background: 'rgba(var(--surface-rgb), 0.72)', border: '1px solid rgba(var(--ink-inverse-rgb), 0.9)', whiteSpace: 'nowrap' }}>{i.title}</span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* How it works — 3-step process for this city */}
        <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', marginBottom: 38 }}>
            <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>How it works</span>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(25px, 4vw, 38px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>Our 3-step process for {d.name} businesses</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18 }}>
            {detail.process.map((s, i) => (
              <div key={s.title} className="glass-card" style={{ padding: '26px 24px 28px', borderRadius: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 32, lineHeight: 1, color: 'var(--moss-light)' }}>{i + 1}</span>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 17, color: 'var(--ink-1)' }}>{s.title}</h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--ink-5)' }}>{inText(s.body)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Plans for this city's businesses */}
        <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', marginBottom: 38 }}>
            <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Pricing</span>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(25px, 4vw, 38px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>Plans for {d.name} businesses</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 16 }}>
            {detail.plans.map((p) => (
              <div key={p.name} className="glass-card" style={{ padding: '22px 24px 24px', borderRadius: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 16, color: 'var(--ink-1)' }}>{p.name}</span>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 20, color: 'var(--ink-1)' }}>{inText(p.price)}</span>
                {p.items.length > 0 && <ul style={{ margin: '4px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>{p.items.map((it, i) => bullet(it, i))}</ul>}
                {p.setup && <span style={{ marginTop: 'auto', paddingTop: 8, fontSize: 12.5, color: 'var(--ink-5)' }}>Setup: {inText(p.setup)}</span>}
              </div>
            ))}
          </div>
          <p style={{ margin: '22px 0 0', textAlign: 'center' }}><Link href={routes.pricing} style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--olive)' }}>View full pricing →</Link></p>
        </section>

        {/* Why MatjarX over other options, for this city */}
        <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', marginBottom: 38 }}>
            <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>The comparison</span>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(25px, 4vw, 38px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>Why MatjarX over other options</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
            {detail.whyOver.map((g) => (
              <div key={g.label} className="glass-card" style={{ padding: '20px 24px 24px', borderRadius: 20 }}>
                <h3 style={{ margin: '0 0 10px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 15, color: 'var(--ink-1)' }}>{g.label}</h3>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>{g.items.map((it, i) => bullet(it, i))}</ul>
              </div>
            ))}
          </div>
        </section>

        {/* Areas we serve — only for cities with real area data */}
        {d.areas && (
          <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
            <div className="glass-cream" style={{ padding: 'clamp(26px, 3.4vw, 40px)', borderRadius: 26, display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Areas we serve</span>
                <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(22px, 3.2vw, 30px)', lineHeight: 1.16, letterSpacing: '-1px', color: 'var(--ink-1)' }}>Businesses across {d.name} and around it</h2>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                {d.areas.map((a) => (
                  <span key={a} style={{ padding: '10px 16px', borderRadius: 999, fontSize: 13, fontWeight: 600, color: 'var(--ink-4-alt)', background: 'rgba(var(--surface-rgb), 0.72)', border: '1px solid rgba(var(--ink-inverse-rgb), 0.9)', whiteSpace: 'nowrap' }}>{a}</span>
                ))}
              </div>
              {d.areasNote && <p style={{ margin: 0, fontSize: 14, lineHeight: 1.62, color: 'var(--ink-5)' }}>{inText(d.areasNote)}</p>}
            </div>
          </section>
        )}

        {/* Quote panel — only for cities with a real testimonial */}
        {d.quote && (
          <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
            <div style={{ padding: 'clamp(26px, 3.6vw, 42px)', borderRadius: 26, background: 'linear-gradient(160deg, rgba(var(--scrim-rgb), 0.97), rgba(0,28,51,0.97))', border: '1px solid rgba(var(--ink-inverse-rgb), 0.14)', backdropFilter: 'blur(24px)', boxShadow: '0 30px 66px rgba(var(--scrim-rgb), 0.32), inset 0 1px 0 rgba(var(--ink-inverse-rgb), 0.18)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 'clamp(26px, 4vw, 40px)', alignItems: 'center' }}>
              <TestimonialColumn quote={d.quote} name={d.quoteName} company={d.quoteCompany} />
              {d.wins && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 11, minWidth: 0 }}>
                  {d.wins.map((w) => (
                    <div key={w} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '15px 17px', borderRadius: 15, background: 'rgba(var(--surface-rgb), 0.07)', border: '1px solid rgba(var(--ink-inverse-rgb), 0.14)' }}>
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="var(--moss-light)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto', marginTop: 3 }}><path d="M12 19V5M12 5l-5 5M12 5l5 5" /></svg>
                      <span style={{ fontSize: 13.5, lineHeight: 1.5, color: 'rgba(var(--ink-on-dark-strong-rgb), 0.86)' }}>{w}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        <BodyLinks path={routes.location(locationKey)} />

        {/* FAQs */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 34, alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 }}>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.1px', color: 'var(--ink-1)' }}>{d.name} <span style={{ background: 'var(--butter)', padding: '0 8px', borderRadius: 3, color: 'var(--ink-on-butter)' }}>questions</span></h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'var(--ink-4)' }}>{d.officeLine ?? `Still deciding? Call ${BUSINESS_PHONE_DISPLAY} and we'll walk you through it.`}</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
              <FaqList items={d.faqs.map(([q, a]) => ({ q, a }))} openIdx={openFaq} onToggle={setOpenFaq} />
            </div>
          </div>
        </section>

        {/* Other cities: the nearest indexed cities in the same province,
            then the full list. Skipped where there are none (Quetta: the
            other Balochistan pages are noindexed). */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <span style={{ display: 'block', marginBottom: 20, fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>{others.length > 0 ? 'Other cities we work in' : 'Website design across Pakistan'}</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {others.map((c) => (
              <Link key={c.label} href={c.href} className="plan-other-card glass-chip" style={{ padding: '11px 18px', borderRadius: 999, fontSize: 13.5, fontWeight: 600, color: 'var(--ink-4-alt)', whiteSpace: 'nowrap' }}>
                Website design {c.label}
              </Link>
            ))}
            <Link href={routes.locations} className="plan-other-card glass-chip" style={{ padding: '11px 18px', borderRadius: 999, fontSize: 13.5, fontWeight: 600, color: 'var(--ink-1)', whiteSpace: 'nowrap' }}>
              All cities →
            </Link>
          </div>
        </section>

        {/* Three website-development guides and that pillar's CTA (spec
            group 5). This replaced a rail of industries and posts picked by
            rotating through alphabetical lists, unrelated to the city. */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {related.length > 0 && (
            <>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(19px, 2.4vw, 23px)', color: 'var(--ink-1)' }}>Guides worth reading first</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 14 }}>
                {related.map((r) => (
                  <Link key={r.slug} href={routes.blogPost(r.slug)} className="keep-reading-card" style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '18px 20px', borderRadius: 16, background: 'var(--surface)', border: '1px solid rgba(var(--ink-1-rgb), 0.09)', minWidth: 0 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--mid-blue)' }}>{r.category}</span>
                    <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 16, lineHeight: 1.3, color: 'var(--ink-1)' }}>{r.title}</span>
                  </Link>
                ))}
              </div>
            </>
          )}
          <PillarCta cta={PILLAR_CTA.P1} />
        </section>

        <div style={{ height: 70 }} />
        </SiteChrome>
      </div>
    </div>
  )
}
