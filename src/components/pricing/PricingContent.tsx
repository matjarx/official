'use client'

// Pricing page — from Marketing - Pricing.dc.html. Hero, billing-cycle
// toggle driving 4 plan cards (Growth dark "Most popular"), the shared
// savings calculator, a 5-group comparison accordion with real tick
// tables, testimonials + Trustpilot badge, and FAQs.

import { Fragment, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import SiteChrome from '@/components/SiteChrome'
import FaqSchema from '@/components/FaqSchema'
import SavingsCalculator from '@/components/SavingsCalculator'
import CardRail from '@/components/CardRail'
import { routes, appSignup } from '@/lib/routes'
import { trackEvent } from '@/lib/analytics'
import { amount } from '@/lib/money'
import { useCurrency } from '@/components/CurrencyProvider'
import { ALL_PLANS } from '@/lib/plan-data'
import { PLAN_FACTS } from '@/lib/plans'
import { parsePkr, formatCurrency } from '@/lib/currency'
import type { PricingContentShape } from '@/lib/marketing-content'
import { FaqList } from '@/components/FaqList'
import { BUSINESS_PHONE_DISPLAY, TEL_HREF } from '@/lib/contact-details'
import { seoH1 } from '@/lib/seo-h1'
import BodyLinks from '@/components/BodyLinks'
import { PAGE_ROOT, CONTAINER_WIDE, CONTAINER_MED, CONTAINER_NARROW, CONTAINER_PROSE } from '@/lib/page-styles'

export const DEFAULT_HERO_TICKS = ['Done-for-you service', 'Real people on WhatsApp, 24/7', 'No hidden costs']

type Cell = 1 | 0 | string
const YES = { mark: '✓', color: 'var(--olive)' }
const NO = { mark: '—', color: '#B4C0CA' }
function cellsFor(a: Cell, b: Cell, c: Cell, d: Cell) {
  return [a, b, c, d].map((v) => (v === 1 ? YES : v === 0 ? NO : { mark: String(v), color: 'var(--ink-1)' }))
}

export const COMPARE_GROUPS: { title: string; rows: [string, Cell, Cell, Cell, Cell][] }[] = [
  { title: 'Done-for-you website', rows: [
    ['Pages', PLAN_FACTS.launch.pages, PLAN_FACTS.boost.pages, PLAN_FACTS.growth.pages, PLAN_FACTS.platinum.pages],
    ['Multi-page website built by our team', 1, 1, 1, 1],
    ['Copywriting and image selection', 1, 1, 1, 1],
    ['Business email inboxes', `${PLAN_FACTS.launch.inboxes} inbox`, `${PLAN_FACTS.boost.inboxes} inboxes`, PLAN_FACTS.growth.inboxes, PLAN_FACTS.platinum.inboxes],
    ['Live in', '7 business days', '7 business days', '7 business days', 'Up to 10 business days'],
    ['No long-term contract', 1, 1, 1, 1],
  ] },
  { title: 'Pro website features', rows: [
    ['Easy-to-use editor', 1, 1, 1, 1],
    ['Online store and checkout', 'Basic', 'Basic', 'Advanced', 'Full webstore'],
    ['Bookings and reservations', 1, 1, 1, 'Multi-seat'],
    ['Subscriptions and digital products', 0, 0, 0, 1],
    ['0% transaction fees', 1, 1, 1, 1],
  ] },
  { title: 'Local SEO', rows: [
    ['Google Business Profile set up', 1, 1, 1, 1],
    ['Google Maps listing', 0, 1, 1, 1],
    ['Advanced on-page SEO', 0, 1, 1, 1],
    ['Monthly SEO audit report', 0, 0, 1, 1],
    ['Review collection and replies', 0, 1, 1, 1],
  ] },
  { title: 'Concierge service', rows: [
    ['Live chat support', 1, 1, 1, 1],
    [PLAN_FACTS.boost.edits, 0, 1, 1, 1],
    ['Phone support', 0, '1 call/mo', 1, 1],
    ['Named concierge, replies within 30 min', 0, 0, 1, 1],
  ] },
  { title: 'Growth marketing service', rows: [
    ['Marketing plan for your business', 0, 0, 1, 1],
    ['1-on-1 monthly marketing session', 0, 0, 1, 1],
    ['Blog posts written for you', 0, PLAN_FACTS.boost.blogPosts, PLAN_FACTS.growth.blogPosts, `${PLAN_FACTS.platinum.blogPosts.match(/^\d+/)?.[0]} a month`],
    ['Ads advice', 0, 0, 1, 1],
    ['20 social posts a month', 0, 0, 0, 1],
    ['1 ad campaign designed and managed (ad spend under Rs. 50,000, paid by you to the platform)', 0, 0, 0, 1],
    ['Reputation management', 0, 0, 1, 1],
  ] },
]

export const DEFAULT_TESTIMONIALS = [
  { quote: "If you are looking for a website provider, then MatjarX is fantastic. The level of service is really really good, and I'm getting loads of leads as well.", name: 'Bella Goode', company: 'Bella Goode and Training Centre', initials: 'BG', tint: 'var(--moss-light)' },
  { quote: 'What you get for the value that you pay is almost unheard of. You get all the support, all the tech help that you need, in a quick turnaround time.', name: 'Severen Henderson', company: 'Care Concern Connect NFP', initials: 'SH', tint: 'var(--butter)' },
  { quote: 'I started out knowing absolutely nothing about how to create a website. You guys made it so easy. With telling you just basic things about my company, you designed a beautiful website for me at an absolutely amazing price.', name: 'Marvin F.', company: 'Trustpilot 5-star review, US', initials: 'MF', tint: '#BFD4E6' },
  { quote: 'Amazing customer service and support. Quick response to an enquiry and always solving any issues. Recommended!', name: 'James W.', company: 'Trustpilot 5-star review, US', initials: 'JW', tint: '#E8C48D' },
  { quote: 'I was able to utilize the platform provided by MatjarX to jump start my new company and products. I appreciate the ease of use and my connectivity options offered as a free service.', name: 'Ronald G.', company: 'Trustpilot 5-star review, US', initials: 'RG', tint: '#E8B4C8' },
  { quote: 'I recommend MatjarX because of their attention to detail and their consistent motivation to ensure customer service and satisfaction. I absolutely, unequivocally and without a doubt recommend MatjarX as a premier website provider.', name: 'Edwoods L.', company: 'Trustpilot 5-star review, US', initials: 'EL', tint: '#C8B4E8' },
  { quote: 'I have been with this company for 2 years. I have had my website, then upgraded to a growth plan. I have found the online chat and email communication very helpful, along with numerous 1-on-1 web calls. I would highly recommend this company.', name: 'Emma S.', company: 'Trustpilot 5-star review, US', initials: 'ES', tint: '#A8D8C8' },
]

export const DEFAULT_HOW_TO_CHOOSE = [
  { q: 'Just getting started?', a: 'Launch is for first-time builders: a complete, professionally built website to get your business online properly.' },
  { q: 'Starting your online presence?', a: 'Boost gets you a professional website with SEO fundamentals, monthly content and unlimited done-for-you edits.' },
  { q: 'Ready to generate leads?', a: 'Growth pairs your website with a marketing expert who helps you acquire customers. Best for businesses that have proof of concept and want to scale.' },
  { q: 'Serious about digital dominance?', a: 'Platinum gives you a complete team. Best for online sellers, franchises, and businesses treating digital growth as a core business function.' },
  { q: 'Have unique needs?', a: "Custom plans start with a conversation about your business. We'll design something that fits." },
]

export const DEFAULT_FAQ_DATA = [
  { question: 'Which plan is right for me?', answer: 'Launch gets you online with a professional website, hosting and business email; your domain is registered in your own name. Boost adds unlimited done-for-you edits, advanced SEO and selling on Facebook and Instagram. Growth is our most popular plan — it adds a dedicated team and monthly marketing sessions. Platinum is a fully custom build for serious e-commerce.' },
  { question: 'How many pages do I get on each plan?', answer: 'Launch includes up to 10 pages, Boost up to 30, Growth 50–100, and Platinum is unlimited. Need something specific, like a client portal or a booking system? Ask us about a Custom plan.' },
  { question: 'How do I get started?', answer: 'Pick a plan and check out. You fill in a short questionnaire about your business, we build the whole site in seven days, then we launch it with you on a live call.' },
  { question: 'How does this all work?', answer: "Our team designs, writes and builds your site — you don't touch a builder. Once live, you can edit anything yourself in our editor. Boost, Growth and Platinum all include unlimited done-for-you edits." },
  { question: 'Can I switch plans?', answer: 'Yes, any time. Upgrading applies immediately and we only charge the difference. Downgrading takes effect at your next billing date.' },
  { question: 'How do I cancel?', answer: "Message your concierge or email office@matjarx.com with 30 days' written notice. There's no long-term contract — your site stays active through the notice period and isn't renewed after it, with no exit fee." },
  { question: 'Is the setup fee charged every year?', answer: 'No. The setup fee is one-time and covers the full build — design, copy, images, SEO and launch. After that you only pay the monthly plan fee.' },
  // Replaced a 30-day refund promise that /legal/terms (section 5) does
  // not make. This is the Terms' policy, worded as approved 13 Oct.
  { question: 'Can I get a refund?', answer: "The setup fee is refundable within 24 hours of payment if work hasn't started. Monthly fees aren't refundable once a billing cycle starts. You can cancel any time with 30 days' written notice.", link: { href: '/legal/refund', label: 'Read our Refund Policy.' } },
  { question: 'Are there any hidden fees or extra charges?', answer: "No hidden fees. Your monthly fee and the one-time setup fee are the only regular MatjarX charges. Optional extras are priced up front: an extra blog post Rs. 3,500, an extra page Rs. 2,500, an extra call Rs. 2,500, and an extra email inbox Rs. 500 a month. Your domain is registered in your own name, so you pay the registrar directly: Rs. 2,100 a year for a .pk domain (PKNIC, billed every 2 years, checked Dec 2026) or about Rs. 1,500–3,000 for a .com in its first year. If we build your site on Shopify, Shopify's plan, apps and fees are paid to Shopify." },
  { question: 'What if my business needs are between two plans?', answer: "That's what the Custom plan is for — more pages than standard, more content, extra features or integrations, or a specific growth strategy tailored to your business. Talk to us and we'll scope out a plan that fits." },
]

const LIGHT_THEME = {
  bg: 'rgba(var(--surface-rgb), 0.62)', border: 'var(--card-line)', shadow: '0 16px 40px rgba(var(--scrim-rgb), 0.07), inset 0 1px 0 rgba(var(--ink-inverse-rgb), 0.9)', blur: 'blur(22px)',
  ink: 'var(--ink-1)', muted: 'var(--ink-muted)', body: 'var(--ink-4-alt)', rule: 'rgba(var(--ink-1-rgb), 0.09)',
  tick: 'var(--olive)', ctaInk: 'var(--ink-inverse)', ctaBg: 'var(--navy)', ctaBorder: 'var(--navy)', savingInk: 'var(--olive)',
}
const DARK_THEME = {
  bg: 'linear-gradient(160deg, rgba(var(--navy-rgb), 0.96), rgba(0,28,51,0.96))', border: 'rgba(var(--ink-inverse-rgb), 0.16)', shadow: '0 30px 66px rgba(var(--scrim-rgb), 0.3), inset 0 1px 0 rgba(var(--ink-inverse-rgb), 0.2)', blur: 'blur(26px)',
  ink: 'var(--ink-inverse)', muted: 'rgba(var(--ink-inverse-rgb), 0.6)', body: 'rgba(var(--ink-inverse-rgb), 0.82)', rule: 'rgba(var(--ink-inverse-rgb), 0.16)',
  tick: 'var(--moss-light)', ctaInk: 'var(--ink-on-butter)', ctaBg: 'var(--butter)', ctaBorder: 'var(--butter)', savingInk: 'var(--butter)',
}

// name/pitch come from ALL_PLANS (the single source of truth plan-data.ts
// documents itself as). base/setup do NOT: they're raw numbers/unprefixed
// strings this page's own cycle/currency calculator parses directly
// (fmt(), savingFor(), parsePkr() below), not the pre-formatted "Rs. x,xxx"
// display strings ALL_PLANS holds for pages that just show a price as-is
// -- so those two fields stay page-specific rather than spread.
export const DEFAULT_PLAN_ROWS = [
  { ...ALL_PLANS.launch, base: 4500, setup: '22,500', cta: 'Choose Launch', theme: LIGHT_THEME, tag: '', inherits: '', href: appSignup('launch'), why: '',
    features: ['Built-for-you website or online store', 'Personalised design, made for your trade', 'Fast loading, structured to rank on Google', 'Ready in 7 days', 'Your domain, registered in your own name (you pay the registrar), or connect one you already own.', 'Professional business email address', 'Easy-to-use editor', '0% fees on sales and bookings', '1-on-1 launch and training call', 'Secure hosting and SSL certificate', 'No long-term contract'],
    bestFor: 'Perfect for: first-time builders and businesses testing the market.' },
  { ...ALL_PLANS.boost, base: 15600, setup: '22,500', cta: 'Choose Boost', theme: LIGHT_THEME, tag: '', inherits: 'Everything in Launch, plus:', href: appSignup('boost'),
    features: ['5 business email addresses', 'Advanced SEO to rank on Google', PLAN_FACTS.boost.edits, '1 blog post a month, written for you', 'Live chat, lead forms and multimedia added for you', 'Promote products on Facebook and Instagram', '1 call a month to go through your report'],
    why: 'Why Boost works: if your launch website is getting you started but you need more content, better search rankings, and advanced features to attract customers — Boost adds dedicated marketing content and SEO power to compete in your local market.',
    bestFor: 'Best for: restaurants wanting online menus, real estate agents expanding listings, service businesses building credibility, shops selling more products.' },
  { ...ALL_PLANS.growth, base: 27000, setup: '22,500', cta: 'Choose Growth', theme: DARK_THEME, tag: 'Most popular', inherits: 'Everything in Boost, plus:', href: appSignup('growth'),
    features: ['Dedicated growth team', 'A marketing plan built for your business', '1-on-1 monthly marketing sessions', 'Advice on email, social, ads, SEO and reputation', '3 blog posts written for you every month', 'Phone support and an emergency line'],
    why: "Why Growth wins: you're not just getting a website — you're getting a part-time marketing team. A dedicated expert works with you monthly, creating a personalised growth strategy and content plan that turns your website from a digital brochure into a lead-generating machine.",
    bestFor: 'Best for: law firms building reputation, clinics acquiring patients, consultants attracting clients, agencies managing growth — any business serious about generating consistent leads.' },
  { ...ALL_PLANS.platinum, base: 55000, setup: '140,000', cta: 'Talk to us', theme: LIGHT_THEME, tag: '', inherits: 'Everything in Growth, plus:', href: appSignup('platinum'),
    features: ['Custom design', 'Full webstore built for you', '10 blog posts a month, written for you', '20 social posts a month', '1 ad campaign designed and managed (ad spend under Rs. 50,000, paid by you to the platform)', 'Unlimited products and unlimited edits', 'Sell subscriptions and digital products', 'Manage multi-seat bookings', 'Enhanced marketing integrations'],
    why: "Why Platinum scales: it isn't just for e-commerce — it's for any business serious about owned-channel marketing and growth. You get a complete team of designers, content creators, SEO experts and social media strategists working together to grow your business.",
    bestFor: 'Best for: online stores, subscription businesses, agencies, courses, digital products, multi-location businesses, franchises — anyone serious about digital dominance.' },
]

const CYCLES = [
  { id: 'monthly' as const, label: 'Monthly' },
  { id: 'yearly' as const, label: 'Yearly' },
  { id: 'two' as const, label: 'Two-year' },
]
const CYCLE_FACTOR = { monthly: 1, yearly: 10 / 12, two: 0.75 }


export default function PricingContent({ content }: { content: PricingContentShape }) {
  const [cycle, setCycle] = useState<'monthly' | 'yearly' | 'two'>('monthly')
  const [openGroup, setOpenGroup] = useState(0)
  const [openFaq, setOpenFaq] = useState(-1)

  // `content` is this page's full default data, deep-merged with any
  // admin override (matjarx-platform's marketing content editor) — every
  // field below can be edited there; an empty/partial override changes
  // only the fields it touches.
  const HERO_TICKS = content.heroTicks
  const TESTIMONIALS = content.testimonials
  const HOW_TO_CHOOSE = content.howToChoose
  const FAQ_DATA = content.faqs
  const PLAN_ROWS = content.plans
  const COMPARE_GROUPS = content.compareGroups
  const TIER_ICONS = content.tierIcons

  // The footer's selector drives this page too. Picking AED there used to
  // change three lines in the footer and leave every price on the pricing
  // page in rupees, which is the one page where it mattered.
  const { isBase, currency, price: inLocal } = useCurrency()

  // The worked example under the billing toggle, from Boost's real price.
  const boostBase = parsePkr(ALL_PLANS.boost.price) ?? 0
  const asMoney = (n: number) => inLocal(n) ?? `Rs. ${amount(n)}`
  const boostMonthly = asMoney(boostBase)
  // Yearly/savings figures are derived from the MONTHLY figure actually
  // shown above, not from independently converting/rounding boostBase*12
  // etc. -- converting each scale on its own can round to a different
  // figure than 12x the displayed monthly price, which reads as a math
  // error even though each number is individually a fair approximation.
  const boostMonthlyNum = isBase ? boostBase : (parsePkr(boostMonthly) ?? boostBase)
  const scaleMonthly = (months: number) => (isBase ? asMoney(boostBase * months) : formatCurrency(boostMonthlyNum * months, currency))
  const boostYearly = scaleMonthly(12)
  const boostYearlySaving = scaleMonthly(2)
  const boostTwoYearSaving = scaleMonthly(6)

  const factor = CYCLE_FACTOR[cycle]
  const fmt = (n: number) => Math.round((n * factor) / 50) * 50
  const savingFor = (base: number) => {
    if (cycle === 'monthly') return ''
    const saved = (base - fmt(base)) * 12
    return isBase ? `Save Rs. ${amount(saved)} a year` : `Save ${inLocal(saved)} a year`
  }
  const saveNote = cycle === 'monthly' ? '2 months free on yearly billing' : cycle === 'yearly' ? '2 months free applied' : 'Best value — 25% off every month'

  return (
    <div style={PAGE_ROOT}>
      <SiteChrome active="pricing">

      {/* Hero */}
      <section style={{ background: 'var(--navy)', padding: '66px 24px 58px' }}>
        <div style={{ maxWidth: CONTAINER_NARROW, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, textAlign: 'center' }}>
          <span style={{ fontSize: 12, letterSpacing: '2.4px', textTransform: 'uppercase', color: 'var(--moss-light)', fontWeight: 600 }}>MatjarX website pricing</span>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(32px, 6vw, 54px)', lineHeight: 1.07, letterSpacing: '-1.9px', color: 'var(--ink-inverse)' }}>
            {seoH1(content) ?? (
              <>Website packages in Pakistan: clear <span style={{ background: 'var(--moss-light)', color: 'var(--ink-on-butter)', padding: '0 10px', borderRadius: 3 }}>monthly plans</span>, no surprises</>
            )}
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px 30px', paddingTop: 6 }}>
            {HERO_TICKS.map((t) => (
              <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 14.5, color: 'rgba(var(--ink-inverse-rgb), 0.82)' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--butter)' }} />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" aria-labelledby="plans-heading" style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '46px 24px 20px' }}>
        {/* The four plan names are h3s and this section had nothing above
            them, so the page went h1 -> h3 and the outline claimed the
            plans were subsections of nothing. The heading is visually
            hidden rather than invented copy: the section is obviously the
            plans, the h1 four lines up says so, and adding a redundant
            "Our plans" banner to a page that opens with a price table is
            noise for a sighted reader. */}
        <h2 id="plans-heading" className="sr-only">Our plans</h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, flexWrap: 'wrap', marginBottom: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--olive)', fontStyle: 'italic' }}>{saveNote}</span>
            <div style={{ display: 'flex', gap: 5, padding: 5, borderRadius: 999, background: 'var(--cream-deep)', border: '1px solid rgba(var(--ink-1-rgb), 0.08)' }}>
              {CYCLES.map((c) => {
                const on = cycle === c.id
                return (
                  <button key={c.id} type="button" onClick={() => setCycle(c.id)} style={{ all: 'unset', cursor: 'pointer', padding: '10px 22px', borderRadius: 999, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 13.5, color: on ? 'var(--ink-inverse)' : 'var(--ink-5)', background: on ? 'var(--navy)' : 'transparent', transition: 'background 180ms ease' }}>{c.label}</button>
                )
              })}
            </div>
          </div>
          <a href={TEL_HREF} className="pricing-call-cta btn-trace" style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '12px 20px', borderRadius: 999, background: 'var(--navy-deepest)' }}>
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="var(--butter)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto' }}><path d="M6.5 4h3l1.5 3.6-2 1.4a10 10 0 0 0 5.5 5.5l1.4-2L19.5 14v3a1.6 1.6 0 0 1-1.8 1.6A14 14 0 0 1 5 6.3 1.6 1.6 0 0 1 6.5 4Z" /></svg>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <span style={{ fontSize: 11, color: 'rgba(var(--ink-inverse-rgb), 0.6)' }}>Got questions? Call us</span>
              <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 14, color: 'var(--ink-inverse)' }}>{BUSINESS_PHONE_DISPLAY}</span>
            </span>
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 262px), 1fr))', gap: 18, alignItems: 'stretch', paddingTop: 22 }}>
          {PLAN_ROWS.map((p) => {
            const t = p.theme
            const price = fmt(p.base)
            const saving = savingFor(p.base)
            return (
              <div key={p.name} style={{ padding: '28px 25px 30px', borderRadius: 24, display: 'flex', flexDirection: 'column', gap: 12, background: t.bg, border: `1.5px solid ${t.border}`, backdropFilter: t.blur, boxShadow: t.shadow }}>
                {p.tag && <span style={{ alignSelf: 'flex-start', fontSize: 10.5, fontWeight: 700, letterSpacing: '0.9px', textTransform: 'uppercase', padding: '6px 12px', borderRadius: 999, color: 'var(--ink-on-butter-alt)', background: 'var(--butter)' }}>{p.tag}</span>}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {TIER_ICONS[p.name as keyof typeof TIER_ICONS] && (
                    <div style={{ position: 'relative', width: 26, height: 26, flex: '0 0 auto' }}>
                      <Image src={TIER_ICONS[p.name as keyof typeof TIER_ICONS]} alt="" fill sizes="26px" style={{ objectFit: 'contain' }} />
                    </div>
                  )}
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 25, letterSpacing: '-0.7px', color: t.ink }}>{p.name}</h3>
                </div>
                <span style={{ fontSize: 13.5, lineHeight: 1.5, color: t.muted }}>{p.pitch}</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, paddingTop: 8 }}>
                  {/* In the base currency the symbol is its own muted span, a
                      deliberate typographic detail. A converted price arrives
                      already formatted with its own symbol, so splitting it
                      back apart to keep that detail would mean parsing our own
                      output. */}
                  {isBase && <span style={{ fontSize: 15, fontWeight: 600, color: t.muted }}>Rs.</span>}
                  <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 36, letterSpacing: '-1.3px', color: t.ink }}>
                    {isBase ? amount(price) : inLocal(price)}
                  </span>
                  <span style={{ fontSize: 14, color: t.muted }}>/mo</span>
                </div>
                <span style={{ fontSize: 12.5, color: t.muted }}>
                  + {isBase ? `Rs. ${p.setup}` : inLocal(parsePkr(p.setup) ?? 0)} one-time setup
                </span>
                {/* Said on the card rather than once at the foot of the page,
                    because the card is what gets screenshotted and sent to a
                    colleague. It also explains why the comparison tables and
                    worked examples further down stay in rupees: those are
                    written copy about PKR billing, not a price tag. */}
                {!isBase && <span style={{ fontSize: 11.5, color: t.muted, opacity: 0.85 }}>Approximate — billed in PKR</span>}
                {saving && <span style={{ fontSize: 12.5, fontWeight: 600, color: t.savingInk }}>{saving}</span>}
                <a href={p.href} onClick={() => trackEvent('cta_click', { label: `pricing_choose_${p.name.toLowerCase()}` })} style={{ display: 'block', paddingTop: 8 }}>
                  <span style={{ display: 'block', textAlign: 'center', padding: '14px 18px', borderRadius: 999, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 14, color: t.ctaInk, background: t.ctaBg, border: `1.5px solid ${t.ctaBorder}` }}>{p.cta}</span>
                </a>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 16, marginTop: 6, borderTop: `1px solid ${t.rule}` }}>
                  {p.inherits && <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 13.5, color: t.ink }}>{p.inherits}</span>}
                  {p.features.map((f) => (
                    <span key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, fontSize: 13, lineHeight: 1.5, color: t.body }}>
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke={t.tick} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto', marginTop: 3 }}><path d="m5 12.5 4.5 4.5L19 7" /></svg>
                      {f}
                    </span>
                  ))}
                </div>
                {(p.why || p.bestFor) && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 14, marginTop: 6, borderTop: `1px solid ${t.rule}` }}>
                    {p.why && <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.55, color: t.body }}>{p.why}</p>}
                    {p.bestFor && <p style={{ margin: 0, fontSize: 12.5, fontWeight: 600, lineHeight: 1.5, color: t.savingInk }}>{p.bestFor}</p>}
                  </div>
                )}
              </div>
            )
          })}
        </div>
        <p style={{ margin: '26px auto 0', maxWidth: 660, textAlign: 'center', fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink-muted)' }}>
          Prices in PKR, billed to Pakistani businesses. Gulf clients are quoted in AED at the equivalent rate — <Link href={routes.contact} style={{ fontWeight: 600 }}>ask for a quote</Link>.
        </p>

        {/* `repeat(auto-fit, minmax(280px, 1fr))` gave the copy half the
            banner and the button the other half, which it filled to about
            a third — so the button sat in the middle-left with a hole of
            dead navy to its right. The copy takes whatever it needs and
            the button is sized to its own content, hard right. See
            .cta-banner in globals.css for the single-column fallback. */}
        <div className="cta-banner" style={{ marginTop: 22, padding: 'clamp(24px, 3vw, 32px)', borderRadius: 24, background: 'rgba(var(--scrim-rgb), 0.9)', border: '1px solid rgba(var(--ink-inverse-rgb), 0.14)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
            <span style={{ fontSize: 11.5, letterSpacing: '1.6px', textTransform: 'uppercase', color: 'var(--butter)', fontWeight: 700 }}>Have unique needs?</span>
            <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 22, letterSpacing: '-0.6px', color: 'var(--ink-inverse)' }}>Build your own plan — talk to us about Custom</span>
            <span style={{ fontSize: 13.5, lineHeight: 1.55, color: 'rgba(var(--ink-inverse-rgb), 0.68)' }}>200 pages, CRM integration, a specific API, or something none of these four cover — tell us what you need and we&apos;ll scope it, price it and build it.</span>
          </div>
          <Link href={routes.plan('custom')} className="btn-primary">Talk to us about Custom</Link>
        </div>
      </section>

      {/* What others charge */}
      <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '56px 24px 0' }}>
        <h2 style={{ margin: '0 0 16px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(22px, 3.6vw, 30px)', lineHeight: 1.18, letterSpacing: '-0.8px', color: 'var(--ink-1)' }}>Website packages pricing: what others charge in Pakistan</h2>
        <p style={{ margin: '0 0 14px', fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-4-alt)' }}>
          Most website development packages in Pakistan are a one-time build fee, with hosting and changes billed separately afterwards. Published 2026 packages (checked Oct 2026; see our <Link href="/blogs/website-price-in-pakistan" style={{ fontWeight: 600 }}>website price guide</Link>): FMEOS lists a 1–3 page Starter at Rs. 49,000, a 1–5 page Pro at Rs. 110,000 and a 1–20 page Premium at Rs. 280,000. Ranglerz lists e-commerce packages from Rs. 225,000.
        </p>
        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink-4-alt)' }}>
          MatjarX works differently: Launch is Rs. 22,500 setup, then Rs. 4,500 a month, with hosting, business email and support included. From Boost up, edits are done for you at no extra cost.
        </p>
      </section>

      {/* How to choose your plan */}
      <section style={{ maxWidth: CONTAINER_MED, margin: '0 auto', padding: '66px 24px 0' }}>
        <h2 style={{ margin: '0 0 30px', textAlign: 'center', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(25px, 4vw, 36px)', lineHeight: 1.14, letterSpacing: '-1.1px', color: 'var(--ink-1)' }}>How to choose your plan</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))', gap: 16 }}>
          {HOW_TO_CHOOSE.map((h) => (
            <div key={h.q} className="glass-card" style={{ padding: '22px 22px 24px', borderRadius: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 15, color: 'var(--ink-1)' }}>{h.q}</span>
              <span style={{ fontSize: 13.5, lineHeight: 1.58, color: 'var(--ink-5)' }}>{h.a}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Savings calculator */}
      <section id="calculator" style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '66px 24px 0' }}>
        <SavingsCalculator />
      </section>

      {/* Special savings — the worked example */}
      <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '46px 24px 0' }}>
        <div className="glass-card" style={{ padding: 'clamp(24px, 3.4vw, 34px)', borderRadius: 22 }}>
          <span style={{ display: 'block', marginBottom: 6, fontSize: 12, letterSpacing: '1.6px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Special savings</span>
          <h3 style={{ margin: '0 0 16px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 20, letterSpacing: '-0.4px', color: 'var(--ink-1)' }}>Save more with longer commitments</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
            <span style={{ fontSize: 14, color: 'var(--ink-4-alt)' }}><strong>Monthly plan:</strong> full price, cancel anytime — no long-term commitment</span>
            <span style={{ fontSize: 14, color: 'var(--ink-4-alt)' }}><strong>Yearly plan:</strong> get 2 months free (17% savings)</span>
            <span style={{ fontSize: 14, color: 'var(--ink-4-alt)' }}><strong>Two-year plan:</strong> get 6 months free (25% savings)</span>
          </div>
          <div style={{ padding: '16px 18px', borderRadius: 14, background: 'var(--cream-deep)', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {/* Derived from Boost's own price rather than written out, so
                these follow the currency selector and cannot drift from the
                card above them if a price ever changes. */}
            <span style={{ fontSize: 13.5, color: 'var(--ink-4)' }}>Example: Boost at {boostMonthly}/month = {boostYearly}/year full price</span>
            <span style={{ fontSize: 13.5, color: 'var(--ink-4)' }}>Yearly commitment: save {boostYearlySaving} (2 months free)</span>
            <span style={{ fontSize: 13.5, color: 'var(--ink-4)' }}>Two-year commitment: save {boostTwoYearSaving} (6 months free)</span>
          </div>
          <p style={{ margin: '16px 0 0', fontSize: 13.5, lineHeight: 1.55, color: 'var(--ink-muted)' }}>Commit longer, invest less. All plans include the same quality, features and support.</p>
        </div>
      </section>

      {/* Compare plans */}
      <section style={{ maxWidth: CONTAINER_NARROW, margin: '0 auto', padding: '76px 24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center', marginBottom: 34 }}>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(26px, 4.4vw, 38px)', lineHeight: 1.12, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>Compare our <span style={{ background: 'var(--butter)', padding: '0 9px', borderRadius: 3, color: 'var(--ink-on-butter)' }}>plans</span></h2>
          <p style={{ margin: 0, fontSize: 15.5, color: 'var(--ink-4)' }}>The best investment you&apos;ll make all year.</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {COMPARE_GROUPS.map((g, i) => {
            const open = openGroup === i
            return (
              <div key={g.title} className="glass-card" style={{ borderRadius: 18, overflow: 'hidden' }}>
                <button type="button" onClick={() => setOpenGroup(open ? -1 : i)} style={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', width: '100%', display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px' }}>
                  <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 16.5, color: 'var(--ink-1)', marginRight: 'auto', textAlign: 'left' }}>{g.title}</span>
                  <span className="glass-cream" style={{ width: 28, height: 28, flex: '0 0 auto', borderRadius: '50%', display: 'grid', placeItems: 'center' }}>
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="var(--ink-1)" strokeWidth="2.4" strokeLinecap="round" style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)', transition: 'transform 200ms ease' }}><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </button>
                {open && (
                  <div className="table-scroll" style={{ padding: '0 24px 22px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.7fr) repeat(4, minmax(58px, 0.55fr))', gap: '8px 10px', alignItems: 'center', minWidth: 520 }}>
                      <span />
                      {['Launch', 'Boost', 'Growth', 'Platinum'].map((h) => (
                        <span key={h} style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 11.5, letterSpacing: '0.4px', textTransform: 'uppercase', color: 'var(--ink-muted)', textAlign: 'center' }}>{h}</span>
                      ))}
                      {g.rows.map((r) => {
                        const [label, a, b, c, d] = r
                        return (
                          <Fragment key={label}>
                            <span style={{ fontSize: 13.5, lineHeight: 1.45, color: 'var(--ink-3)', padding: '9px 0', borderTop: '1px solid rgba(var(--ink-1-rgb), 0.07)' }}>{label}</span>
                            {cellsFor(a, b, c, d).map((cell, ci) => (
                              <span key={ci} style={{ display: 'grid', placeItems: 'center', padding: '9px 0', borderTop: '1px solid rgba(var(--ink-1-rgb), 0.07)', fontSize: 12.5, fontWeight: 600, color: cell.color }}>{cell.mark}</span>
                            ))}
                          </Fragment>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ background: 'var(--cream-deep)', padding: '76px 24px' }}>
        <div style={{ maxWidth: CONTAINER_MED, margin: '0 auto' }}>
          <h2 style={{ margin: '0 0 40px', textAlign: 'center', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(26px, 4.4vw, 38px)', lineHeight: 1.14, letterSpacing: '-1.2px', color: 'var(--ink-1)' }}>
            Our team has 7+ years of experience and has built 70,000+ websites, first under our US brand and now in Pakistan.
          </h2>
          {/* Seven reviews in an auto-fit grid came out as three, three and
              a lone one, and the odd card at the end reads as a mistake.
              A rail shows three at a time at any width and the seventh is
              a swipe away rather than a stray row. */}
          <CardRail className="testimonial-rail" label="What our clients say">
            {TESTIMONIALS.map((t) => (
              <li key={t.name} className="glass-card" style={{ padding: '30px 28px', borderRadius: 22, display: 'flex', flexDirection: 'column', gap: 18, listStyle: 'none' }}>
                <span style={{ fontSize: 15, letterSpacing: '2.5px', color: '#C6A20E' }}>★★★★★</span>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.62, color: 'var(--ink-3)' }}>&ldquo;{t.quote}&rdquo;</p>
                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 42, height: 42, flex: '0 0 auto', borderRadius: '50%', background: t.tint, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 14, color: 'var(--ink-on-butter)' }}>{t.initials}</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                    <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 700, fontSize: 15, color: 'var(--ink-1)' }}>{t.name}</span>
                    <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{t.company}</span>
                  </div>
                </div>
              </li>
            ))}
          </CardRail>
          <div className="glass-card" style={{ margin: '34px auto 0', maxWidth: 560, padding: '22px 26px', borderRadius: 18, display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', justifyContent: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="var(--trustpilot)" style={{ flex: '0 0 auto' }}><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.2l7.1-.6z" /></svg>
              <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 15.5, color: 'var(--ink-1)' }}>Trustpilot</span>
            </span>
            <span style={{ width: 1, height: 26, background: 'rgba(var(--scrim-rgb), 0.12)' }} />
            <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 17, color: 'var(--ink-1)' }}>4.1 / 5</span>
            <span style={{ fontSize: 14, letterSpacing: '2px', color: 'var(--trustpilot)' }}>★★★★★</span>
            <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Rated &lsquo;Great&rsquo; on Trustpilot</span>
          </div>
        </div>
      </section>

      <BodyLinks path="/pricing" />

      {/* FAQs */}
      <section style={{ maxWidth: 1160, margin: '0 auto', padding: '76px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 40, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 }}>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 4vw, 34px)', lineHeight: 1.14, letterSpacing: '-1.1px', color: 'var(--ink-1)' }}>Frequently asked <span style={{ background: 'var(--butter)', padding: '0 8px', borderRadius: 3, color: 'var(--ink-on-butter)' }}>questions</span></h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'var(--ink-4)' }}>Everything you need to use MatjarX like a pro.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, paddingTop: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-1)' }}>Still have questions?</span>
              <a href={TEL_HREF} style={{ fontSize: 14, fontWeight: 600, color: 'var(--olive)' }}>Call us: {BUSINESS_PHONE_DISPLAY}</a>
              <a href="mailto:office@matjarx.com" style={{ fontSize: 14, fontWeight: 600, color: 'var(--olive)' }}>office@matjarx.com</a>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
            <FaqList items={FAQ_DATA.map((q) => ({ q: q.question, a: q.answer, ...('link' in q && q.link ? { link: q.link } : {}) }))} openIdx={openFaq} onToggle={setOpenFaq} />
          </div>
        </div>
      </section>

      {/* The questions were on the page and nowhere in the structured data. */}

      <FaqSchema faqs={FAQ_DATA} />

      </SiteChrome>
    </div>
  )
}
