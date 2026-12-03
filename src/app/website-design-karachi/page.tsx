import type { Metadata } from 'next'
import KarachiRedesign from '@/components/redesign-2026/KarachiRedesign'
import { robotsFor } from '@/lib/seo-indexing'
import { getSeoOverride, pageSeo } from '@/lib/marketing-content'
import { CITY_DATA } from '@/lib/location-data'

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
  return <KarachiRedesign />
}
