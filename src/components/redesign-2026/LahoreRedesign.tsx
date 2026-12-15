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
            <div>
              <span className={s['badge-pill']} data-rise="kicker"><b>100+</b>Lahore businesses work with MatjarX</span>
              <span className={s.kicker} data-rise="kicker">Lahore</span>
              <h1 data-rise="h1">Website design and development in Lahore, <em>live in 7 business days</em></h1>
              <p className={s.lead} data-rise="lead">Lahore runs on trade: textiles, wholesale, retail and a packed restaurant scene. Your website needs to work the way Lahore buyers and customers actually do business, not read like a template with the city name swapped in. One team builds your site, runs its SEO and manages its marketing, and you&apos;re live in 7 business days.</p>
              <div className={s.ctas} data-rise="ctas">
                <a className={shared.btn} style={{ background: 'var(--deep, #3D1620)', color: '#fff' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">See pricing plans</a>
                <a className={shared.btn} style={{ background: '#fff', color: '#0B6B38', border: '2px solid #0B6B38' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
              </div>
            </div>
            <div className={s.kpis} data-rise="kpis">
              <div className={s.kpi}><b data-count>7 days</b><span>to launch</span></div>
              <div className={s.kpi}><b data-count>100+</b><span>Lahore businesses</span></div>
              <div className={s.kpi}><b>0%</b><span>fees on sales</span></div>
              <div className={s.kpi}><b>24/7</b><span>WhatsApp &amp; phone</span></div>
              <p className={s['hero-note']} data-rise="report"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>Concierge replies within 30 minutes (Mon–Fri, 10am–8pm).</p>
            </div>
          </div>
        </section>

        <section className={shared.marq} aria-hidden="true" data-words="Lahore,Launch,Grow,Rank,Sell,Trust"></section>

        <section style={{ paddingTop: 58 }} data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={`${s['sec-head']} ${s.secHeadRow}`} data-reveal="up">
              <div><span className={s.eyebrow}><span className={s.num}>01</span>Built for how Lahore does business</span><h2>Built for how Lahore <em>actually does business</em></h2></div>
              <p className={s.secHeadNote}>Hire a web development company in Lahore and the website is usually quoted as a one-off project, with hosting and changes billed separately afterwards. With us it&apos;s one monthly plan: design, hosting, SEO and changes included.</p>
            </div>
            <div className={shared.svGrid}>
              <div className={shared.svCard} data-reveal="up">
                <div className={shared.svImgWrap}><Image src="/redesign-2026/offer-design-real.jpg" alt="A website design editor with font and color controls" fill sizes="(max-width: 900px) 100vw, 33vw" /><span className={shared.svBadge} style={{ color: 'var(--deep)' }}>01</span></div>
                <div className={shared.svBody}>
                  <h3>Website design &amp; development in Lahore</h3>
                  <p>Lahore&apos;s economy runs on three different kinds of business, and each needs a different kind of website: a fabric wholesaler in Azam Cloth Market needs a catalogue buyers can browse by category, a clinic in Model Town needs appointment booking, a Gulberg services office needs a page that reads as established and reachable. We design around what your business actually sells, not a fixed template.</p>
                  <span className={shared.svTag} style={{ color: 'var(--deep)' }}>Every plan</span>
                </div>
              </div>
              <div className={shared.svCard} data-reveal="up">
                <div className={shared.svImgWrap}><Image src="/redesign-2026/offer-seo-real.jpg" alt="A professional business website presented cleanly" fill sizes="(max-width: 900px) 100vw, 33vw" /><span className={shared.svBadge} style={{ color: 'var(--deep)' }}>02</span></div>
                <div className={shared.svBody}>
                  <h3>SEO company in Lahore</h3>
                  <p>As an SEO company in Lahore, we don&apos;t stop at a national keyword list. We get your site showing up for what your customers actually type, like &quot;textile wholesaler Lahore&quot; or &quot;clinic near me Model Town&quot;. Local SEO, Google Business Profile management and ongoing content come built into Growth and Platinum, run by the team that built your site.</p>
                  <span className={shared.svTag} style={{ color: 'var(--deep)' }}>Growth &amp; Platinum</span>
                </div>
              </div>
              <div className={shared.svCard} data-reveal="up">
                <div className={shared.svImgWrap}><Image src="/redesign-2026/offer-marketing-real.jpg" alt="A sponsored social media ad with campaign performance stats" fill sizes="(max-width: 900px) 100vw, 33vw" /><span className={shared.svBadge} style={{ color: 'var(--deep)' }}>03</span></div>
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
          <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>02</span>Which do you need</span><h2>Software house in Lahore <em>or a website company?</em></h2></div>
          <div className={shared.vsGrid2}>
            <div className={shared.vsCard2} data-reveal="up"><span className={shared.vsIcon2} style={{ color: 'var(--deep)' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.8 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.8-3.8-9s1.3-6.5 3.8-9Z" /></svg></span><p style={{ color: '#6b4a42' }}>A software house in Lahore typically builds custom software, apps and complex systems. <b style={{ color: 'var(--ink)' }}>Most Lahore businesses searching for one actually need a professional business website or online store</b>, not bespoke software, and a done-for-you website company gets there faster, at a clearer cost.</p></div>
            <div className={`${shared.vsCard2} ${shared.vsCard2Dark}`} style={{ background: 'var(--deep)' }} data-reveal="up">
              <span className={shared.vsIcon2}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="m8 9-5 3 5 3M16 9l5 3-5 3" /></svg></span>
              <p>If your business genuinely needs custom functionality, we scope it separately, the same as any proper software house would. Examples: an inventory system for a wholesale operation, a booking platform, or a client portal. We build on WordPress, Shopify or our own MatjarX platform (early access), whichever fits your business.</p>
              <div className={shared.chipRow2}>
                <span className={shared.chipPlain}>Inventory system</span>
                <span className={shared.chipPlain}>Booking platform</span>
                <span className={shared.chipPlain}>Client portal</span>
              </div>
              <div className={shared.chipRow2}>
                <span className={shared.chipFilled}>WordPress</span>
                <span className={shared.chipFilled}>Shopify</span>
                <span className={shared.chipFilled}>MatjarX platform</span>
              </div>
            </div>
          </div>
          </div>
        </section>

        <section style={{ paddingTop: 58 }} data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>03</span>Pricing</span><h2>What does this cost <em>in Lahore?</em></h2></div>
            <div className={shared.priceGrid}>
              <div className={shared.priceCard} data-reveal="up"><h3 style={{ color: 'var(--deep)' }}>Launch</h3><p className={shared.pr} style={{ color: 'var(--deep)' }}>Rs. 4,500<small>/mo</small></p><p className={shared.su}>+ 22,500 setup</p><ul style={{ color: '#6b4a42' }}><li><Check />Up to 10 pages</li><li><Check />1 email inbox</li><li><Check />Business website or online store, hosting and support</li></ul><a className={shared.priceBtn} style={{ color: '#003366' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">Choose Launch</a></div>
              <div className={`${shared.priceCard} ${shared.priceCardHi}`} style={{ background: 'var(--deep)' }} data-reveal="up"><span className={shared.priceBadge}>Most popular</span><h3>Boost</h3><p className={shared.pr}>Rs. 15,600<small>/mo</small></p><p className={shared.su}>+ 22,500 setup</p><ul><li><Check />Up to 30 pages</li><li><Check />Advanced SEO, unlimited edits</li><li><Check />1 blog post a month</li></ul><a className={`${shared.priceBtn} ${shared.priceBtnHi}`} href="https://matjarx.com/pricing" target="_blank" rel="noopener">Choose Boost</a></div>
              <div className={shared.priceCard} data-reveal="up"><h3 style={{ color: 'var(--deep)' }}>Growth</h3><p className={shared.pr} style={{ color: 'var(--deep)' }}>Rs. 27,000<small>/mo</small></p><p className={shared.su}>+ 22,500 setup</p><ul style={{ color: '#6b4a42' }}><li><Check />50–100 pages</li><li><Check />3 blog posts, 10 backlinks a month</li><li><Check />Dedicated growth team, phone support</li></ul><a className={shared.priceBtn} style={{ color: '#003366' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">Choose Growth</a></div>
              <div className={shared.priceCard} data-reveal="up"><h3 style={{ color: 'var(--deep)' }}>Platinum</h3><p className={shared.pr} style={{ color: 'var(--deep)' }}>Rs. 55,000<small>/mo</small></p><p className={shared.su}>+ 140,000 setup</p><ul style={{ color: '#6b4a42' }}><li><Check />Unlimited pages</li><li><Check />10 blog posts, 20 social posts a month</li><li><Check />1 ad campaign managed monthly (spend under Rs. 50,000, paid by you to the platform)</li></ul><a className={shared.priceBtn} style={{ color: '#003366' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us</a></div>
            </div>
            <div className={shared.priceNote} data-reveal="up">
              <p style={{ margin: 0 }}><b>Launch, Boost and Growth go live in 7 business days; Platinum in up to 10.</b> You pay 0% fees on sales, which matters for Lahore stores selling online. Your domain is registered in your name and paid directly to the registrar. Published agency packages in Pakistan run from about PKR 49,000 to 280,000+ (checked Oct 2026; see our <a href="https://matjarx.com/blogs/website-price-in-pakistan" target="_blank" rel="noopener">website price guide</a>), usually before hosting and changes.</p>
              <p style={{ margin: '10px 0 0', fontSize: 17, fontWeight: 700 }}>Not sure which plan fits your business?</p>
              <a className={shared.priceNoteAsk} href="https://wa.me/923033720953" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" /></svg>Ask us on WhatsApp</a>
            </div>
          </div>
        </section>

        <section data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={`${s['sec-head']} ${s.secHeadRow}`} data-reveal="up">
              <div><span className={s.eyebrow}><span className={s.num}>04</span>By trade</span><h2>Lahore <em>by trade</em></h2></div>
              <a className={shared.priceBtn} style={{ color: '#003366' }} href={routes.websiteExamples}>See examples <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            </div>
            <div className={shared.incGrid}>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#3D1620' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M9 3 3 7l2 3 2-1v12h10V9l2 1 2-3-6-4a3 3 0 0 1-6 0Z" /></svg></span><span className={shared.incTag} style={{ color: '#3D1620' }}>Azam Cloth Market &amp; Anarkali</span><h4>Fabric &amp; textiles</h4><p>Azam Cloth Market and Anarkali wholesalers need catalogues built for bulk buyers, not a consumer storefront.</p></div>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#a8321f' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 8h16v11H4V8Zm4 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M4 13h16" /></svg></span><span className={shared.incTag} style={{ color: '#a8321f' }}>Gulberg &amp; DHA</span><h4>Services &amp; offices</h4><p>Gulberg and DHA businesses need a site that reads as established, with clear service pages and real contact options.</p></div>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#17323D' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v3a5 5 0 0 0 10 0v-2m-2 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" /></svg></span><span className={shared.incTag} style={{ color: '#17323D' }}>Model Town &amp; Johar Town</span><h4>Clinics</h4><p>Model Town and Johar Town practices need appointment booking and a Google Business Profile that actually ranks locally.</p></div>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#C9972B' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 0v10m0 0-9-5m9 5 9-5" /></svg></span><span className={shared.incTag} style={{ color: '#C9972B' }}>Bulk buyers</span><h4>B2B &amp; wholesale</h4><p>Bulk enquiry forms and category-based catalogues, built for buyers sourcing by volume, not browsing casually.</p></div>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#5a3a35' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M7 2v7a2 2 0 1 0 4 0V2M9 9v13M17 2c-1.7 0-3 1.8-3 4.5S15.3 11 17 11v11" /></svg></span><span className={shared.incTag} style={{ color: '#5a3a35' }}>MM Alam Road &amp; Gulberg</span><h4>Restaurants</h4><p>The MM Alam Road and Gulberg food scene is crowded. A restaurant site needs an online menu, delivery links and reviews that actually show up in &quot;restaurant near me&quot; searches.</p></div>
            </div>
          </div>
        </section>

        <section data-tone="#3D1620" style={{ background: 'var(--deep)', color: '#fff' }}>
          <div className={shared.wrap}>
            <div className={shared.servingGrid}>
              <div className={shared.servingText} data-reveal="up">
                <span className={s.eyebrow} style={{ color: 'var(--gold)' }}><span className={s.num} style={{ background: 'var(--gold)', color: '#2a0f16' }}>05</span>Serving Lahore</span>
                <h2>Areas <em>we serve</em></h2>
                <p>A good web developer in Lahore writes for the customers actually in your area, whether that&apos;s <b>bulk buyers in Azam Cloth Market</b> or <b>families in DHA</b>.</p>
                <a className={shared.btn} style={{ background: 'var(--gold)', color: '#2a0f16' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">See pricing plans <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
              </div>
              <div className={s.areasBoard} data-reveal="up">
                <div className={shared.servingFeat}>
                  <span>Gulberg</span><span>DHA Lahore</span><span>Model Town</span><span>Johar Town</span><span>Azam Cloth Market</span>
                </div>
                <div className={shared.servingRest}>
                  <span><i style={{ background: 'var(--rust)' }} />Bahria Town</span><span><i style={{ background: 'var(--rust)' }} />Cantt</span><span><i style={{ background: 'var(--rust)' }} />Faisal Town</span><span><i style={{ background: 'var(--rust)' }} />Garden Town</span><span><i style={{ background: 'var(--rust)' }} />Iqbal Town</span><span><i style={{ background: 'var(--rust)' }} />Shadman</span><span><i style={{ background: 'var(--rust)' }} />Anarkali</span><span><i style={{ background: 'var(--rust)' }} />Township</span><span><i style={{ background: 'var(--rust)' }} />Wapda Town</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>06</span>A real result</span><h2>A real result, <em>and a real review</em></h2></div>
            <div className={s.resultGrid} data-reveal="up">
              <div className={shared.dashCard}>
                <div className={shared.dashHead}>
                  <span className={shared.pill2} style={{ background: 'var(--cream2)', color: 'var(--deep)' }}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>One client, 90 days</span>
                  <a href="https://maqebeauty.pk" target="_blank" rel="noopener" style={{ color: 'var(--deep)', fontWeight: 900, fontSize: 15 }}>maqebeauty.pk ↗</a>
                </div>
                <div className={shared.tileGrid}>
                  <div className={`${shared.tile} ${shared.tileHi}`} style={{ background: 'var(--deep)' }}><span className={shared.tileIcon}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 7h12l1 13H5L6 7Zm3 0V5a3 3 0 0 1 6 0v2" /></svg></span><b>Rs 537K</b><span>in Google organic sales from 19 orders</span></div>
                  <div className={shared.tile}><span className={shared.tileIcon} style={{ color: 'var(--deep)' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg></span><b style={{ color: 'var(--deep)' }}>900+</b><span>keywords ranking</span></div>
                  <div className={shared.tile}><span className={shared.tileIcon} style={{ color: 'var(--deep)' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z" /><circle cx="12" cy="12" r="3" /></svg></span><b style={{ color: 'var(--deep)' }}>17.4K</b><span>impressions</span></div>
                  <div className={shared.tile}><span className={shared.tileIcon} style={{ color: 'var(--deep)' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></svg></span><b style={{ color: 'var(--deep)' }}>2.08K</b><span>clicks</span></div>
                  <div className={shared.tile}><span className={shared.tileIcon} style={{ color: 'var(--deep)' }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 17 9 11l4 4 8-8M15 7h6v6" /></svg></span><b style={{ color: 'var(--deep)' }}>12%</b><span>average click-through rate</span></div>
                </div>
                <p className={shared.dashCardP} style={{ color: '#6b4a42', marginTop: 14 }}>One client, 90 days: 17.4K impressions, 2.08K clicks, 12% average click-through rate, 900+ keywords ranking, and Rs 537K in Google organic sales from 19 orders. We built the website for <b>Maqe Beauty</b> (<a href="https://maqebeauty.pk" target="_blank" rel="noopener" style={{ color: 'var(--deep)', fontWeight: 400 }}>maqebeauty.pk</a>). See the live site for yourself.</p>
              </div>
              <figure className={shared.reviewCard} style={{ background: 'var(--deep)' }}>
                <span style={{ fontSize: 13, fontWeight: 900, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '.6px' }}>Reviews of our team from international clients (Clutch)</span>
                <span className={shared.reviewStars} aria-hidden="true">{'★★★★★'.split('').map((c, i) => <span key={i}>{c}</span>)}</span>
                <blockquote>&ldquo;We were impressed with their work ethics, honesty, and professionalism.&rdquo;</blockquote>
                <figcaption>— Steve Smith, Co-Founder &amp; CEO, Watkins Home Goods (e-commerce, Texas)</figcaption>
              </figure>
            </div>
            <div className={shared.faqSidebar} style={{ marginTop: 20 }} data-reveal="up">
              <h3 style={{ fontFamily: 'var(--rdx-display)', color: 'var(--deep)' }}>How to choose a web design provider in Lahore</h3>
              <ul className={shared.howToList} style={{ color: '#6b4a42' }}>
                <li style={{ display: 'flex', gap: 9 }}><Check />Open three live websites they built on your phone, ideally for a business like yours in Lahore.</li>
                <li style={{ display: 'flex', gap: 9 }}><Check />If you sell wholesale, ask to see a catalogue or bulk-enquiry site, not just a shop.</li>
                <li style={{ display: 'flex', gap: 9 }}><Check />Ask for one real result with numbers and dates.</li>
                <li style={{ display: 'flex', gap: 9 }}><Check />Keep the domain registered in your own name, and get a written scope.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className={shared.faqSectionPad} data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>07</span>Questions</span><h2>Frequently asked <em>questions</em></h2></div>
            <div className={shared.faqGrid2}>
              <div className={shared.faqSidebar} data-reveal="up">
                <div className={shared.faqSideRow}>
                  <span className={shared.faqSideIcon}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--deep)" strokeWidth="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg></span>
                  <div><b>+92 303 372 0953</b><small>WhatsApp &amp; phone 24/7</small></div>
                </div>
                <div className={shared.faqSideRow}>
                  <span className={shared.faqSideIcon}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--deep)" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg></span>
                  <div><b>Concierge replies within 30 minutes</b><small>Mon–Fri, 10am–8pm</small></div>
                </div>
                <a className={shared.priceBtn} style={{ color: '#0B6B38', borderColor: '#0B6B38' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
                <div className={shared.faqStillHave}>Still have questions? <a className={shared.priceBtn} href="https://wa.me/923033720953" target="_blank" rel="noopener" style={{ color: '#0B6B38', borderColor: '#0B6B38', padding: '9px 16px' }}>Chat with us on WhatsApp →</a></div>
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
                <span className={shared.exploreLabel}>Explore</span>
                <div className={shared.exploreGrid}>
                  <a href="https://matjarx.com/pricing" target="_blank" rel="noopener">Pricing</a>
                  <a href="https://matjarx.com/done-for-you-website" target="_blank" rel="noopener">Done-for-you website</a>
                  <a href="https://matjarx.com/local-national-and-global-seo" target="_blank" rel="noopener">SEO services</a>
                  <a href="https://matjarx.com/growth-marketing-service" target="_blank" rel="noopener">Growth marketing</a>
                  <a href="https://matjarx.com/website-examples" target="_blank" rel="noopener">Website examples</a>
                  <a href="https://matjarx.com/blogs/website-price-in-pakistan" target="_blank" rel="noopener">Website price guide</a>
                  <a href="https://matjarx.com/blogs/best-software-houses-in-lahore" target="_blank" rel="noopener">Best software houses in Lahore</a>
                </div>
                <p className={shared.exploreNearby}><a href="https://matjarx.com/website-design-gujranwala" target="_blank" rel="noopener" style={{ color: 'rgb(246, 178, 122)', textDecoration: 'none', fontWeight: 700 }}>Nearby: Website design in Gujranwala</a></p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </SiteChrome>
  )
}
