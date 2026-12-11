'use client'

// Website design Islamabad page (Dec 2026 redesign, v2 visual restyle).
// Copy, links and stats are the client-approved text from
// website-design-islamabad-FINAL-v3.md (7 Dec 2026), carried over
// unchanged -- this pass restyles the page to match the new Design
// canvas (https://claude.ai/artifact/8jjq894oNdJiZUjoeaNKJ5,
// Islamabad.dc.html / IslamabadPhone.dc.html): light mint-to-white hero
// gradient with dark-ink text, the lead paragraph dropped into a
// full-width row below the stat grid (the canvas's own fix for this
// page's longer lead text), frosted-glass stat cards, numbered section
// eyebrows, and a 5-tile stat dashboard for the case study. It is not a
// content rewrite.
//
// generateMetadata/canonical/robots/revalidate stay in page.tsx, untouched.
// Structured data: breadcrumb + Service JSON-LD (areaServed: Islamabad, no
// LocalBusiness -- there is no Islamabad office, per the copy file's own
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
import s from './islamabad.module.css'
import shared from './redesign-shared.module.css'

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12 5 5L19 7" /></svg>
)

const ROOT_ID = 'page-islamabad-redesign'

const FAQS = [
  { question: 'How much does a website cost in Islamabad?', answer: 'Plans start at Rs. 4,500 a month plus a Rs. 22,500 setup fee, which includes hosting and support; your domain is registered in your name and paid directly to the registrar. Consultants and firms that need more pages and SEO usually choose Growth at Rs. 27,000 a month.' },
  { question: 'Do you build for businesses in Rawalpindi too, or just Islamabad?', answer: 'Both. We treat Islamabad and Rawalpindi as the twin-city market they actually are. Search behaviour and competition differ between the two, so we write for the one your customers are actually in.' },
  { question: 'Can you build a site for a consulting or professional services firm?', answer: "Yes. Professional-services sites get clear credentials, service breakdowns and lead capture, built for how clients actually evaluate a provider. That's a different brief from a consumer storefront, and we treat it that way." },
  { question: 'Do you build real estate listing sites?', answer: 'Yes: property listings, agent profiles and lead capture, built for Bahria Town, DHA Islamabad and Gulberg Greens agents specifically. These need a different structure from a standard business site.' },
  { question: 'Do I need a separate SEO company in Islamabad?', answer: 'On Growth and Platinum, no. Local SEO for Islamabad and Rawalpindi searches is included, from the same team that built your site.' },
  { question: 'How long does it take to launch?', answer: 'Seven business days once your content is ready (Platinum up to 10). For firms that need partner or team profiles, send those early and we’ll keep to the same timeline.' },
  { question: 'Do you have an office in Islamabad?', answer: 'Our office is in Karachi. Islamabad and Rawalpindi clients work with us on WhatsApp and phone, 24/7, and in-person meetings can be arranged on request depending on the project.' },
  { question: 'What if my business needs custom functionality, not just a standard website?', answer: 'Yes, we can build that. A client portal, booking platform or internal tool is scoped separately, so you only pay for what your firm actually needs.' },
]

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Website Design Islamabad',
  serviceType: 'Website design and development',
  url: 'https://matjarx.com' + routes.location('islamabad'),
  provider: {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'MatjarX',
    url: 'https://matjarx.com/',
  },
  areaServed: {
    '@type': 'City',
    name: 'Islamabad',
    containedInPlace: { '@type': 'Country', name: 'Pakistan' },
  },
}

export default function IslamabadRedesign() {
  return (
    <SiteChrome active="services">
      <div className={s.isb} id={ROOT_ID}>
      <RedesignMotion rootId={ROOT_ID} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(breadcrumbJsonLd([
        ['Home', routes.home],
        ['Locations', routes.locations],
        ['Islamabad', routes.location('islamabad')],
      ]))) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(serviceJsonLd)) }} />
      <FaqSchema faqs={FAQS} />

        <section className={`${s.hero} ${shared.heroMotion}`} data-hero data-tone="#122238">
          <div className={s.in}>
            <div className={s.pinline}></div>
            <span className={s['badge-pill']} data-rise="kicker">70+ Islamabad &amp; Rawalpindi businesses work with MatjarX</span>
            <span className={s.kicker} data-rise="kicker">Islamabad</span>
            <h1 data-rise="h1">Website design and development in Islamabad, live in 7 business days</h1>
            <div className={s.kpis} data-rise="kpis">
              <div className={s.kpi}><b data-count>7 days</b><span>to launch</span></div>
              <div className={s.kpi}><b data-count>70+</b><span>Islamabad &amp; Rawalpindi businesses</span></div>
              <div className={s.kpi}><b>0%</b><span>fees on sales</span></div>
              <div className={s.kpi}><b>24/7</b><span>WhatsApp &amp; phone</span></div>
            </div>
            <div className={s.lrow} data-rise="lead">
              <p className={s.lead}>Islamabad and Rawalpindi behave like two different markets under one metro area: consultants and corporates in Blue Area and F-7, real estate in Bahria and DHA, a different pace entirely in Saddar Rawalpindi. Your website needs to read as credible to whichever of those audiences you&apos;re actually serving, whether you&apos;re in Islamabad or Rawalpindi. One team builds your site, runs its SEO and manages its marketing, and you&apos;re live in 7 business days.</p>
              <div className={s.ctas} data-rise="ctas">
                <a className={shared.btn} style={{ background: 'var(--navy, #003366)', color: '#fff' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">See pricing plans</a>
                <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
              </div>
              <p className={s['hero-note']} data-rise="report">Concierge replies within 30 minutes (Mon–Fri, 10am–8pm).</p>
            </div>
          </div>
        </section>

        <section className={shared.marq} aria-hidden="true" data-words="Islamabad,Launch,Grow,Rank,Sell,Trust"></section>

        <section style={{ paddingTop: 58 }} data-tone="#EEF3F2">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>01</span>Built for a twin-city market</span><h2>Built for a twin-city professional market</h2></div>
            <div className={s['offer-row']}>
              <div className={s.offer} data-reveal="up">
                <span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 5h16v11H4V5Zm4 15h8M12 16v4" /></svg></span>
                <div className={s.body}>
                  <h3>Website design &amp; development in Islamabad</h3>
                  <p>A consultant&apos;s site in Blue Area and a real estate office in Bahria Town need different things from the same build. The consultant&apos;s site needs to read as credible and expert; the real estate site needs listings, agent profiles and lead capture. We design around what your business actually does, not a fixed template.</p>
                  <p>Website development in Islamabad means more than a page that loads. Professional-services clients judge a provider before they call, so your site needs clear credentials, real contact options and answers to their questions.</p>
                </div>
              </div>
              <div className={s.offer} data-reveal="up">
                <span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM16 16l4.5 4.5" /></svg></span>
                <div className={s.body}>
                  <h3>SEO company in Islamabad</h3>
                  <p>As an SEO company in Islamabad, we treat &quot;tax consultant Islamabad&quot; and &quot;property dealer Bahria Town&quot; as completely different searches, because they are. Local SEO and Google Business Profile management come built into Growth and Platinum, run by the team that built your site.</p>
                </div>
              </div>
              <div className={s.offer} data-reveal="up">
                <span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 20V6M4 6l7 4 9-5v9l-9 5-7-4Z" /></svg></span>
                <div className={s.body}>
                  <h3>Digital marketing agency in Islamabad</h3>
                  <p>As a digital marketing agency in Islamabad, we run B2B consulting campaigns and consumer real estate campaigns differently, because their sales cycles are nothing alike. On Growth, the team that knows your site and your SEO plans your marketing with you. On Platinum, the same team creates 20 social media posts a month and runs an ad campaign for you.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className={shared.wrap} data-tone="#EEF3F2">
          <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>02</span>Which do you need</span><h2>Software house vs. website company</h2></div>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: '#4C6460', maxWidth: '70ch', margin: '0 auto 16px', textAlign: 'center' }}>A software house in Islamabad typically builds custom software, apps and complex systems. That&apos;s a real option if your business genuinely needs something bespoke. Most businesses searching for one actually need a professional business website, not custom software, and a done-for-you website company gets there faster and at a clearer cost.</p>
          <p style={{ fontSize: 13.5, lineHeight: 1.6, color: '#4C6460', maxWidth: '70ch', margin: '0 auto', textAlign: 'center' }}>If you need something truly custom, like a client portal, booking platform or internal tool, we scope it separately, the way any good web design company in Islamabad should. We build on WordPress, Shopify or our own MatjarX platform (early access), whichever fits your business.</p>
        </div>

        <section style={{ paddingTop: 58 }} data-tone="#EEF3F2">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>03</span>Pricing</span><h2>What does this cost in Islamabad?</h2></div>
            <div className={s['pricing-grid']}>
              <div className={s.plan} data-reveal="up"><h3>Launch</h3><div className={s.price}>Rs. 4,500<span style={{ fontSize: 11, fontWeight: 400 }}>/mo + 22,500 setup</span></div><ul><li>Up to 10 pages</li><li>1 email inbox</li><li>Business website or online store, hosting and support</li></ul></div>
              <div className={s.plan} data-reveal="up"><h3>Boost</h3><div className={s.price}>Rs. 15,600<span style={{ fontSize: 11, fontWeight: 400 }}>/mo + 22,500 setup</span></div><ul><li>Up to 30 pages</li><li>Advanced SEO, unlimited edits</li><li>1 blog post a month, 1 report call a month</li></ul></div>
              <div className={`${s.plan} ${s.hi}`} data-reveal="up"><span className={s.badge}>Most popular</span><h3>Growth</h3><div className={s.price}>Rs. 27,000<span style={{ fontSize: 11, fontWeight: 400 }}>/mo + 22,500 setup</span></div><ul><li>50–100 pages</li><li>3 blog posts, 10 backlinks a month</li><li>Dedicated growth team, phone support</li></ul></div>
              <div className={s.plan} data-reveal="up"><h3>Platinum</h3><div className={s.price}>Rs. 55,000<span style={{ fontSize: 11, fontWeight: 400 }}>/mo + 140,000 setup</span></div><ul><li>Unlimited pages</li><li>10 blog posts, 20 social posts a month</li><li>1 ad campaign managed monthly (spend under Rs. 50,000, paid by you to the platform)</li></ul></div>
            </div>
            <p style={{ margin: '16px auto 0', fontSize: 13.5, color: '#4C6460' }}>Launch, Boost and Growth go live in 7 business days, and Platinum in up to 10, so you&apos;re not waiting on a project timeline. Agency packages in Pakistan are published at about PKR 49,000 to 280,000+ (checked Oct 2026; see our <a href="https://matjarx.com/blogs/website-price-in-pakistan" target="_blank" rel="noopener" style={{ color: '#0E2A4A', fontWeight: 700 }}>website price guide</a>). Our setup fee is Rs. 22,500, with hosting and updates in the monthly plan. Your domain is registered in your name and paid directly to the registrar. Not sure which plan fits? <a href="https://wa.me/923033720953" target="_blank" rel="noopener" style={{ color: '#1da851', fontWeight: 700 }}>Ask us on WhatsApp →</a></p>
          </div>
        </section>

        <section data-tone="#EEF3F2">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>04</span>By sector</span><h2>Islamabad and Rawalpindi by sector</h2></div>
            <div className={s['industry-grid']}>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 5h16v11H4V5Zm4 15h8M12 16v4" /></svg></span><h4>Professional services, consultants, lawyers and CPAs</h4><p>Blue Area, F-6 and F-7 firms need a site that reads as credible before a client ever calls: clear credentials, service breakdowns, and an easy way to get in touch.</p></div>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="m8 9-5 3 5 3M16 9l5 3-5 3M13 5l-2 14" /></svg></span><h4>Corporate and B2B</h4><p>Companies with a head-office presence in Islamabad need a site built for referrals and procurement research, not casual browsing.</p></div>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 9l9-6 9 6v11H3V9Zm5 11v-6h8v6" /></svg></span><h4>Real estate</h4><p>Bahria Town, DHA Islamabad and Gulberg Greens agents need property listings, agent profiles and lead capture built to convert serious enquiries.</p></div>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 7H6" /><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></svg></span><h4>Restaurants</h4><p>An online menu, delivery links and reviews that show up in &quot;restaurant near me&quot; searches, whichever side of the city you&apos;re on.</p></div>
            </div>
            <p style={{ margin: '16px 2px 0', fontSize: 13.5, color: '#4C6460', maxWidth: '70ch' }}>The twin-city dynamic: a business in Saddar Rawalpindi faces different competition and search behaviour than one in F-7, even though they&apos;re minutes apart. We build for the market you&apos;re actually in, not a generic &quot;Islamabad&quot; paragraph that ignores Rawalpindi entirely.</p>
          </div>
        </section>

        <section data-tone="#EEF3F2">
          <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>05</span>Serving Islamabad &amp; Rawalpindi</span><h2>Areas we serve</h2></div>
          <div className={s.areas} data-reveal="up">
            <span className={s.chip}>Blue Area</span><span className={s.chip}>F-6</span><span className={s.chip}>F-7</span><span className={s.chip}>F-10</span><span className={s.chip}>F-11</span><span className={s.chip}>G-9</span><span className={s.chip}>I-8</span><span className={s.chip}>Bahria Town</span><span className={s.chip}>DHA Islamabad</span><span className={s.chip}>Gulberg Greens</span><span className={s.chip}>Saddar Rawalpindi</span><span className={s.chip}>Bahria Phase 4</span><span className={s.chip}>Chaklala</span><span className={s.chip}>Satellite Town</span>
          </div>
          <p style={{ margin: '14px 2px 0', fontSize: 13.5, color: '#4C6460', maxWidth: '70ch', textAlign: 'center' }}>A web developer in Islamabad who understands this twin-city split writes for the market you&apos;re actually in.</p>
        </section>

        <section data-tone="#EEF3F2">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>06</span>A real result</span><h2>A real result, and a real review</h2></div>
            <div className={s['result-card']} data-reveal="up">
              <p style={{ fontSize: 13, fontWeight: 700, color: '#4C6460', marginBottom: 14 }}>One client, 90 days</p>
              <div className={s['stat-tiles']}>
                <div className={s['stat-tile']}><b>Rs 537K</b><span>organic sales, 19 orders</span></div>
                <div className={s['stat-tile']}><b>900+</b><span>keywords ranking</span></div>
                <div className={s['stat-tile']}><b>17.4K</b><span>impressions</span></div>
                <div className={s['stat-tile']}><b>2.08K</b><span>clicks</span></div>
                <div className={s['stat-tile']}><b>12%</b><span>average CTR</span></div>
              </div>
              <blockquote style={{ background: 'var(--cream2)', borderRadius: 14, padding: '16px 18px', margin: '14px 0', fontSize: 14, lineHeight: 1.6, color: '#4C6460' }}>
                &ldquo;Quotes from agencies here were in the hundreds of thousands. MatjarX delivered in a week for a fraction, and the quality held up.&rdquo;
                <footer style={{ marginTop: 10, fontSize: 13, fontWeight: 700, color: 'var(--deep)', fontStyle: 'normal' }}>— Saeed Ahmed, Caterer, Islamabad</footer>
              </blockquote>
              <p style={{ fontSize: 14, color: '#4C6460' }}>We also built the website for Fivi Communication in Islamabad (<a href="https://fivicomm.com" target="_blank" rel="noopener" style={{ color: '#0E2A4A', fontWeight: 700 }}>fivicomm.com</a>). See the live site for yourself.</p>
            </div>
          </div>
        </section>

        <section data-tone="#EEF3F2">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>07</span>Questions</span><h2>Questions, answered</h2></div>
            <div className={s['two-col']}>
              <div className={s.panel} data-reveal="up">
                <h3 style={{ fontFamily: 'var(--rdx-display)', marginBottom: 16, fontSize: 18, color: 'var(--deep)' }}>How to choose a web design provider in Islamabad</h3>
                <ul className={s.checklist}>
                  <li><Check />For a professional-services firm, look at how their past sites present credentials and services, not just how they look.</li>
                  <li><Check />Ask whether they&apos;ll write for Islamabad, Rawalpindi or both. Search behaviour differs between the two.</li>
                  <li><Check />Ask for one real result with numbers and dates.</li>
                  <li><Check />Make sure you own the domain and files, and that the scope is in writing.</li>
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
                <p style={{ marginTop: 14, fontSize: 13, color: '#4C6460' }}>Still have questions? <a href="https://wa.me/923033720953" target="_blank" rel="noopener" style={{ color: '#1da851', fontWeight: 700 }}>Chat with us on WhatsApp →</a></p>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#0E2A4A">
          <div className={shared.wrap}>
            <div className={s.closing}>
              <h2>Ready for a site that wins clients in Islamabad and Rawalpindi?</h2>
              <p>Our team has 7+ years of experience and has built 70,000+ websites, first under our US brand and now in Pakistan.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                <a className={`${shared['cta-orb']} ${shared['is-navy']}`} href="https://matjarx.com/pricing" target="_blank" rel="noopener">
                  <span className={shared['cta-orb-c']}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                  <span className={shared['cta-orb-t']}>Get your website in 7 days</span>
                </a>
                <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
              </div>
              <p style={{ marginTop: 4, fontSize: 13, color: 'rgba(255,255,255,.8)' }}>
                <a href="https://matjarx.com/pricing" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Pricing</a> · <a href="https://matjarx.com/done-for-you-website" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Done-for-you website</a> · <a href="https://matjarx.com/local-national-and-global-seo" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>SEO services</a> · <a href="https://matjarx.com/growth-marketing-service" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Growth marketing</a> · <a href="https://matjarx.com/website-examples" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Website examples</a> · <a href="https://matjarx.com/blogs/website-price-in-pakistan" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Website price guide</a> · <a href="https://matjarx.com/blogs/best-software-houses-in-islamabad" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Best software houses in Islamabad</a> · <a href="https://matjarx.com/website-design-rawalpindi" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Nearby: Website design in Rawalpindi</a>
              </p>
            </div>
          </div>
        </section>

      </div>
    </SiteChrome>
  )
}
