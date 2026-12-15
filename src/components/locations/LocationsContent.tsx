// /locations: every indexed city page, grouped by province (decided 15
// Oct). The hub the footer, the homepage and every city page's
// breadcrumb point to, so no city page depends on a rotation to be found.

import Link from 'next/link'
import SiteChrome from '@/components/SiteChrome'
import PillarCta from '@/components/PillarCta'
import { routes } from '@/lib/routes'
import { CITY_DATA } from '@/lib/location-data'
import { indexedCitiesByProvince } from '@/lib/location-geo'
import { PILLAR_CTA } from '@/lib/pillars'
import { breadcrumbJsonLd } from '@/lib/schema'
import { escapeScriptHtml } from '@/lib/safe-script'
import { PAGE_ROOT, CONTAINER_WIDE, CONTAINER_MED, CONTAINER_NARROW, CONTAINER_PROSE } from '@/lib/page-styles'

const H1 = 'Website design and development in your city'

export default function LocationsContent() {
  const groups = indexedCitiesByProvince()

  return (
    <div style={PAGE_ROOT}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(breadcrumbJsonLd([
        ['Home', routes.home],
        ['Locations', routes.locations],
      ]))) }} />
      <SiteChrome active="services">
        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '44px 24px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap', fontSize: 12.5, color: 'var(--ink-muted)' }}>
            <Link href={routes.home}>Home</Link>
            <span>/</span>
            <span style={{ fontWeight: 600, color: 'var(--ink-1)' }}>Locations</span>
          </div>
        </section>

        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '36px 24px 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h1 style={{ margin: 0, maxWidth: 860, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(30px, 5vw, 50px)', lineHeight: 1.1, letterSpacing: '-1.6px', color: 'var(--ink-1)' }}>{H1}</h1>
          <p style={{ margin: 0, maxWidth: 720, fontSize: 17, lineHeight: 1.65, color: 'var(--ink-4)' }}>
            Find your city to see what we build for businesses there, the plans, and answers to the questions local owners ask us.
          </p>
        </section>

        {groups.map((g) => (
          <section key={g.province} style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '52px 24px 0' }}>
            <h2 style={{ margin: '0 0 18px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(21px, 2.8vw, 27px)', letterSpacing: '-0.6px', color: 'var(--ink-1)' }}>{g.province}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 230px), 1fr))', gap: 10 }}>
              {g.cities.map((k) => (
                <Link key={k} href={routes.location(k)} className="keep-reading-card" style={{ display: 'block', padding: '14px 18px', borderRadius: 14, background: 'var(--surface)', border: '1px solid rgba(var(--ink-1-rgb), 0.09)', fontSize: 15, fontWeight: 600, color: 'var(--ink-1)' }}>
                  Website design in {CITY_DATA[k].name}
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '52px 24px 0' }}>
          <h2 style={{ margin: '0 0 18px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(21px, 2.8vw, 27px)', letterSpacing: '-0.6px', color: 'var(--ink-1)' }}>Outside Pakistan</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 230px), 1fr))', gap: 10 }}>
            <Link href={routes.websiteDesignDubai} className="keep-reading-card" style={{ display: 'block', padding: '14px 18px', borderRadius: 14, background: 'var(--surface)', border: '1px solid rgba(var(--ink-1-rgb), 0.09)', fontSize: 15, fontWeight: 600, color: 'var(--ink-1)' }}>
              Website design in Dubai
            </Link>
          </div>
          <p style={{ margin: '18px 0 0', maxWidth: CONTAINER_PROSE, fontSize: 16, lineHeight: 1.75, color: 'var(--ink-4)' }}>
            We also build for businesses outside Pakistan. Our <Link href={routes.websiteDesignDubai} style={{ color: 'var(--ink-1)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3, textDecorationColor: 'var(--moss-light)' }}>website design in Dubai</Link> page quotes in AED and our team works Gulf time zones. We don&apos;t have a Dubai office; it&apos;s the same remote process, priced and timed for that market.
          </p>
        </section>

        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '52px 24px 0' }}>
          <h2 style={{ margin: '0 0 18px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(21px, 2.8vw, 27px)', letterSpacing: '-0.6px', color: 'var(--ink-1)' }}>How our city pages work</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: CONTAINER_PROSE }}>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.75, color: 'var(--ink-4)' }}>
              Most of the cities listed on this page don&apos;t have a MatjarX office, and that&apos;s by design rather than a gap. A website and its SEO can be built, written and supported entirely over WhatsApp, phone and video call, so a business in Multan or Peshawar gets the same process, the same team and the same turnaround as one next door to us. Nothing about the build depends on sharing a city with our office.
            </p>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.75, color: 'var(--ink-4)' }}>
              Our office is in Karachi: B6, 4th Street, Zamzama, Clifton, open Monday to Saturday, 10am to 8pm. Our team works from Lahore, though we don&apos;t have a Lahore office, and it works with clients in every city on this page the same way.
            </p>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.75, color: 'var(--ink-4)' }}>
              If an in-person meeting helps — walking through your brand face to face, or a founder who&apos;d rather sit across a table than a screen — we can arrange one in other cities on request, so you don&apos;t have to travel to Karachi.
            </p>
          </div>
        </section>

        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '52px 24px 0' }}>
          <p style={{ margin: 0, maxWidth: CONTAINER_PROSE, fontSize: 16, lineHeight: 1.75, color: 'var(--ink-4)' }}>
            Whichever city you&apos;re in, the plans are the ones on our{' '}
            <Link href={routes.pricing} style={{ color: 'var(--ink-1)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3, textDecorationColor: 'var(--moss-light)' }}>pricing page</Link>. If you need a new website built and launched for you, that&apos;s our{' '}
            <Link href={routes.service('dfy')} style={{ color: 'var(--ink-1)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3, textDecorationColor: 'var(--moss-light)' }}>done-for-you website</Link> service. For more visibility in Google search, see{' '}
            <Link href={routes.service('seo')} style={{ color: 'var(--ink-1)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3, textDecorationColor: 'var(--moss-light)' }}>local, national and global SEO</Link>. For growth work beyond the site itself, such as ads, content and backlinks, see our{' '}
            <Link href={routes.service('growth')} style={{ color: 'var(--ink-1)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3, textDecorationColor: 'var(--moss-light)' }}>growth marketing service</Link>.
          </p>
        </section>

        <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '64px 24px 0' }}>
          <PillarCta cta={PILLAR_CTA.P1} />
        </section>
        <div style={{ height: 70 }} />
      </SiteChrome>
    </div>
  )
}
