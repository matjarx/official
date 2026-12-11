'use client'

// Website design Lahore page (Dec 2026 v2 redesign) -- light gradient hero,
// frosted-glass stats, dashboard-style case study, matching the approved
// Design canvas at https://claude.ai/artifact/8jjq894oNdJiZUjoeaNKJ5
// (Lahore.dc.html / LahorePhone.dc.html -- same markup for both, responsive
// purely via breakpoints in lahore.module.css). Copy itself is unchanged
// from the prior version (client-approved copy file
// website-design-lahore-FINAL-v3.md, 7 Dec 2026) -- this pass is a visual
// restyle, not a content rewrite.
//
// generateMetadata/canonical/robots/revalidate stay in page.tsx, untouched.
// Structured data: breadcrumb + Service JSON-LD (areaServed: Lahore, no
// LocalBusiness -- there is no Lahore office, per the copy file's own
// schema line) plus <FaqSchema>. Every FAQ answer below is rendered in
// the HTML (hidden via max-height, never unmounted) and the FAQS array
// feeding FaqSchema is the same array the markup maps over, so the
// schema and the visible text can never drift apart.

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
          <div className={s.in}>
            <div className={s.pinline}></div>
            <span className={s['badge-pill']} data-rise="kicker">100+ Lahore businesses work with MatjarX</span>
            <span className={s.kicker} data-rise="kicker">Lahore</span>
            <h1 data-rise="h1">Website design and development in Lahore, live in 7 business days</h1>
            <p className={s.lead} data-rise="lead">Lahore runs on trade: textiles, wholesale, retail and a packed restaurant scene. Your website needs to work the way Lahore buyers and customers actually do business, not read like a template with the city name swapped in. One team builds your site, runs its SEO and manages its marketing, and you&apos;re live in 7 business days.</p>
            <div className={s.ctas} data-rise="ctas">
              <a className={shared.btn} style={{ background: 'var(--navy, #003366)', color: '#fff' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">See pricing plans</a>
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
            <div className={s['offer-row']}>
              <div className={s.offer} data-reveal="up">
                <span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 5h16v11H4V5Zm4 15h8M12 16v4" /></svg></span>
                <div className={s.body}>
                  <h3>Website design &amp; development in Lahore</h3>
                  <p>Lahore&apos;s economy runs on three different kinds of business, and each needs a different kind of website: a fabric wholesaler in Azam Cloth Market needs a catalogue buyers can browse by category, a clinic in Model Town needs appointment booking, a Gulberg services office needs a page that reads as established and reachable. We design around what your business actually sells, not a fixed template.</p>
                  <p>Hire a web development company in Lahore and the website is usually quoted as a one-off project, with hosting and changes billed separately afterwards. With us it&apos;s one monthly plan: design, hosting, SEO and changes included.</p>
                </div>
              </div>
              <div className={s.offer} data-reveal="up">
                <span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM16 16l4.5 4.5" /></svg></span>
                <div className={s.body}>
                  <h3>SEO company in Lahore</h3>
                  <p>As an SEO company in Lahore, we don&apos;t stop at a national keyword list. We get your site showing up for what your customers actually type, like &quot;textile wholesaler Lahore&quot; or &quot;clinic near me Model Town&quot;. Local SEO, Google Business Profile management and ongoing content come built into Growth and Platinum, run by the team that built your site.</p>
                </div>
              </div>
              <div className={s.offer} data-reveal="up">
                <span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 20V6M4 6l7 4 9-5v9l-9 5-7-4Z" /></svg></span>
                <div className={s.body}>
                  <h3>Digital marketing agency in Lahore</h3>
                  <p>As a digital marketing agency in Lahore, we market B2B wholesale enquiries and consumer retail traffic differently, because they&apos;re two very different kinds of buyer. On Growth, the team that knows your site and your SEO plans your marketing with you. On Platinum, the same team creates 20 social media posts a month and runs an ad campaign for you. There&apos;s no separate vendor working from a brief.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className={shared.wrap} data-tone="#F8EDE3">
          <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>02</span>Which do you need</span><h2>Software house in Lahore or a website company?</h2></div>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: '#6b4a42', maxWidth: '70ch', margin: '0 auto 16px', textAlign: 'center' }}>A software house in Lahore typically builds custom software, apps and complex systems. Most Lahore businesses searching for one actually need a professional business website or online store, not bespoke software, and a done-for-you website company gets there faster, at a clearer cost.</p>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, color: '#6b4a42', maxWidth: '70ch', margin: '0 auto', textAlign: 'center' }}>If your business genuinely needs custom functionality, we scope it separately, the same as any proper software house would. Examples: an inventory system for a wholesale operation, a booking platform, or a client portal. We build on WordPress, Shopify or our own MatjarX platform (early access), whichever fits your business.</p>
        </div>

        <section style={{ paddingTop: 58 }} data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>03</span>Pricing</span><h2>What does this cost in Lahore?</h2></div>
            <div className={s['pricing-grid']}>
              <div className={s.plan} data-reveal="up"><h3>Launch</h3><div className={s.price}>Rs. 4,500<span style={{ fontSize: 11, fontWeight: 400 }}>/mo + 22,500 setup</span></div><ul><li>Up to 10 pages</li><li>1 email inbox</li><li>Business website or online store, hosting and support</li></ul></div>
              <div className={s.plan} data-reveal="up"><h3>Boost</h3><div className={s.price}>Rs. 15,600<span style={{ fontSize: 11, fontWeight: 400 }}>/mo + 22,500 setup</span></div><ul><li>Up to 30 pages</li><li>Advanced SEO, unlimited edits</li><li>1 blog post a month</li></ul></div>
              <div className={`${s.plan} ${s.hi}`} data-reveal="up"><span className={s.badge}>Most popular</span><h3>Growth</h3><div className={s.price}>Rs. 27,000<span style={{ fontSize: 11, fontWeight: 400 }}>/mo + 22,500 setup</span></div><ul><li>50–100 pages</li><li>3 blog posts, 10 backlinks a month</li><li>Dedicated growth team, phone support</li></ul></div>
              <div className={s.plan} data-reveal="up"><h3>Platinum</h3><div className={s.price}>Rs. 55,000<span style={{ fontSize: 11, fontWeight: 400 }}>/mo + 140,000 setup</span></div><ul><li>Unlimited pages</li><li>10 blog posts, 20 social posts a month</li><li>1 ad campaign managed monthly (spend under Rs. 50,000, paid by you to the platform)</li></ul></div>
            </div>
            <p style={{ margin: '16px auto 0', fontSize: 13.5, color: '#6b4a42' }}>Launch, Boost and Growth go live in 7 business days; Platinum in up to 10. You pay 0% fees on sales, which matters for Lahore stores selling online. Your domain is registered in your name and paid directly to the registrar. Published agency packages in Pakistan run from about PKR 49,000 to 280,000+ (checked Oct 2026; see our <a href="https://matjarx.com/blogs/website-price-in-pakistan" target="_blank" rel="noopener" style={{ color: '#8C2F39', fontWeight: 700 }}>website price guide</a>), usually before hosting and changes. Not sure which plan fits your business? <a href="https://wa.me/923033720953" target="_blank" rel="noopener" style={{ color: '#1da851', fontWeight: 700 }}>Ask us on WhatsApp →</a></p>
          </div>
        </section>

        <section data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>04</span>By trade</span><h2>Lahore by trade</h2></div>
            <div className={s['industry-grid']}>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 9l9-6 9 6v11H3V9Zm5 11v-6h8v6" /></svg></span><h4>Fabric &amp; textiles</h4><p>Azam Cloth Market and Anarkali wholesalers need catalogues built for bulk buyers, not a consumer storefront.</p></div>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 5h16v11H4V5Zm4 15h8M12 16v4" /></svg></span><h4>Services &amp; offices</h4><p>Gulberg and DHA businesses need a site that reads as established, with clear service pages and real contact options.</p></div>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></svg></span><h4>Clinics</h4><p>Model Town and Johar Town practices need appointment booking and a Google Business Profile that actually ranks locally.</p></div>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="m8 9-5 3 5 3M16 9l5 3-5 3M13 5l-2 14" /></svg></span><h4>B2B &amp; wholesale</h4><p>Bulk enquiry forms and category-based catalogues, built for buyers sourcing by volume, not browsing casually.</p></div>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 7H6" /><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></svg></span><h4>Restaurants</h4><p>The MM Alam Road and Gulberg food scene is crowded. A restaurant site needs an online menu, delivery links and reviews that actually show up in &quot;restaurant near me&quot; searches.</p></div>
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
            <div className={s['result-card']} data-reveal="up">
              <p style={{ fontSize: 13, fontWeight: 700, color: '#8C2F39', textTransform: 'uppercase', letterSpacing: '.6px', marginBottom: 10 }}>One client, 90 days</p>
              <div className={s['stat-tiles']}>
                <div className={s['stat-tile']}><b>Rs 537K</b><span>organic sales, 19 orders</span></div>
                <div className={s['stat-tile']}><b>900+</b><span>keywords ranking</span></div>
                <div className={s['stat-tile']}><b>17.4K</b><span>impressions</span></div>
                <div className={s['stat-tile']}><b>2.08K</b><span>clicks</span></div>
                <div className={s['stat-tile']}><b>12%</b><span>click-through rate</span></div>
              </div>
              <p style={{ fontSize: 14, color: '#6b4a42', margin: '14px 0' }}>We built the website for Maqe Beauty (<a href="https://maqebeauty.pk" target="_blank" rel="noopener" style={{ color: '#8C2F39', fontWeight: 700 }}>maqebeauty.pk</a>). See the live site for yourself.</p>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#8C2F39', textTransform: 'uppercase', letterSpacing: '.6px' }}>Reviews of our team from international clients (Clutch)</span>
              <blockquote style={{ background: 'var(--cream2)', borderRadius: 14, padding: '16px 18px', margin: '10px 0 0', fontSize: 14, lineHeight: 1.6, color: '#6b4a42' }}>
                &ldquo;We were impressed with their work ethics, honesty, and professionalism.&rdquo;
                <footer style={{ marginTop: 10, fontSize: 13, fontWeight: 700, color: 'var(--deep)', fontStyle: 'normal' }}>— Steve Smith, Co-Founder &amp; CEO, Watkins Home Goods (e-commerce, Texas)</footer>
              </blockquote>
            </div>
          </div>
        </section>

        <section data-tone="#F8EDE3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>07</span>Questions</span><h2>Frequently asked questions</h2></div>
            <div className={s['two-col']}>
              <div className={s.panel} data-reveal="up">
                <h3 style={{ fontFamily: 'var(--rdx-display)', marginBottom: 16, fontSize: 18, color: 'var(--deep)' }}>How to choose a web design provider in Lahore</h3>
                <ul className={s.checklist}>
                  <li><Check />Open three live websites they built on your phone, ideally for a business like yours in Lahore.</li>
                  <li><Check />If you sell wholesale, ask to see a catalogue or bulk-enquiry site, not just a shop.</li>
                  <li><Check />Ask for one real result with numbers and dates.</li>
                  <li><Check />Keep the domain registered in your own name, and get a written scope.</li>
                </ul>
              </div>
              <div className={s.panel} data-reveal="up">
                <h3 style={{ fontFamily: 'var(--rdx-display)', marginBottom: 6, fontSize: 18, color: 'var(--deep)' }}>Frequently asked questions</h3>
                <div className={s.faq} data-faq>
                  {FAQS.map((f, i) => (
                    <div key={f.question} className={s['faq-item']} data-faq-item data-open={i === 0 ? 'true' : 'false'}>
                      <button type="button">{f.question}<svg className={s.chev} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg></button>
                      <div className={s.a}><p>{f.answer}</p></div>
                    </div>
                  ))}
                </div>
                <p style={{ marginTop: 14, fontSize: 13, color: '#6b4a42' }}>Still have questions? <a href="https://wa.me/923033720953" target="_blank" rel="noopener" style={{ color: '#1da851', fontWeight: 700 }}>Chat with us on WhatsApp →</a></p>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#8C2F39">
          <div className={shared.wrap}>
            <div className={s.closing}>
              <h2>Ready to sell more in Lahore, online?</h2>
              <p>Our team has 7+ years of experience and has built 70,000+ websites, first under our US brand and now in Pakistan.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                <a className={`${shared['cta-orb']} ${shared['is-pale']}`} style={{ color: 'var(--deep)' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">
                  <span className={shared['cta-orb-c']}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                  <span className={shared['cta-orb-t']}>Get your website in 7 days</span>
                </a>
                <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
              </div>
              <p style={{ marginTop: 4, fontSize: 13, color: 'rgba(255,255,255,.8)' }}>
                <a href="https://matjarx.com/pricing" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Pricing</a> · <a href="https://matjarx.com/done-for-you-website" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Done-for-you website</a> · <a href="https://matjarx.com/local-national-and-global-seo" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>SEO services</a> · <a href="https://matjarx.com/growth-marketing-service" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Growth marketing</a> · <a href="https://matjarx.com/website-examples" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Website examples</a> · <a href="https://matjarx.com/blogs/website-price-in-pakistan" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Website price guide</a> · <a href="https://matjarx.com/blogs/best-software-houses-in-lahore" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Best software houses in Lahore</a> · <a href="https://matjarx.com/website-design-gujranwala" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Nearby: Website design in Gujranwala</a>
              </p>
            </div>
          </div>
        </section>

      </div>
    </SiteChrome>
  )
}
