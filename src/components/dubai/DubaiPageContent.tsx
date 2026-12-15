'use client'

// /website-design-dubai -- Dev Package 2, item #17. Adapted from the
// Pakistan city-page template (LocationContent.tsx/location-data.ts is
// hardcoded to Pakistan -- Service schema's containedInPlace, PKR/JazzCash
// strings baked into the data), not copy-pasted from it: this is a
// standalone one-off page for the one Gulf market, built from the same
// shared building blocks (SiteChrome, FaqSchema/FaqList, useCurrency/
// inText for the AED toggle, a hand-written Service schema).
//
// No LocalBusiness schema -- MatjarX has no Dubai office (Confirmed
// Facts). Prices are written as Rs. amounts and passed through inText(),
// same as every other page -- never a hardcoded AED figure -- so they
// track /pricing exactly and the visitor's own currency toggle (which
// already defaults UAE visitors to AED via browser-timezone detection)
// applies here too.

import Link from 'next/link'
import SiteChrome from '@/components/SiteChrome'
import AmbientOrbs from '@/components/AmbientOrbs'
import { routes } from '@/lib/routes'
import { breadcrumbJsonLd, ORGANIZATION_ID } from '@/lib/schema'
import { escapeScriptHtml } from '@/lib/safe-script'
import { FaqList } from '@/components/FaqList'
import FaqSchema, { fromPairs } from '@/components/FaqSchema'
import { useCurrency, CURRENCY_STORAGE_KEY } from '@/components/CurrencyProvider'
import { BUSINESS_PHONE_DISPLAY, TEL_HREF, WHATSAPP_HREF } from '@/lib/contact-details'
import { CLAIM } from '@/lib/claim'
import { PAGE_ROOT, CONTAINER_WIDE, CONTAINER_MED, CONTAINER_NARROW, CONTAINER_PROSE } from '@/lib/page-styles'
import { useState, useEffect } from 'react'

const PAGE_URL = 'https://matjarx.com/website-design-dubai'

const STATS = [
  { value: '7 business days', label: 'to a live website' },
  { value: 'AED pricing', label: 'quoted for UAE clients' },
  { value: '1 team', label: 'site, SEO and marketing' },
  { value: '4.1', label: 'on Trustpilot' },
]

const PLANS = [
  { name: 'Launch', price: 'Rs. 4,500', setup: 'Rs. 22,500', pages: 'Up to 10', liveIn: '7 business days' },
  { name: 'Boost', price: 'Rs. 15,600', setup: 'Rs. 22,500', pages: 'Up to 30', liveIn: '7 business days' },
  { name: 'Growth', price: 'Rs. 27,000', setup: 'Rs. 22,500', pages: '50–100', liveIn: '7 business days' },
  { name: 'Platinum', price: 'Rs. 55,000', setup: 'Rs. 140,000', pages: 'Unlimited', liveIn: 'Up to 10 business days' },
]

const FAQS: [string, string][] = [
  ['How much does a website cost in Dubai?', 'Plans start at Rs. 4,500/month plus a Rs. 22,500 setup fee (Platinum: Rs. 140,000 setup). Higher plans add more pages, deeper SEO and, on Platinum, social media and ads management. See website packages for the full breakdown.'],
  ['How long does it take?', '7 business days once your details and content are ready (Platinum: up to 10 business days). Custom functionality is scoped and timed separately.'],
  ['Do I need a separate SEO company?', 'Not necessarily. SEO is built in from Boost up, and Growth and Platinum add a dedicated growth team, all from the same team that builds your site.'],
  ['Does MatjarX have an office in Dubai?', 'Not yet — our concierge team works UAE and Gulf business hours and replies within 30 minutes, by WhatsApp, phone or video call.'],
  ['Do you build on Shopify or WordPress?', "Yes. We build on WordPress, Shopify or our own MatjarX platform (early access). On Shopify, you pay Shopify's plan, apps and fees separately."],
  ['Can you migrate my existing website?', "Yes. Migration is included in your setup fee. We rebuild your site on a test link within 7 business days — every page, with content refreshed around your target keywords, plus your images, blog posts, products, and customer and order data. We set up redirects from your old URLs so you don't lose your existing search rankings, and switch over on your quietest traffic day, with 24–48 hours of downtime. You can keep your current email provider throughout."],
]

const CHECK_ITEMS = [
  'Can they show real, live websites, not just mockups?',
  'Do you retain ownership of your domain and files?',
  'Is SEO genuinely understood, or a bolt-on?',
  'What happens after launch — is support included or billed separately?',
]

export default function DubaiPageContent() {
  const { inText, setPageDefaultCurrency } = useCurrency()
  const [openFaq, setOpenFaq] = useState(0)

  // Dev Package 2 #17: prices show in AED by default on this page. Only
  // when the visitor hasn't already made an explicit currency choice
  // (via the footer, or a prior visit here) -- never overrides a choice
  // they made themselves, and they can still switch back to PKR.
  //
  // Part I fix (15 Dec): this used to call the persisted setCurrency(),
  // which wrote "AED" to localStorage as if the visitor had chosen it --
  // so every other page (server-rendered in PKR) then hydrated into AED
  // too. setPageDefaultCurrency() is page-scoped and never touches
  // localStorage, and its cleanup here reverts the default the moment the
  // visitor navigates away, so only an explicit choice (the footer) ever
  // persists or follows them to another page.
  useEffect(() => {
    let stored: string | null = null
    try {
      stored = window.localStorage.getItem(CURRENCY_STORAGE_KEY)
    } catch {
      // Private mode or blocked storage -- leave the detected default alone.
    }
    if (stored) return
    setPageDefaultCurrency('AED')
    return () => setPageDefaultCurrency(null)
  }, [setPageDefaultCurrency])

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Website Design Dubai',
    serviceType: 'Website design and development',
    url: PAGE_URL,
    provider: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: 'MatjarX',
      url: 'https://matjarx.com/',
    },
    areaServed: {
      '@type': 'City',
      name: 'Dubai',
      containedInPlace: { '@type': 'Country', name: 'United Arab Emirates' },
    },
  }

  return (
    <div style={PAGE_ROOT}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(breadcrumbJsonLd([
        ['Home', routes.home],
        ['Website design Dubai', routes.websiteDesignDubai],
      ]))) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(serviceJsonLd)) }} />
      <FaqSchema faqs={fromPairs(FAQS)} />
      <AmbientOrbs />
      <div className="page-content">
        <SiteChrome active="services">

        {/* Breadcrumb */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '44px 24px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap', fontSize: 12.5, color: 'var(--ink-muted)' }}>
            <Link href={routes.home}>Home</Link>
            <span>/</span>
            <span style={{ fontWeight: 600, color: 'var(--ink-1)' }}>Website design Dubai</span>
          </div>
        </section>

        {/* Hero */}
        <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '28px 24px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, textAlign: 'center' }}>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(28px, 4.8vw, 48px)', lineHeight: 1.08, letterSpacing: '-1.7px', color: 'var(--ink-1)' }}>
            Website design company in Dubai, live in <span className="marker">7 business days</span>
          </h1>
          <p style={{ margin: 0, maxWidth: '36em', fontSize: 'clamp(14.5px, 1.7vw, 17.5px)', lineHeight: 1.62, color: 'var(--ink-4)' }}>
            Design, development, hosting, SEO and marketing — one team, one monthly plan, instead of three separate vendors who&rsquo;ve never spoken to each other.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', paddingTop: 4 }}>
            <Link href={routes.pricing} className="btn-primary">See pricing plans</Link>
            <a href={WHATSAPP_HREF} className="btn-secondary">Talk to us on WhatsApp</a>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', paddingTop: 18 }}>
            {STATS.map((s) => (
              <div key={s.label} className="glass-chip" style={{ minWidth: 140, display: 'flex', flexDirection: 'column', gap: 4, padding: '16px 22px', borderRadius: 18 }}>
                <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 22, letterSpacing: '-0.6px', color: 'var(--ink-1)' }}>{s.value}</span>
                <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{s.label}</span>
              </div>
            ))}
          </div>
          <p style={{ margin: 0, maxWidth: '40em', fontSize: 14, lineHeight: 1.55, color: 'var(--ink-muted)' }}>
            Our concierge team replies within 30 minutes, Monday to Friday, and works Gulf time zones. We don&rsquo;t have a Dubai office: everything runs by video call, WhatsApp and phone (<a href={TEL_HREF}>{BUSINESS_PHONE_DISPLAY}</a>).
          </p>
        </section>

        {/* Website design & development */}
        <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '76px 24px 0' }}>
          <h2 style={{ margin: '0 0 12px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 32px)', lineHeight: 1.16, letterSpacing: '-1px', color: 'var(--ink-1)' }}>Website design &amp; development in Dubai</h2>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-3)' }}>A complete business website — design, development, hosting, editor training — delivered in 7 business days once your details are provided. Built around how Dubai customers actually search and buy, not a generic template.</p>
        </section>

        {/* SEO company */}
        <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '46px 24px 0' }}>
          <h2 style={{ margin: '0 0 12px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(22px, 3.2vw, 28px)', lineHeight: 1.18, letterSpacing: '-0.8px', color: 'var(--ink-1)' }}>SEO company in Dubai</h2>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-3)' }}>SEO is built in from Boost up, with local SEO and Google Business Profile work. Growth and Platinum add a dedicated growth team and more content each month. As a <strong>website development company in Dubai</strong> that also handles SEO, we structure your pages around how your customers actually search, in your specific industry and area of the UAE.</p>
        </section>

        {/* Digital marketing agency */}
        <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '46px 24px 0' }}>
          <h2 style={{ margin: '0 0 12px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(22px, 3.2vw, 28px)', lineHeight: 1.18, letterSpacing: '-0.8px', color: 'var(--ink-1)' }}>Digital marketing agency in Dubai</h2>
          <p style={{ margin: '0 0 12px', fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-3)' }}>On Platinum, the same team runs 20 social posts a month and an ad campaign (ad spend under {inText('Rs. 50,000')}, paid by you to the platform). Growth includes advice on email, social, ads, SEO and reputation. Your web developer and your marketing partner are the same team.</p>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-3)' }}>Need custom functionality — a booking system, a customer portal, deep integrations? We scope that separately, same as any proper software house would.</p>
        </section>

        {/* Ecommerce */}
        <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '46px 24px 0' }}>
          <h2 style={{ margin: '0 0 12px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(22px, 3.2vw, 28px)', lineHeight: 1.18, letterSpacing: '-0.8px', color: 'var(--ink-1)' }}>Ecommerce website development in Dubai</h2>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-3)' }}>Selling online in the UAE needs local payment context, not a theme bolted onto a template. Every plan can sell online, with multi-currency prices. Payment and shipping options for UAE customers depend on your business set-up, so we confirm them with you before we build.</p>
        </section>

        {/* Pricing */}
        <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center', marginBottom: 34 }}>
            <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Pricing</span>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(25px, 4vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.1px', color: 'var(--ink-1)' }}>What does this cost in Dubai?</h2>
          </div>
          <div className="glass-card" style={{ borderRadius: 22, overflow: 'hidden' }}>
            <div className="table-scroll">
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.1fr) repeat(4, minmax(100px, 0.9fr))', minWidth: 680 }}>
                <span style={{ padding: '16px 20px', background: 'rgba(var(--cream-deep-rgb), 0.7)' }} />
                {PLANS.map((p) => (
                  <span key={p.name} style={{ padding: '16px 12px', textAlign: 'center', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 13.5, color: 'var(--navy-deepest)', background: 'rgba(var(--cream-deep-rgb), 0.7)' }}>{p.name}</span>
                ))}
                <span style={{ padding: '14px 20px', fontSize: 13.5, color: 'var(--ink-3)', borderTop: '1px solid rgba(var(--ink-1-rgb), 0.07)' }}>Monthly fee</span>
                {PLANS.map((p) => <span key={p.name} style={{ padding: '14px 10px', textAlign: 'center', fontSize: 13, fontWeight: 700, color: 'var(--ink-1)', borderTop: '1px solid rgba(var(--ink-1-rgb), 0.07)' }}>{inText(p.price)}</span>)}
                <span style={{ padding: '14px 20px', fontSize: 13.5, color: 'var(--ink-3)', borderTop: '1px solid rgba(var(--ink-1-rgb), 0.07)' }}>One-time setup</span>
                {PLANS.map((p) => <span key={p.name} style={{ padding: '14px 10px', textAlign: 'center', fontSize: 13, color: 'var(--ink-3-alt)', borderTop: '1px solid rgba(var(--ink-1-rgb), 0.07)' }}>{inText(p.setup)}</span>)}
                <span style={{ padding: '14px 20px', fontSize: 13.5, color: 'var(--ink-3)', borderTop: '1px solid rgba(var(--ink-1-rgb), 0.07)' }}>Pages</span>
                {PLANS.map((p) => <span key={p.name} style={{ padding: '14px 10px', textAlign: 'center', fontSize: 13, color: 'var(--ink-3-alt)', borderTop: '1px solid rgba(var(--ink-1-rgb), 0.07)' }}>{p.pages}</span>)}
                <span style={{ padding: '14px 20px', fontSize: 13.5, color: 'var(--ink-3)', borderTop: '1px solid rgba(var(--ink-1-rgb), 0.07)' }}>Live in</span>
                {PLANS.map((p) => <span key={p.name} style={{ padding: '14px 10px', textAlign: 'center', fontSize: 13, color: 'var(--ink-3-alt)', borderTop: '1px solid rgba(var(--ink-1-rgb), 0.07)' }}>{p.liveIn}</span>)}
              </div>
            </div>
          </div>
          <p style={{ margin: '20px auto 0', maxWidth: 560, textAlign: 'center', fontSize: 13, lineHeight: 1.6, color: 'var(--ink-muted)' }}>Not sure which plan fits? <a href={WHATSAPP_HREF}>Talk to us on WhatsApp →</a></p>
          <p style={{ margin: '10px auto 0', maxWidth: 620, textAlign: 'center', fontSize: 12.5, lineHeight: 1.6, color: 'var(--ink-muted)' }}>(Prices approximate, billed in PKR at the equivalent rate — see <Link href={routes.pricing}>website packages</Link> for the full PKR pricing and everything each plan includes.)</p>
        </section>

        {/* Why one team */}
        <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '76px 24px 0' }}>
          <h2 style={{ margin: '0 0 16px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 32px)', lineHeight: 1.16, letterSpacing: '-1px', color: 'var(--ink-1)' }}>Why work with one team instead of three separate vendors</h2>
          <p style={{ margin: '0 0 12px', fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-3)' }}><strong>Three disconnected relationships:</strong> a developer builds the site, a separate SEO contractor optimizes it without full context, and a separate marketing agency runs ads pointing at a site neither of the other two understands deeply. Each handoff is a place for things to fall through.</p>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-3)' }}><strong>What one connected team changes:</strong> when the same team builds your website, manages its SEO, and runs its marketing, there&rsquo;s no translation gap — the person optimizing your SEO already understands exactly how the site is built, and the person running your ads already knows what the site actually says.</p>
        </section>

        {/* Real results */}
        <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '46px 24px 0' }}>
          <h2 style={{ margin: '0 0 12px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(22px, 3.2vw, 28px)', lineHeight: 1.18, letterSpacing: '-0.8px', color: 'var(--ink-1)' }}>Real results for UAE businesses</h2>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-3)' }}>Wrapology.ae, a UAE vinyl-wrap and furniture lamination business on our Platinum plan, got 25 enquiries from Google search and 200+ chats from the Meta ads we run for them in its first three months. Matbakh Vibes started getting orders within its first three months. Both are UAE-based MatjarX clients we actively manage.</p>
        </section>

        {/* Why MatjarX */}
        <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '46px 24px 0' }}>
          <h2 style={{ margin: '0 0 12px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(22px, 3.2vw, 28px)', lineHeight: 1.18, letterSpacing: '-0.8px', color: 'var(--ink-1)' }}>Why MatjarX over other options</h2>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-3)' }}>Many Dubai web design agencies charge a one-time project fee, then bill hosting and changes separately. Our setup fee is {inText('Rs. 22,500')} for Launch, Boost and Growth ({inText('Rs. 140,000')} for Platinum), with hosting, changes and support included in the monthly fee rather than billed separately — one bill, one team.</p>
        </section>

        {/* What to check */}
        <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '46px 24px 0 46px' }}>
          <h2 style={{ margin: '0 0 14px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(22px, 3.2vw, 28px)', lineHeight: 1.18, letterSpacing: '-0.8px', color: 'var(--ink-1)' }}>What to check before hiring any Dubai agency</h2>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {CHECK_ITEMS.map((it) => (
              <li key={it} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14.5, lineHeight: 1.6, color: 'var(--ink-3)' }}>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="var(--olive)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto', marginTop: 4 }}><path d="m5 12.5 4.5 4.5L19 7" /></svg>
                {it}
              </li>
            ))}
          </ul>
          <p style={{ margin: '28px 0 0', fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink-muted)' }}>{CLAIM}</p>
        </section>

        {/* FAQ */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '76px 24px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 34, alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 }}>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.1px', color: 'var(--ink-1)' }}>Dubai <span style={{ background: 'var(--butter)', padding: '0 8px', borderRadius: 3, color: 'var(--ink-on-butter)' }}>questions</span></h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'var(--ink-4)' }}>Still deciding? Message us on WhatsApp and we&rsquo;ll walk you through it.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
              <FaqList items={FAQS.map(([q, a]) => ({ q, a: inText(a) }))} openIdx={openFaq} onToggle={setOpenFaq} />
            </div>
          </div>
        </section>

        {/* Internal links */}
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '56px 24px 0' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link href={routes.pricing} className="plan-other-card glass-chip" style={{ padding: '11px 18px', borderRadius: 999, fontSize: 13.5, fontWeight: 600, color: 'var(--ink-4-alt)' }}>Website packages</Link>
            <Link href={routes.websiteExamples} className="plan-other-card glass-chip" style={{ padding: '11px 18px', borderRadius: 999, fontSize: 13.5, fontWeight: 600, color: 'var(--ink-4-alt)' }}>Website examples</Link>
            <Link href={routes.blogPost('local-seo-dubai')} className="plan-other-card glass-chip" style={{ padding: '11px 18px', borderRadius: 999, fontSize: 13.5, fontWeight: 600, color: 'var(--ink-4-alt)' }}>Local SEO in Dubai</Link>
          </div>
        </section>

        <div style={{ height: 70 }} />
        </SiteChrome>
      </div>
    </div>
  )
}
