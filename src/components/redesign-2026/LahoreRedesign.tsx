'use client'

// Website design Lahore page (Dec 2026 v3 rebuild) -- rebuilt directly from
// the recovered Lahore.dc.html canvas source (the original approved Design
// canvas at https://claude.ai/artifact/8jjq894oNdJiZUjoeaNKJ5) after a
// container loss wiped the first full rebuild before it could be committed.
// Copy is unchanged from the prior version where it already matched the
// source; this pass fixes structure/colour bugs found against the real
// canvas: the true maroon accent is #3D1620 (not #8C2F39), Boost (not
// Growth) is the highlighted pricing tier, the hero gets a real bottom
// illustration with a mask fade, offer cards carry real photos with a
// numbered badge, there's a distinct dark CTA banner, a chip-based
// comparison card, coloured by-trade icon badges, and a native-details FAQ
// accordion. (The canvas's second, butter-yellow closing band is the
// sitewide pre-footer CTA SiteFooter already renders on every page -- not
// duplicated here.)
//
// generateMetadata/canonical/robots/revalidate stay in page.tsx, untouched.
// Structured data: breadcrumb + Service JSON-LD (areaServed: Lahore, no
// LocalBusiness -- there is no Lahore office) plus <FaqSchema>.

import Image from 'next/image'
import SiteChrome from '@/components/SiteChrome'
import FaqSchema from '@/components/FaqSchema'
import { breadcrumbJsonLd, ORGANIZATION_ID } from '@/lib/schema'
import { escapeScriptHtml } from '@/lib/safe-script'
import { routes } from '@/lib/routes'
import RedesignMotion from './RedesignMotion'
import s from './lahore.module.css'
import shared from './redesign-shared.module.css'

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12 5 5L19 7" /></svg>
)

const ROOT_ID = 'page-lahore-redesign'

const FAQS = [
  { question: 'How much does a website cost in Lahore?', answer: 'Our plans start at Rs. 4,500 a month plus a Rs. 22,500 one-time setup fee, with hosting and support included. Your domain is registered in your name and paid directly to the registrar. A year on Launch costs Rs. 76,500 on monthly billing, or Rs. 67,500 if you pay yearly. Agency quotes in Pakistan often start around PKR 49,000 for the build alone.' },
  { question: 'Can you build a catalogue for wholesale or B2B buyers?', answer: "Yes. We build category-based catalogues with bulk enquiry forms for Lahore's textile and wholesale businesses. That's a different job from a consumer storefront, and we design it that way from the start." },
  { question: 'Do I need a separate SEO company in Lahore?', answer: 'Not if you’re on Growth or Platinum. Full local SEO is included, run by the same team that built your site. On Launch or Boost, you get SEO fundamentals and can upgrade any time.' },
  { question: 'How long does it take to launch?', answer: 'Seven business days once we have your details, logo and photos (Platinum up to 10). Wholesale catalogues with many products may need your product list first, so we’ll agree the date on day one.' },
  { question: "Can you handle a restaurant's online menu and delivery links?", answer: 'Yes. Restaurant websites get an online menu, links to your delivery options and a review display. We build them to show up in "restaurant near me" searches around MM Alam Road and Gulberg.' },
  { question: 'Do you have an office in Lahore?', answer: 'No, our office is in Karachi, but our team works from Lahore. You can reach us on WhatsApp or phone 24/7, and in-person meetings are possible on request depending on the project.' },
  { question: "Can I see a Lahore business you've built a website for?", answer: "Yes. Maqe Beauty (maqebeauty.pk) is a live Lahore client site you can visit directly. It's a real example of the kind of site we build, not a mockup." },
  { question: 'What if my business needs custom functionality, not just a standard website?', answer: 'Yes, we can build that. An inventory system for a wholesale business, a booking platform or a client portal is scoped and priced separately, based on what you actually need.' },
]

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Website Design Lahore',
  serviceType: 'Website design and development',
  url: 'https://matjarx.com' + routes.location('lahore'),
  provider: {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'MatjarX',
    url: 'https://matjarx.com/',
  },
  areaServed: {
    '@type': 'City',
    name: 'Lahore',
    containedInPlace: { '@type': 'Country', name: 'Pakistan' },
  },
}

export default function LahoreRedesign() {
  return (
    <SiteChrome active="services">
      <div className={s.lhr} id={ROOT_ID}>
      <RedesignMotion rootId={ROOT_ID} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(breadcrumbJsonLd([
        ['Home', routes.home],
        ['Locations', routes.locations],
        ['Lahore', routes.location('lahore')],
      ]))) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(serviceJsonLd)) }} />
      <FaqSchema faqs={FAQS} />

        <section className={`${s.hero} ${shared.heroMotion}`} data-hero data-tone="#3D1620">
          <div className={s.heroBg}><Image src="/redesign-2026/lahore-hero-skyline.jpg" alt="Lahore skyline illustration" fill sizes="100vw" priority /></div>
          <div className={s.in}>
            <div className={s.pinline}></div>
            <span className={s['badge-pill']} data-rise="kicker">100+ Lahore businesses work with MatjarX</span>
            <span className={s.kicker} data-rise="kicker">Lahore</span>
            <h1 data-rise="h1">Website design and development in Lahore, live in 7 business days</h1>
            <p className={s.lead} data-rise="lead">Lahore runs on trade: textiles, wholesale, retail and a packed restaurant scene. Your website needs to work the way Lahore buyers and customers actually do business, not read like a template with the city name swapped in. One team builds your site, runs its SEO and manages its marketing, and you&apos;re live in 7 business days.</p>
            <div className={s.ctas} data-rise="ctas">
              <a className={shared.btn} style={{ background: 'var(--deep, #3D1620)', color: '#fff' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">See pricing plans</a>
              <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
            </div>
            <div className={s.kpis} data-rise="kpis">
              <div className={s.kpi}><b data-count>7 days</b><span>to launch</span></div>
              <div className={s.kpi}><b data-count>100+</b><span>Lahore businesses</span></div>
              <div className={s.kpi}><b>0%</b><span>fees on sales</span></div>
              <div className={s.kpi}><b>24/7</b><span>WhatsApp &amp; phone</span></div>
            </div>
            <p className={s['hero-note']} data-rise="report">Concierge replies within 30 minutes (Mon–Fri, 10am–8pm).</p>
          </div>
        </section>

        <section className={shared.marq} aria-hidden="true" data-words="Lahore,Launch,Grow,Rank,Sell,Trust"></section>

        <section style={{ paddingTop: 58 }} data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>01</span>Built for how Lahore does business</span><h2>Built for how Lahore actually does business</h2></div>
            <div className={shared.svGrid}>
              <div className={shared.svCard} data-reveal="up">
                <div className={shared.svImgWrap}><Image src="/redesign-2026/offer-design-real.jpg" alt="A website design editor with font and color controls" fill sizes="(max-width: 900px) 100vw, 33vw" /><span className={shared.svBadge}>1</span></div>
                <div className={shared.svBody}>
                  <h3>Website design &amp; development in Lahore</h3>
                  <p>Lahore&apos;s economy runs on three different kinds of business, and each needs a different kind of website: a fabric wholesaler in Azam Cloth Market needs a catalogue buyers can browse by category, a clinic in Model Town needs appointment booking, a Gulberg services office needs a page that reads as established and reachable. We design around what your business actually sells, not a fixed template.</p>
                  <span className={shared.svTag} style={{ color: 'var(--deep)' }}>All plans</span>
                </div>
              </div>
              <div className={shared.svCard} data-reveal="up">
                <div className={shared.svImgWrap}><Image src="/redesign-2026/offer-seo-real.jpg" alt="A professional business website presented cleanly" fill sizes="(max-width: 900px) 100vw, 33vw" /><span className={shared.svBadge}>2</span></div>
                <div className={shared.svBody}>
                  <h3>SEO company in Lahore</h3>
                  <p>As an SEO company in Lahore, we don&apos;t stop at a national keyword list. We get your site showing up for what your customers actually type, like &quot;textile wholesaler Lahore&quot; or &quot;clinic near me Model Town&quot;. Local SEO, Google Business Profile management and ongoing content come built into Growth and Platinum, run by the team that built your site.</p>
                  <span className={shared.svTag} style={{ color: 'var(--deep)' }}>Growth &amp; Platinum</span>
                </div>
              </div>
              <div className={shared.svCard} data-reveal="up">
                <div className={shared.svImgWrap}><Image src="/redesign-2026/offer-marketing-real.jpg" alt="A sponsored social media ad with campaign performance stats" fill sizes="(max-width: 900px) 100vw, 33vw" /><span className={shared.svBadge}>3</span></div>
                <div className={shared.svBody}>
                  <h3>Digital marketing agency in Lahore</h3>
                  <p>As a digital marketing agency in Lahore, we market B2B wholesale enquiries and consumer retail traffic differently, because they&apos;re two very different kinds of buyer. On Growth, the team that knows your site and your SEO plans your marketing with you. On Platinum, the same team creates 20 social media posts a month and runs an ad campaign for you. There&apos;s no separate vendor working from a brief.</p>
                  <span className={shared.svTag} style={{ color: 'var(--deep)' }}>Platinum</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#F8EDE3">
          <div className={shared.wrap}>
          <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>02</span>Which do you need</span><h2>Software house in Lahore or a website company?</h2></div>
          <div className={shared.vsGrid2}>
            <div className={shared.vsCard2} data-reveal="up"><h4 style={{ color: 'var(--deep)' }}>A software house in Lahore</h4><p style={{ color: '#6b4a42' }}>Typically builds custom software, apps and complex systems. Most Lahore businesses searching for one actually need a professional business website or online store, not bespoke software, and a done-for-you website company gets there faster, at a clearer cost.</p></div>
            <div className={`${shared.vsCard2} ${shared.vsCard2Dark}`} style={{ background: 'var(--deep)' }} data-reveal="up">
              <h4>A done-for-you website company</h4>
              <p>If your business genuinely needs custom functionality, we scope it separately, the same as any proper software house would. We build on WordPress, Shopify or our own MatjarX platform (early access), whichever fits your business.</p>
              <div className={shared.chipRow2}>
                <span className={shared.chipPlain}>Inventory system</span>
                <span className={shared.chipPlain}>Booking platform</span>
                <span className={shared.chipPlain}>Client portal</span>
              </div>
            </div>
          </div>
          </div>
        </section>

        <section style={{ paddingTop: 58 }} data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>03</span>Pricing</span><h2>What does this cost in Lahore?</h2></div>
            <div className={shared.priceGrid}>
              <div className={shared.priceCard} data-reveal="up"><h3 style={{ color: 'var(--deep)' }}>Launch</h3><div style={{ fontFamily: 'var(--rdx-display)', fontSize: 24, fontWeight: 900, color: 'var(--deep)' }}>Rs. 4,500<small style={{ fontSize: 11, fontWeight: 400 }}>/mo + 22,500 setup</small></div><ul style={{ color: '#6b4a42' }}><li><Check />Up to 10 pages</li><li><Check />1 email inbox</li><li><Check />Business website or online store, hosting and support</li></ul><a className={shared.priceBtn} style={{ color: 'var(--deep)' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">Choose Launch</a></div>
              <div className={`${shared.priceCard} ${shared.priceCardHi}`} style={{ background: 'var(--deep)' }} data-reveal="up"><span className={shared.priceBadge}>Most popular</span><h3>Boost</h3><div style={{ fontFamily: 'var(--rdx-display)', fontSize: 24, fontWeight: 900 }}>Rs. 15,600<small style={{ fontSize: 11, fontWeight: 400, opacity: .7 }}>/mo + 22,500 setup</small></div><ul><li><Check />Up to 30 pages</li><li><Check />Advanced SEO, unlimited edits</li><li><Check />1 blog post a month</li></ul><a className={`${shared.priceBtn} ${shared.priceBtnHi}`} href="https://matjarx.com/pricing" target="_blank" rel="noopener">Choose Boost</a></div>
              <div className={shared.priceCard} data-reveal="up"><h3 style={{ color: 'var(--deep)' }}>Growth</h3><div style={{ fontFamily: 'var(--rdx-display)', fontSize: 24, fontWeight: 900, color: 'var(--deep)' }}>Rs. 27,000<small style={{ fontSize: 11, fontWeight: 400 }}>/mo + 22,500 setup</small></div><ul style={{ color: '#6b4a42' }}><li><Check />50–100 pages</li><li><Check />3 blog posts, 10 backlinks a month</li><li><Check />Dedicated growth team, phone support</li></ul><a className={shared.priceBtn} style={{ color: 'var(--deep)' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">Choose Growth</a></div>
              <div className={shared.priceCard} data-reveal="up"><h3 style={{ color: 'var(--deep)' }}>Platinum</h3><div style={{ fontFamily: 'var(--rdx-display)', fontSize: 24, fontWeight: 900, color: 'var(--deep)' }}>Rs. 55,000<small style={{ fontSize: 11, fontWeight: 400 }}>/mo + 140,000 setup</small></div><ul style={{ color: '#6b4a42' }}><li><Check />Unlimited pages</li><li><Check />10 blog posts, 20 social posts a month</li><li><Check />1 ad campaign managed monthly (spend under Rs. 50,000, paid by you to the platform)</li></ul><a className={shared.priceBtn} style={{ color: 'var(--deep)' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us</a></div>
            </div>
            <p style={{ margin: '16px auto 0', fontSize: 13.5, color: '#6b4a42', textAlign: 'center' }}>Launch, Boost and Growth go live in 7 business days; Platinum in up to 10. You pay 0% fees on sales, which matters for Lahore stores selling online. Your domain is registered in your name and paid directly to the registrar. Published agency packages in Pakistan run from about PKR 49,000 to 280,000+ (checked Oct 2026; see our <a href="https://matjarx.com/blogs/website-price-in-pakistan" target="_blank" rel="noopener" style={{ color: 'var(--deep)', fontWeight: 700 }}>website price guide</a>), usually before hosting and changes. Not sure which plan fits your business? <a href="https://wa.me/923033720953" target="_blank" rel="noopener" style={{ color: '#1da851', fontWeight: 700 }}>Ask us on WhatsApp →</a></p>
          </div>
        </section>

        <section data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>04</span>By trade</span><h2>Lahore by trade</h2></div>
            <div className={shared.incGrid}>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#3D1620' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 9l9-6 9 6v11H3V9Zm5 11v-6h8v6" /></svg></span><h4>Fabric &amp; textiles</h4><p>Azam Cloth Market and Anarkali wholesalers need catalogues built for bulk buyers, not a consumer storefront.</p></div>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#a8321f' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 5h16v11H4V5Zm4 15h8M12 16v4" /></svg></span><h4>Services &amp; offices</h4><p>Gulberg and DHA businesses need a site that reads as established, with clear service pages and real contact options.</p></div>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#17323D' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></svg></span><h4>Clinics</h4><p>Model Town and Johar Town practices need appointment booking and a Google Business Profile that actually ranks locally.</p></div>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#C9972B' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="m8 9-5 3 5 3M16 9l5 3-5 3M13 5l-2 14" /></svg></span><h4>B2B &amp; wholesale</h4><p>Bulk enquiry forms and category-based catalogues, built for buyers sourcing by volume, not browsing casually.</p></div>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#5a3a35' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 7H6" /><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></svg></span><h4>Restaurants</h4><p>The MM Alam Road and Gulberg food scene is crowded. A restaurant site needs an online menu, delivery links and reviews that actually show up in &quot;restaurant near me&quot; searches.</p></div>
            </div>
          </div>
        </section>

        <section data-tone="#F8EDE3">
          <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>05</span>Serving Lahore</span><h2>Areas we serve</h2></div>
          <div className={s.areas} data-reveal="up">
            <span className={s.chip}>Gulberg</span><span className={s.chip}>DHA Lahore</span><span className={s.chip}>Model Town</span><span className={s.chip}>Johar Town</span><span className={s.chip}>Bahria Town</span><span className={s.chip}>Cantt</span><span className={s.chip}>Faisal Town</span><span className={s.chip}>Garden Town</span><span className={s.chip}>Iqbal Town</span><span className={s.chip}>Shadman</span><span className={s.chip}>Anarkali</span><span className={s.chip}>Azam Cloth Market</span><span className={s.chip}>Township</span><span className={s.chip}>Wapda Town</span>
          </div>
          <p style={{ margin: '14px 2px 0', fontSize: 13.5, color: '#6b4a42', maxWidth: '70ch', textAlign: 'center' }}>A good web developer in Lahore writes for the customers actually in your area, whether that&apos;s bulk buyers in Azam Cloth Market or families in DHA.</p>
        </section>

        <section data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>06</span>A real result</span><h2>A real result, and a real review</h2></div>
            <div className={s.resultGrid} data-reveal="up">
              <div className={shared.dashCard}>
                <div className={shared.dashHead}>
                  <span className={shared.pill2} style={{ background: 'var(--cream2)', color: 'var(--deep)' }}>One client, 90 days</span>
                  <a href="https://maqebeauty.pk" target="_blank" rel="noopener" style={{ color: 'var(--deep)', fontWeight: 700, fontSize: 13 }}>maqebeauty.pk ↗</a>
                </div>
                <div className={shared.tileGrid}>
                  <div className={`${shared.tile} ${shared.tileHi}`} style={{ background: 'var(--deep)' }}><b>Rs 537K</b><span>organic sales, 19 orders</span></div>
                  <div className={shared.tile}><b style={{ color: 'var(--deep)' }}>900+</b><span>keywords ranking</span></div>
                  <div className={shared.tile}><b style={{ color: 'var(--deep)' }}>17.4K</b><span>impressions</span></div>
                  <div className={shared.tile}><b style={{ color: 'var(--deep)' }}>2.08K</b><span>clicks</span></div>
                  <div className={shared.tile}><b style={{ color: 'var(--deep)' }}>12%</b><span>click-through rate</span></div>
                </div>
                <p style={{ fontSize: 14, color: '#6b4a42', marginTop: 14 }}>We built the website for Maqe Beauty (<a href="https://maqebeauty.pk" target="_blank" rel="noopener" style={{ color: 'var(--deep)', fontWeight: 700 }}>maqebeauty.pk</a>). See the live site for yourself.</p>
              </div>
              <figure className={shared.reviewCard} style={{ background: 'var(--deep)' }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '.6px' }}>Reviews from international clients (Clutch)</span>
                <blockquote>&ldquo;We were impressed with their work ethics, honesty, and professionalism.&rdquo;</blockquote>
                <figcaption>— Steve Smith, Co-Founder &amp; CEO, Watkins Home Goods (e-commerce, Texas)</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>07</span>Questions</span><h2>Frequently asked questions</h2></div>
            <div className={shared.faqGrid2}>
              <div className={shared.faqSidebar} data-reveal="up">
                <h3 style={{ fontFamily: 'var(--rdx-display)', fontSize: 18, color: 'var(--deep)' }}>How to choose a web design provider in Lahore</h3>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 11, fontSize: 14, color: '#6b4a42' }}>
                  <li style={{ display: 'flex', gap: 9 }}><Check />Open three live websites they built on your phone, ideally for a business like yours in Lahore.</li>
                  <li style={{ display: 'flex', gap: 9 }}><Check />If you sell wholesale, ask to see a catalogue or bulk-enquiry site, not just a shop.</li>
                  <li style={{ display: 'flex', gap: 9 }}><Check />Ask for one real result with numbers and dates.</li>
                  <li style={{ display: 'flex', gap: 9 }}><Check />Keep the domain registered in your own name, and get a written scope.</li>
                </ul>
                <div className={shared.faqStillHave}>Still have questions? <a href="https://wa.me/923033720953" target="_blank" rel="noopener" style={{ color: '#1da851' }}>Chat on WhatsApp →</a></div>
              </div>
              <div data-reveal="up">
                {FAQS.map((f, i) => (
                  <details key={f.question} className={shared.faqDetails} open={i === 0}>
                    <summary>{f.question}<span className={shared.faqPlus}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M12 5v14M5 12h14" /></svg></span></summary>
                    <p>{f.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#3D1620">
          <div className={shared.wrap}>
            <div className={shared.kcCard} style={{ background: 'var(--deep)' }}>
              <div className={shared.bgsky}><Image src="/redesign-2026/lahore-hero-skyline.jpg" alt="" fill sizes="100vw" /></div>
              <div className={shared.kcLeft}>
                <h2>Ready to sell more in Lahore, online?</h2>
                <p>Our team has 7+ years of experience and has built 70,000+ websites, first under our US brand and now in Pakistan.</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a className={`${shared['cta-orb']} ${shared['is-pale']}`} style={{ color: 'var(--deep)' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">
                    <span className={shared['cta-orb-c']}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                    <span className={shared['cta-orb-t']}>Get your website in 7 days</span>
                  </a>
                  <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
                </div>
              </div>
              <div className={shared.kcRight}>
                <span className={shared.exploreLabel}>Explore more</span>
                <div className={shared.exploreGrid}>
                  <a href="https://matjarx.com/done-for-you-website" target="_blank" rel="noopener">Done-for-you website</a>
                  <a href="https://matjarx.com/local-national-and-global-seo" target="_blank" rel="noopener">SEO services</a>
                  <a href="https://matjarx.com/growth-marketing-service" target="_blank" rel="noopener">Growth marketing</a>
                  <a href="https://matjarx.com/website-examples" target="_blank" rel="noopener">Website examples</a>
                  <a href="https://matjarx.com/blogs/website-price-in-pakistan" target="_blank" rel="noopener">Website price guide</a>
                  <a href="https://matjarx.com/blogs/best-software-houses-in-lahore" target="_blank" rel="noopener">Best software houses in Lahore</a>
                </div>
                <p className={shared.exploreNearby}>Nearby: <a href="https://matjarx.com/website-design-gujranwala" target="_blank" rel="noopener" style={{ color: '#fff', textDecoration: 'underline' }}>Website design in Gujranwala</a></p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </SiteChrome>
  )
}
