import type { Metadata } from 'next'
import GrowthRedesign from '@/components/redesign-2026/GrowthRedesign'
import { getSeoOverride, pageSeo } from '@/lib/marketing-content'
import { SERVICE_DATA } from '@/lib/services-data'

const service = SERVICE_DATA.growth

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoOverride('services/growth')
  return {
    alternates: { canonical: '/growth-marketing-service' },
    ...pageSeo('/growth-marketing-service', seo?.title || 'Growth Marketing', seo?.description || service.subtitle),
  }
}

export const revalidate = 60

export default async function Page() {
  return <GrowthRedesign />
}
