// Shared plan facts — the single source of truth for plan numbers and
// wording that recur across /pricing, the plan pages, city pages, industry
// pages, help articles and FAQ schema (Dev Handoff v2, Part 1 Phase 2, hard
// rule 5: "put plan facts in one shared constant... so they can't drift
// apart again"). Confirmed against MatjarX Confirmed Facts (4 Dec 2026).

export type PlanKey = 'launch' | 'boost' | 'growth' | 'platinum' | 'custom'

export const PLAN_FACTS: Record<PlanKey, {
  pages: string
  inboxes: string
  blogPosts: string
  edits: string
  buildDays: string
  support: string
  ecommerce: string
}> = {
  launch: {
    pages: 'Up to 10',
    inboxes: '1',
    blogPosts: 'Not included',
    edits: 'You edit it yourself, with our editor',
    buildDays: '7 business days',
    support: 'WhatsApp chat, 24/7. No phone support.',
    ecommerce: 'Basic store functionality included',
  },
  boost: {
    pages: 'Up to 30',
    inboxes: '5',
    blogPosts: '1 a month',
    edits: 'Unlimited done-for-you edits',
    buildDays: '7 business days',
    support: 'WhatsApp chat, 24/7, plus 1 call a month to go through your report',
    ecommerce: 'Selling online included',
  },
  growth: {
    pages: '50–100',
    inboxes: 'Unlimited',
    blogPosts: '3 a month',
    edits: 'Unlimited done-for-you edits',
    buildDays: '7 business days',
    support: 'WhatsApp chat 24/7, phone support and an emergency line',
    ecommerce: 'Selling online included',
  },
  platinum: {
    pages: 'Unlimited',
    inboxes: 'Unlimited',
    blogPosts: '10 a month, plus 20 social media posts a month and 1 ad campaign designed and managed each month (ad spend under Rs. 50,000, paid by you directly to the platform)',
    edits: 'Unlimited done-for-you edits',
    buildDays: 'Up to 10 business days',
    support: 'WhatsApp chat 24/7, phone support and an emergency line',
    ecommerce: 'Selling online included, with a full webstore',
  },
  custom: {
    pages: 'Project-priced',
    inboxes: 'Project-priced',
    blogPosts: 'Project-priced',
    edits: 'Unlimited done-for-you edits',
    buildDays: 'Agreed on the discovery call',
    support: 'Project-priced support tiers',
    ecommerce: 'Selling online included',
  },
}

/** 2.1 — domain is no longer bundled; this is the approved replacement wording everywhere. */
export const DOMAIN_WORDING =
  'Hosting included. Your domain is registered in your name, in your own account; you pay the registrar directly and we set it up.'

export const DOMAIN_PKNIC_NOTE = '.pk domains are registered for 2 years at a time (PKNIC).'

/** 2.12 — platform wording. */
export const PLATFORM_WORDING =
  'We build on WordPress, Shopify or our own MatjarX platform (early access).'

export const PLATFORM_SHOPIFY_FEES_NOTE =
  "On Shopify, you pay Shopify's plan, apps and fees separately."

/** 2.10 — upgrade rule: only Growth → Platinum charges the setup difference. */
export const UPGRADE_RULE =
  'Upgrades take effect immediately and only change your monthly fee — no rebuild needed. The one exception is Growth → Platinum, which charges the PKR 117,500 setup difference.'

/** 2.7 — concierge reply time (separate from the Karachi office's hours, which stay Mon–Sat 10am–8pm). */
export const CONCIERGE_REPLY =
  'Your concierge replies within 30 minutes, Monday to Friday, 10am–8pm.'

export const WHATSAPP_247 = 'WhatsApp chat is open 24/7.'

/** 2.8 — build time. */
export const BUILD_TIME_STANDARD = '7 business days'
export const BUILD_TIME_PLATINUM = 'up to 10 business days'
export const BUILD_TIME_NOTE = '7 business days (Platinum up to 10)'

/**
 * 2.9 — billing/savings tables. yearly = 2 months free (10/12 of the
 * monthly total); two-year = 6 months free (0.75 of the monthly total,
 * i.e. 18 of 24 months billed). Figures confirmed against the Appendix;
 * Launch two-year is exactly 22,500 + 81,000 = 103,500.
 */
export type SavingsRow = [string, string, string, string, string]
export const SAVINGS_TABLES: Record<'launch' | 'boost' | 'growth' | 'platinum', { headers: string[]; rows: SavingsRow[] }> = {
  launch: {
    headers: ['Payment Plan', 'Setup', 'Monthly', 'Annual Total', 'You Save'],
    rows: [
      ['Monthly', '22,500', '4,500', '76,500', '-'],
      ['Annual (Pay Yearly)', '22,500', '45,000', '67,500', '9,000'],
      ['Two-Year (Pay Upfront)', '22,500', '81,000', '103,500', '27,000'],
    ],
  },
  boost: {
    headers: ['Payment Plan', 'Setup', 'Monthly', 'Annual Total', 'You Save'],
    rows: [
      ['Monthly', '22,500', '15,600', '209,700', '-'],
      ['Annual (Pay Yearly)', '22,500', '156,000', '178,500', '31,200'],
      ['Two-Year (Pay Upfront)', '22,500', '280,800', '303,300', '93,600'],
    ],
  },
  growth: {
    headers: ['Payment Plan', 'Setup', 'Monthly', 'Annual Total', 'You Save'],
    rows: [
      ['Monthly', '22,500', '27,000', '346,500', '-'],
      ['Annual (Pay Yearly)', '22,500', '270,000', '292,500', '54,000'],
      ['Two-Year (Pay Upfront)', '22,500', '486,000', '508,500', '162,000'],
    ],
  },
  platinum: {
    headers: ['Payment Plan', 'Setup', 'Monthly', 'Annual Total', 'You Save'],
    rows: [
      ['Monthly', '140,000', '55,000', '800,000', '-'],
      ['Annual (Pay Yearly)', '140,000', '550,000', '690,000', '110,000'],
      ['Two-Year (Pay Upfront)', '140,000', '990,000', '1,130,000', '330,000'],
    ],
  },
}

export const BILLING_SAVINGS_NOTE = '2 months free on yearly billing, 6 months free on two-year billing.'

/**
 * Plain numeric PKR prices — the single source for the Service schema on
 * /plans/[plan] (see src/app/plans/[plan]/page.tsx). Custom has no fixed
 * price, so it's left out rather than given a 0 or placeholder.
 */
export const PLAN_PRICE: Partial<Record<PlanKey, { monthly: number; setup: number }>> = {
  launch: { monthly: 4500, setup: 22500 },
  boost: { monthly: 15600, setup: 22500 },
  growth: { monthly: 27000, setup: 22500 },
  platinum: { monthly: 55000, setup: 140000 },
}

function blogPostClause(blogPosts: string): string {
  const n = Number(blogPosts.match(/^\d+/)?.[0])
  return n ? `${n} blog post${n === 1 ? '' : 's'} a month` : 'no blog posts'
}

function lowerFirst(s: string): string {
  return s.charAt(0).toLowerCase() + s.slice(1)
}

/** Schema.org Service description for each plan page — built from PLAN_FACTS so it can't drift from the page content. */
export function planServiceDescription(plan: PlanKey): string {
  const f = PLAN_FACTS[plan]
  const buildDays = lowerFirst(f.buildDays)
  switch (plan) {
    case 'launch':
      return `A website of ${f.pages.toLowerCase()} pages with a Google Business Profile listing. ${f.edits}. Live in ${buildDays}.`
    case 'boost':
      return `A website of ${f.pages.toLowerCase()} pages, advanced SEO, ${f.edits.toLowerCase()}, ${blogPostClause(f.blogPosts)} and 1 call a month to go through your report. Live in ${buildDays}.`
    case 'growth':
      return `A website of ${f.pages} pages, advanced SEO, ${f.edits.toLowerCase()}, ${blogPostClause(f.blogPosts)}, a dedicated growth team and a monthly 1-on-1 marketing session. Live in ${buildDays}.`
    case 'platinum':
      return `A website of ${f.pages.toLowerCase()} pages with a full e-commerce platform, ${f.edits.toLowerCase()}, ${blogPostClause(f.blogPosts)} plus 20 social media posts a month, phone support and an emergency line. Live in ${buildDays}.`
    case 'custom':
      return 'A bespoke website and marketing build, scoped and priced on the discovery call. Contact us for a quote.'
  }
}
