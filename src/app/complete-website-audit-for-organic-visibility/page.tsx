import type { Metadata } from 'next'
import WebsiteAuditContent, { type WebsiteAuditContentShape } from '@/components/website-audit/WebsiteAuditContent'
import { getMergedContent, getSeoOverride, pageSeo } from '@/lib/marketing-content'

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoOverride('website-audit')
  return {
    alternates: { canonical: '/complete-website-audit-for-organic-visibility' },
    ...pageSeo('/complete-website-audit-for-organic-visibility', seo?.title || 'Website SEO Audit for Pakistani Businesses | MatjarX', seo?.description || 'Get a free short SEO report for your website within 24 hours by WhatsApp or email. MatjarX clients get a full SEO and growth audit at onboarding.'),
  }
}

export const revalidate = 60

export default async function Page() {
  const content = await getMergedContent<WebsiteAuditContentShape>('website-audit')
  return <WebsiteAuditContent content={content} />
}
