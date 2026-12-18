import type { Metadata } from 'next'
import DubaiRedesign from '@/components/redesign-2026/DubaiRedesign'
import { robotsFor } from '@/lib/seo-indexing'
import { getSeoOverride, pageSeo } from '@/lib/marketing-content'

const DEFAULT_TITLE = 'Website Design Company in Dubai | MatjarX'
const DEFAULT_DESC = 'Website design company in Dubai: design, hosting, SEO and marketing in one plan, live in 7 business days. AED pricing for UAE businesses.'

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoOverride('cities/dubai')
  return {
    alternates: { canonical: '/website-design-dubai' },
    ...robotsFor('/website-design-dubai'),
    ...pageSeo('/website-design-dubai', seo?.title || DEFAULT_TITLE, seo?.description || DEFAULT_DESC),
  }
}

export const revalidate = 60

export default function Page() {
  return <DubaiRedesign />
}
