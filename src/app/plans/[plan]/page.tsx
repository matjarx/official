import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PlanContent from '@/components/plans/PlanContent'
import { ALL_PLANS, PLAN_DATA, type PlanKey } from '@/lib/plan-data'
import { PLAN_PRICE, planServiceDescription } from '@/lib/plans'
import { routes } from '@/lib/routes'
import { getMergedContent, getSeoOverride, type PlanContentShape, pageSeo } from '@/lib/marketing-content'
import { escapeScriptHtml } from '@/lib/safe-script'
import { ORGANIZATION_ID } from '@/lib/schema'

// Re-checks marketing_content at most once a minute rather than only at
// build time — otherwise an admin edit would need a full redeploy to show
// up, defeating the point of a live content editor.
export const revalidate = 60

export function generateStaticParams() {
  return (Object.keys(ALL_PLANS) as PlanKey[]).map((plan) => ({ plan }))
}

function isPlanKey(v: string): v is PlanKey {
  return v in ALL_PLANS
}

export async function generateMetadata({ params }: { params: Promise<{ plan: string }> }): Promise<Metadata> {
  const { plan } = await params
  if (!isPlanKey(plan)) return {}
  const p = ALL_PLANS[plan]
  const d = PLAN_DATA[plan]
  const seo = await getSeoOverride(`plans/${plan}`)
  return {
    ...pageSeo(routes.plan(plan), seo?.title || `${p.name} Plan`, seo?.description || d.subhead),
    alternates: { canonical: routes.plan(plan) },
  }
}

export default async function PlanPage({ params }: { params: Promise<{ plan: string }> }) {
  const { plan } = await params
  if (!isPlanKey(plan)) notFound()

  const content = await getMergedContent<PlanContentShape>(`plans/${plan}`)
  const p = ALL_PLANS[plan]
  const price = PLAN_PRICE[plan]
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${p.name} Plan`,
    serviceType: 'Website design, hosting and SEO plan',
    provider: { '@id': ORGANIZATION_ID },
    areaServed: { '@type': 'Country', name: 'Pakistan' },
    description: planServiceDescription(plan),
    ...(price
      ? {
          offers: {
            '@type': 'Offer',
            url: `https://matjarx.com${routes.plan(plan)}`,
            priceCurrency: 'PKR',
            priceSpecification: [
              {
                '@type': 'UnitPriceSpecification',
                price: price.monthly,
                priceCurrency: 'PKR',
                unitCode: 'MON',
                referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
              },
              {
                '@type': 'PriceSpecification',
                name: 'One-time setup fee',
                price: price.setup,
                priceCurrency: 'PKR',
              },
            ],
          },
        }
      : {}),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(serviceJsonLd)) }}
      />
      <PlanContent planKey={plan} content={content} />
    </>
  )
}
