'use client'

// Website design Karachi page (Dec 2026 v2 redesign) -- solid-navy hero,
// floating office strip, numbered sections, matching the approved Design
// canvas at https://claude.ai/artifact/8jjq894oNdJiZUjoeaNKJ5
// (Karachi.dc.html / KarachiPhone.dc.html -- the two artboards are the
// same markup, responsive purely via the 1099px/699px breakpoints in
// karachi.module.css, so there is no separate mobile component here).
// Copy, links and stats carried over unchanged from the prior version
// (ported from an earlier approved artifact preview) -- this pass is a
// visual restyle to the new canvas, not a content rewrite.
//
// generateMetadata/canonical/robots/revalidate stay in page.tsx, untouched.
// Structured data: breadcrumb + Service JSON-LD (same shape LocationContent.tsx
// emits for the template this page used to render) plus <FaqSchema>.

import Image from 'next/image'
import SiteChrome from '@/components/SiteChrome'
import FaqSchema from '@/components/FaqSchema'
import { breadcrumbJsonLd, ORGANIZATION_ID } from '@/lib/schema'
import { escapeScriptHtml } from '@/lib/safe-script'
import { routes } from '@/lib/routes'
import { getVideoByNumber } from '@/lib/videos-data'
import VideoEmbedSection from '@/components/videos/VideoEmbedSection'
import SingleVideoSchema from '@/components/videos/SingleVideoSchema'
import RedesignMotion from './RedesignMotion'
import s from './karachi.module.css'
import shared from './redesign-shared.module.css'

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12 5 5L19 7" /></svg>
)

const ROOT_ID = 'page-karachi-redesign'
const KARACHI_VIDEO = getVideoByNumber(15)

const FAQS = [
  { question: 'How much does a website cost in Karachi?', answer: 'Plans start at Rs. 4,500/month plus a Rs. 22,500 setup fee. Higher plans add more pages, deeper SEO and, on Platinum, social media and ads management.' },
  { question: 'How long does it take?', answer: '7 business days once your details and content are ready. Custom functionality is scoped and timed separately.' },
  { question: 'Do I need a separate SEO company?', answer: "Not necessarily — Growth and Platinum include full SEO from the same team that builds your site, so there's no translation gap between the two." },
  { question: 'Can MatjarX handle custom functionality, not just a standard website?', answer: 'Yes — custom requirements (booking systems, integrations, portals) are scoped separately based on what your business actually needs, rather than forced into a generic template.' },
  { question: 'Does MatjarX serve specific areas of Karachi, or the whole city?', answer: 'The whole city — our process works the same regardless of which area of Karachi your business operates in, from Zainab Market to SITE.' },
  { question: 'Can I meet you in person?', answer: 'Yes. Our sales team can meet you at your shop, office or factory anywhere in Karachi. Message us on WhatsApp or call +92 303 372 0953 to set a time. Our office is in Zamzama, Clifton, open Monday to Saturday, 10am to 8pm. WhatsApp and phone are open 24/7.' },
  { question: 'Do you build on Shopify or WordPress?', answer: "Yes. We build on WordPress, Shopify or our own MatjarX platform (early access). On Shopify, you pay Shopify's plan, apps and fees separately." },
  { question: 'Can you migrate my existing website?', answer: "Yes. Migration is included in your setup fee. We rebuild your site on a test link within 7 business days — every page, with content refreshed around your target keywords, plus your images, blog posts, products, and customer and order data. We set up redirects from your old URLs so you don't lose your existing search rankings, and switch over on your quietest traffic day, with 24–48 hours of downtime. You can keep your current email provider throughout." },
]

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Website Design Karachi',
  serviceType: 'Website design and development',
  url: 'https://matjarx.com' + routes.location('karachi'),
  provider: {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'MatjarX',
    url: 'https://matjarx.com/',
  },
  areaServed: {
    '@type': 'City',
    name: 'Karachi',
    containedInPlace: { '@type': 'Country', name: 'Pakistan' },
  },
}

export default function KarachiRedesign() {
  return (
    <SiteChrome active="services">
      <div className={s.kr} id={ROOT_ID}>
      <RedesignMotion rootId={ROOT_ID} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(breadcrumbJsonLd([
        ['Home', routes.home],
        ['Locations', routes.locations],
        ['Karachi', routes.location('karachi')],
      ]))) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(serviceJsonLd)) }} />
      <FaqSchema faqs={FAQS} />
      <SingleVideoSchema video={KARACHI_VIDEO} />

        <section className={`${s.hero} ${shared.heroMotion}`} data-hero data-tone="#00264d">
          <div className={s.in}>
            <div className={s.pinline}></div>
            <span className={s['badge-pill']} data-rise="kicker">5,000+ Karachi businesses online with MatjarX</span>
            <span className={s.kicker} data-rise="kicker">Karachi</span>
            <h1 data-rise="h1">Website design and development in Karachi, live in 7 business days</h1>
            <p className={s.lead} data-rise="lead">Design, development, hosting, SEO and marketing — one team, one monthly plan, instead of three separate vendors who&apos;ve never spoken to each other.</p>
            <div className={s.ctas} data-rise="ctas">
              <a className={shared.btn} style={{ background: 'var(--butter, #f4f2ae)', color: '#16210B' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">See pricing plans</a>
              <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
            </div>
            <div className={s.kpis} data-rise="kpis">
              <div className={s.kpi}><b data-count>7 days</b><span>to a live website</span></div>
              <div className={s.kpi}><b data-count>5,000+</b><span>Karachi businesses</span></div>
              <div className={s.kpi}><b>1 team</b><span>site, SEO and marketing</span></div>
              <div className={s.kpi}>
                <b data-count>4.1</b><span>on Trustpilot</span>
                <div className={s.stars} aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" /></svg>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className={shared.wrap} style={{ position: 'relative', zIndex: 3 }}>
          <div className={s['office-strip']}>
            <div className={s['office-card']} data-reveal="up">
              <span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 9l9-6 9 6v11H3V9Zm5 11v-6h8v6" /></svg></span>
              <div><b>Our office</b><p>B6, 4th Street, Zamzama, Clifton, Karachi · Mon–Sat, 10am–8pm</p></div>
              <div><b>WhatsApp and phone 24/7</b><p>+92 303 372 0953</p></div>
              <p className={s.meet}>Prefer to meet in person? Our sales team comes to your shop or office anywhere in Karachi.</p>
            </div>
          </div>
        </div>

        <section className={shared.marq} aria-hidden="true" data-words="Karachi,Launch,Grow,Rank,Sell,Trust"></section>

        <div className={`${shared.wrap} ${s.lift}`} data-tone="#F7EEDD">
          <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>01</span>What we do in Karachi</span><h2>One team for your site, your SEO and your marketing</h2></div>
          <div className={s['offer-row']}>
            <div className={s.offer} data-reveal="up">
              <Image className={s.shot} src="/redesign-2026/offer-design-editor.webp" alt="A website design editor with font and color controls" width={400} height={250} />
              <div className={s.body}><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 5h16v11H4V5Zm4 15h8M12 16v4" /></svg></span><h3>Website design &amp; development in Karachi</h3><p>A complete business website — design, development, hosting, editor training — delivered in 7 business days once your details are provided. Built around how Karachi customers actually pay and search, not a generic template.</p></div>
            </div>
            <div className={s.offer} data-reveal="up">
              <Image className={s.shot} src="/redesign-2026/offer-google-business-profile.webp" alt="A professional business website presented cleanly" width={400} height={250} />
              <div className={s.body}><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM16 16l4.5 4.5" /></svg></span><h3>SEO company in Karachi</h3><p>Local SEO, Google Business Profile management and ongoing content, built into Growth and Platinum. As an SEO company in Karachi, we structure your pages around how Karachi customers actually search, like &quot;restaurant near me&quot; or &quot;salon near me&quot;, in your specific area.</p></div>
            </div>
            <div className={s.offer} data-reveal="up">
              <Image className={s.shot} src="/redesign-2026/offer-social-media-ads.webp" alt="A sponsored social media ad with campaign performance stats" width={400} height={250} />
              <div className={s.body}><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 20V6M4 6l7 4 9-5v9l-9 5-7-4Z" /></svg></span><h3>Digital marketing agency in Karachi</h3><p>Social media and ad campaigns, run by the same team that understands your site and SEO. As a digital marketing agency in Karachi, your web developer and your marketing partner are the same team.</p></div>
            </div>
          </div>
          <p style={{ margin: '18px 2px 0', fontSize: 13.5, color: '#6b584a', maxWidth: '70ch' }}>Need custom functionality — a booking system, a customer portal, deep integrations? We scope that separately, same as any proper software house would.</p>
        </div>

        <div className={shared.wrap} data-tone="#F7EEDD">
          <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>02</span>Which do you need</span><h2>Software house in Karachi or a website company?</h2></div>
          <div className={s['industry-grid']} style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="m8 9-5 3 5 3M16 9l5 3-5 3M13 5l-2 14" /></svg></span><h4>A software house in Karachi</h4><p>Typically builds custom software, apps and complex systems — useful if you need something genuinely bespoke.</p></div>
            <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 5h16v11H4V5Zm4 15h8M12 16v4" /></svg></span><h4>A done-for-you website company</h4><p>Most businesses looking for &quot;website design Karachi&quot; actually need this — faster and more predictable than custom software.</p></div>
          </div>
          <p style={{ marginTop: 16, fontSize: 13.5, lineHeight: 1.6, color: '#6b584a', maxWidth: '70ch' }}>See our comparison of <a href="https://matjarx.com/blogs/best-software-houses-in-karachi" target="_blank" rel="noopener" style={{ color: 'var(--terracotta)', fontWeight: 700 }}>best software houses in Karachi</a> if you&apos;re weighing the two. We also build on Shopify and WordPress where that&apos;s the better fit for your project, alongside our own platform.</p>
        </div>

        <section style={{ paddingTop: 58 }} data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>03</span>Pricing</span><h2>What does this cost in Karachi?</h2></div>
            <div className={s['pricing-grid']}>
              <div className={s.plan} data-reveal="up"><h3>Launch</h3><div className={s.price}>Rs. 4,500<span style={{ fontSize: 11, fontWeight: 400 }}>/mo + 22,500 setup</span></div><ul><li>Up to 10 pages</li><li>Self-edit theme editor</li></ul></div>
              <div className={s.plan} data-reveal="up"><h3>Boost</h3><div className={s.price}>Rs. 15,600<span style={{ fontSize: 11, fontWeight: 400 }}>/mo + 22,500 setup</span></div><ul><li>Up to 30 pages</li><li>Local SEO</li></ul></div>
              <div className={`${s.plan} ${s.hi}`} data-reveal="up"><span className={s.badge}>Most popular</span><h3>Growth</h3><div className={s.price}>Rs. 27,000<span style={{ fontSize: 11, fontWeight: 400 }}>/mo + 22,500 setup</span></div><ul><li>50–100 pages</li><li>Full SEO</li><li>3 blog posts/month</li></ul></div>
              <div className={s.plan} data-reveal="up"><h3>Platinum</h3><div className={s.price}>Rs. 55,000<span style={{ fontSize: 11, fontWeight: 400 }}>/mo + 140,000 setup</span></div><ul><li>Custom, unlimited pages</li><li>20 social posts a month</li><li>1 ad campaign designed and managed monthly (spend under Rs. 50,000, paid by you to the platform)</li></ul></div>
            </div>
            <p style={{ margin: '16px auto 0', fontSize: 13.5, color: '#6b584a' }}>Not sure which plan fits? <a href="https://wa.me/923033720953" target="_blank" rel="noopener" style={{ color: '#1da851', fontWeight: 700, textDecoration: 'none' }}>Ask us on WhatsApp →</a></p>
          </div>
        </section>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>04</span>Why one team</span><h2>Why work with one team instead of three separate vendors</h2></div>
            <div className={s.vs}>
              <div className={`${s.side} ${s.bad}`} data-reveal="up"><h4>Three disconnected relationships</h4><p>A developer builds the site, a separate SEO agency optimizes it without full access or context, and a separate marketing agency runs ads pointing at a site neither of the other two understands deeply. Each handoff is a place for things to fall through.</p></div>
              <div className={`${s.side} ${s.good}`} data-reveal="up"><h4>What one connected team changes</h4><p>When the same team builds your website, manages its SEO, and runs its marketing, there&apos;s no translation gap — the person optimizing your SEO already understands exactly how the site is built, and the person running your ads already knows what the site actually says.</p></div>
            </div>
          </div>
        </section>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>05</span>By industry</span><h2>Websites for Karachi&apos;s industries</h2></div>
            <div className={s['industry-grid']}>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 9l9-6 9 6v11H3V9Zm5 11v-6h8v6" /></svg></span><h4>Zainab Market &amp; Tariq Road retail</h4><p>Product showcase, online store, loyalty features, built for &quot;shop near me&quot; searches in a high-footfall shopping area.</p></div>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 7h18v13H3V7Zm0 0 4-4h10l4 4M8 11h8M8 15h5" /></svg></span><h4>SITE &amp; Korangi textile and B2B</h4><p>Product catalogues, bulk enquiry forms, and pages written for buyers sourcing by category, not just browsing.</p></div>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></svg></span><h4>DHA &amp; Clifton clinics, salons, restaurants</h4><p>Appointment booking, service menus, staff or stylist profiles, and reviews, built for &quot;near me&quot; searches.</p></div>
              <div className={s['industry-card']} data-reveal="up"><span className={s.ix}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 7H6" /><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></svg></span><h4>Online stores anywhere in Karachi</h4><p>COD, courier integration, and JazzCash/Easypaisa checkout built in, not bolted on.</p></div>
            </div>
          </div>
        </section>

        <section data-tone="#F7EEDD">
          <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>06</span>Serving Karachi</span><h2>Every major commercial area</h2></div>
          <div className={s.areas} data-reveal="up">
            <span className={s.chip}>Shahra-e-Faisal</span><span className={s.chip}>Gulshan-e-Iqbal</span><span className={s.chip}>DHA</span><span className={s.chip}>Clifton</span><span className={s.chip}>Gulzar-e-Hijri</span><span className={s.chip}>+ the whole city</span>
          </div>
          <div className={s.areas} style={{ marginTop: 10 }} data-reveal="up">
            <span className={s.chip}>DHA Phase 1–8</span><span className={s.chip}>Zamzama</span><span className={s.chip}>Saddar</span><span className={s.chip}>North Nazimabad</span><span className={s.chip}>Korangi</span><span className={s.chip}>Malir</span><span className={s.chip}>Tariq Road</span><span className={s.chip}>Zainab Market</span><span className={s.chip}>SITE Area</span><span className={s.chip}>Bahadurabad</span><span className={s.chip}>Gulistan-e-Johar</span>
          </div>
          <p style={{ margin: '14px 2px 0', fontSize: 13.5, color: '#6b584a', maxWidth: '70ch' }}>Whether you run a boutique in Zainab Market, a clinic in DHA or a factory in SITE, your site is written for the customers in that specific area. That&apos;s what a good website designer in Karachi should do: write each page for the area your customers are actually in, not swap a neighbourhood name into a template.</p>
        </section>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>07</span>A real result</span><h2>A real Karachi result</h2></div>
            <div className={s['result-card']} data-reveal="up">
              <div className={s['result-img']}><Image src="/redesign-2026/bin-adam-textiles-fabric.webp" alt="Folded shalwar kameez fabric bundles in ten colours, Bin Adam Textiles" width={440} height={440} /></div>
              <div className={s['result-body']}>
                <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#6b584a', marginBottom: 14 }}><strong>Bin Adam Textiles</strong>, a Karachi menswear brand selling men&apos;s shalwar kameez fabric in 10 colours, went live in 7 business days and got its first Google organic order within 40 days. They sell by the palette: one palette is a pack of fabric for 50 suits.</p>
                <blockquote style={{ background: 'var(--cream2)', borderRadius: 14, padding: '16px 18px', margin: 0, fontSize: 14, lineHeight: 1.6, color: '#6b584a' }}>
                  &ldquo;Karachi main, agar apko samajh ke online kaam karwana hai, to MatjarX se behtar koi company nahi hai. Or ye mere 10 saal ka experience bata raha hai. To choose MatjarX for website, socials, and specially SEO and AI for organic growth.&rdquo;
                  <footer style={{ marginTop: 10, fontSize: 13, fontWeight: 700, color: 'var(--deep)', fontStyle: 'normal' }}>— Zohaib Sethia, Bin Adam Textiles, Karachi</footer>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>08</span>Why MatjarX</span><h2>Why MatjarX over other options</h2></div>
            <div className={s.vs}>
              <div className={`${s.side} ${s.bad}`} data-reveal="up"><h4>Other options in the market</h4><p>Published website packages from Pakistani agencies range from about PKR 49,000 to 280,000+ (checked Oct 2026). A self-managed WordPress site carries its own ongoing hosting and plugin costs on top of the build — shared hosting alone runs roughly PKR 3,000–10,000 a year, more for a busier store — and usually needs a developer for changes.</p></div>
              <div className={`${s.side} ${s.good}`} data-reveal="up"><h4>What MatjarX includes</h4><p>Our setup fee is Rs. 22,500 for Launch, Boost and Growth, with hosting, changes and support included in the monthly fee rather than billed separately afterward — one bill, one team, no developer on call. See our <a href="https://matjarx.com/blogs/website-price-in-pakistan" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>website price guide</a> for the full comparison.</p></div>
            </div>
          </div>
        </section>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <VideoEmbedSection
              heading="Our Karachi office"
              title={KARACHI_VIDEO.title}
              url={KARACHI_VIDEO.url}
              caption={KARACHI_VIDEO.body}
            />
          </div>
        </section>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>09</span>Questions</span><h2>Frequently asked questions</h2></div>
            <div className={s['two-col']}>
              <div className={s.panel} data-reveal="up">
                <h3 style={{ fontFamily: 'var(--rdx-display)', marginBottom: 16, fontSize: 18, color: 'var(--deep)' }}>What to check before hiring any Karachi agency</h3>
                <ul className={s.checklist}>
                  <li><Check />Can they show real, live websites?</li>
                  <li><Check />Do you retain ownership of domain and files?</li>
                  <li><Check />Is SEO genuinely understood, or a bolt-on?</li>
                  <li><Check />What happens after launch?</li>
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
                  <div className={s['faq-item']} data-faq-item data-open="false">
                    <button type="button">Can you migrate my existing website?<svg className={s.chev} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg></button>
                    <div className={s.a}><p>Yes. Migration is included in your setup fee. We rebuild your site on a test link within 7 business days — every page, with content refreshed around your target keywords, plus your images, blog posts, products, and customer and order data. We set up redirects from your old URLs so you don&apos;t lose your existing search rankings, and switch over on your quietest traffic day, with 24–48 hours of downtime. You can keep your current email provider throughout.</p></div>
                  </div>
                </div>
                <p style={{ marginTop: 14, fontSize: 13, color: '#6b584a' }}>Still have questions? <a href="https://wa.me/923033720953" target="_blank" rel="noopener" style={{ color: '#1da851', fontWeight: 700 }}>Chat with us on WhatsApp →</a></p>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#B5533C">
          <div className={shared.wrap}>
            <div className={s.closing}>
              <h2>Ready for a site built, managed and marketed by one team?</h2>
              <p>Our team has 7+ years of experience and has built 70,000+ websites, first under our US brand and now in Pakistan.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                <a className={`${shared['cta-orb']} ${shared['is-pale']}`} style={{ color: 'var(--deep)' }} href="https://app.matjarx.com/signup" target="_blank" rel="noopener">
                  <span className={shared['cta-orb-c']}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                  <span className={shared['cta-orb-t']}>Get your website in 7 days</span>
                </a>
                <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
              </div>
              <p style={{ marginTop: 4, fontSize: 13, color: 'rgba(255,255,255,.8)' }}>Want SEO or ads too? <a href="https://matjarx.com/local-national-and-global-seo" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>SEO services</a> · <a href="https://matjarx.com/growth-marketing-service" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Growth marketing</a></p>
            </div>
          </div>
        </section>

      </div>
    </SiteChrome>
  )
}
