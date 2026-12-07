import type { Metadata } from 'next'
import IslamabadRedesign from '@/components/redesign-2026/IslamabadRedesign'
import { robotsFor } from '@/lib/seo-indexing'
import { getSeoOverride, pageSeo } from '@/lib/marketing-content'

// v3 copy file values (website-design-islamabad-FINAL-v3.md), used unless
// marketing_content's __seo override gives its own title/description.
const DEFAULT_TITLE = 'Website Design in Islamabad | Live in 7 Days | MatjarX'
const DEFAULT_DESC = 'Website design and development in Islamabad and Rawalpindi for professional services, consultants and corporates. Live in 7 business days.'

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoOverride('cities/islamabad')
  return {
    alternates: { canonical: '/website-design-islamabad' },
    ...robotsFor('/website-design-islamabad'),
    ...pageSeo('/website-design-islamabad', seo?.title || DEFAULT_TITLE, seo?.description || DEFAULT_DESC),
  }
}

export const revalidate = 60

// Redesign (7 Dec 2026, website-design-islamabad-FINAL-v3.md): a dedicated
// component like /website-design-karachi, not the old LocationContent
// template. The marketing_content row at this slug holds only an __seo
// override now -- no other field from it should render, so this page
// reads nothing else from it (see generateMetadata above for the only
// use: title/description override).
export default function Page() {
  return <IslamabadRedesign />
}
