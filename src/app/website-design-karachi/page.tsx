import type { Metadata } from 'next'
import KarachiRedesign from '@/components/redesign-2026/KarachiRedesign'
import { robotsFor } from '@/lib/seo-indexing'
import { getSeoOverride, pageSeo } from '@/lib/marketing-content'
import { CITY_DATA, CITY_SLUGS } from '@/lib/location-data'
import { localBusinessJsonLd } from '@/lib/schema'
import { escapeScriptHtml } from '@/lib/safe-script'

const city = CITY_DATA['karachi']

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoOverride('cities/karachi')
  return {
    alternates: { canonical: '/website-design-karachi' },
    ...robotsFor('/website-design-karachi'),
    ...pageSeo('/website-design-karachi', seo?.title || city.metaTitle, seo?.description || city.metaDesc),
  }
}

export const revalidate = 60

export default async function Page() {
  // The only page with LocalBusiness: the office is in Karachi. Every city
  // with a page is areaServed, plus the country -- see src/lib/schema.ts.
  const localBusiness = localBusinessJsonLd([
    ...CITY_SLUGS.map((slug) => ({ '@type': 'City', name: CITY_DATA[slug].name })),
    { '@type': 'Country', name: 'Pakistan' },
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(localBusiness)) }} />
      <KarachiRedesign />
    </>
  )
}
