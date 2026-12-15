import type { Metadata } from 'next'
import DubaiPageContent from '@/components/dubai/DubaiPageContent'
import { pageSeo } from '@/lib/marketing-content'

export function generateMetadata(): Metadata {
  return {
    alternates: { canonical: '/website-design-dubai' },
    ...pageSeo(
      '/website-design-dubai',
      'Website Design Company in Dubai | MatjarX',
      'Website design company in Dubai: design, hosting, SEO and marketing in one plan, live in 7 business days. AED pricing for UAE businesses.',
    ),
  }
}

export const revalidate = 60

export default function Page() {
  return <DubaiPageContent />
}
