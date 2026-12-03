import type { Metadata } from 'next'
import SeoRedesign from '@/components/redesign-2026/SeoRedesign'
import { getSeoOverride, pageSeo } from '@/lib/marketing-content'
import { SERVICE_DATA } from '@/lib/services-data'

const service = SERVICE_DATA.seo

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoOverride('services/seo')
  return {
    alternates: { canonical: '/local-national-and-global-seo' },
    ...pageSeo('/local-national-and-global-seo', seo?.title || service.kicker, seo?.description || service.subtitle),
  }
}

export const revalidate = 60

export default async function Page() {
  return <SeoRedesign />
}
