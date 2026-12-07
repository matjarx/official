import type { Metadata } from 'next'
import PricingContent from '@/components/pricing/PricingContent'
import { getMergedContent, type PricingContentShape, getSeoOverride, pageSeo } from '@/lib/marketing-content'

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoOverride('pricing')
  return {
    alternates: { canonical: '/pricing' },
    ...pageSeo('/pricing', seo?.title || 'Website Packages in Pakistan 2026: Plans & Prices | MatjarX', seo?.description || 'Website packages in Pakistan, made clear: Launch Rs. 4,500, Boost Rs. 15,600, Growth Rs. 27,000, Platinum Rs. 55,000 a month, plus setup. Compare every plan.'),
  }
}

// Re-checks marketing_content at most once a minute rather than only at
// build time — otherwise an admin edit would need a full redeploy to show
// up, defeating the point of a live content editor.
export const revalidate = 60

export default async function PricingPage() {
  const content = await getMergedContent<PricingContentShape>('pricing')
  return <PricingContent content={content} />
}
