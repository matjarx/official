import type { Metadata } from 'next'
import LahoreRedesign from '@/components/redesign-2026/LahoreRedesign'
import { robotsFor } from '@/lib/seo-indexing'
import { getSeoOverride, pageSeo } from '@/lib/marketing-content'

// v3 copy file values (website-design-lahore-FINAL-v3.md), used unless
// marketing_content's __seo override gives its own title/description.
const DEFAULT_TITLE = 'Website Design in Lahore | Live in 7 Days | MatjarX'
const DEFAULT_DESC = 'Website design and development in Lahore for trade, retail and services businesses. Live in 7 business days, with SEO and marketing from the same team.'

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoOverride('cities/lahore')
  return {
    alternates: { canonical: '/website-design-lahore' },
    ...robotsFor('/website-design-lahore'),
    ...pageSeo('/website-design-lahore', seo?.title || DEFAULT_TITLE, seo?.description || DEFAULT_DESC),
  }
}

export const revalidate = 60

// Redesign (7 Dec 2026, website-design-lahore-FINAL-v3.md): a dedicated
// component like /website-design-karachi, not the old LocationContent
// template. The marketing_content row at this slug holds only an __seo
// override now -- no other field from it should render, so this page
// reads nothing else from it (see generateMetadata above for the only
// use: title/description override).
export default function Page() {
  return <LahoreRedesign />
}
