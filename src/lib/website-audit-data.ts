import { BUSINESS_PHONE_DISPLAY } from '@/lib/contact-details'
// Data for the Website Audit page — full rewrite, Task 1 of the 15 Dec
// content brief (31-audit-page-FINAL-dec15.md). Replaces the old
// paid-audit framing (3-5 business day manual review, 20-40 page PDF,
// Strategy Call, "70% of small business websites…") with the real offer:
// a free short report for anyone, and a full SEO/growth audit included at
// onboarding for MatjarX clients.

export const HERO = {
  eyebrow: 'Website audit',
  headline: "Find out what's holding your website back on Google",
  subhead: "Send us your website and we'll send you a free short SEO report within 24 hours, by WhatsApp or email.",
}

export const WAYS = {
  free: {
    title: 'Free short report',
    sub: '(anyone)',
    body: 'The main things holding your website back, sent within 24 hours. No cost, no commitment.',
  },
  full: {
    title: 'Full SEO and growth audit',
    sub: '(MatjarX clients)',
    body: 'Included at onboarding for every new client, as part of our [SEO services in Pakistan](/local-national-and-global-seo). We use it to plan your first 90 days, and our [Growth plan](/plans/growth) carries that plan through.',
  },
}

export const HOW_IT_WORKS = [
  { step: 1, title: 'Send us your details', body: 'Your website address and a WhatsApp number or email.' },
  { step: 2, title: 'We check your site', body: "Our SEO team checks your site's main issues." },
  { step: 3, title: 'Get your report', body: 'Your short report within 24 hours, with the first things to fix.' },
]

export const AUDIT_LIST = [
  'Executive summary',
  'Website health snapshot',
  'Homepage SEO and messaging',
  'Content and service-page findings',
  'Trust and conversion',
  'Technical SEO and indexing',
  'Keyword and content strategy',
  'Speed and accessibility (mobile and desktop PageSpeed)',
  'Backlink profile (no bulk link buying)',
  'Analytics and tracking (GA4, Tag Manager, conversions)',
  '90-day roadmap (days 1–30, 31–60, 61–90)',
  'Final assessment',
]
export const AUDIT_LIST_NOTE = 'Real audit reports run 14–19 pages.'

export const WHO_AUDITED = "Recent audits include a dental clinic in Lahore, a sportswear manufacturer that exports worldwide, and an online store selling farm-fresh food."

export type AuditArea = { number: number; title: string }

export const PROCESS_STEPS = HOW_IT_WORKS

export const AUDIT_FAQS: [string, string][] = [
  ['Is the SEO report really free?', 'Yes. The free short report costs nothing and comes with no commitment. We send it within 24 hours by WhatsApp or email.'],
  ["What's the difference between the free report and the full audit?", 'The free short report covers the main things holding your site back, sent within 24 hours. The full SEO and growth audit is the complete version we run for every new MatjarX client at onboarding. It covers all 12 areas above, and we use it to plan your first 90 days.'],
  ['Do you guarantee rankings after the audit?', 'No. Your site is built for search from day one. Early movement in 1–3 months, meaningful growth in 3–6 months. No guarantees.'],
  ['What do you need from me?', 'Just your website address and a WhatsApp number or email for the free report. MatjarX clients also give us Search Console and Analytics access so we can go deeper for the full audit. Want to see what we check? Read our [on-page SEO checklist](/blogs/on-page-seo-checklist) and [local SEO guide](/blogs/local-seo-for-small-business-guide).'],
]

export const PROOF = {
  stat: '2,500+ audits.',
  line: 'Our team has 7+ years of experience and has built 70,000+ websites, first under our US brand and now in Pakistan.',
}

export const CHANNELS = {
  whatsapp: `${BUSINESS_PHONE_DISPLAY}`,
  email: 'office@matjarx.com',
}
