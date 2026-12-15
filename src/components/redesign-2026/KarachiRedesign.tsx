'use client'

// Website design Karachi page (Dec 2026 v3 rebuild) -- rebuilt directly from
// the recovered Karachi.dc.html canvas source (the original approved Design
// canvas at https://claude.ai/artifact/8jjq894oNdJiZUjoeaNKJ5) after a
// container loss wiped the first full rebuild before it could be committed.
// Copy is unchanged from the prior version where it already matched the
// source; this pass fixes structure/colour/image bugs found against the
// real canvas: Boost (not Growth) is the highlighted pricing tier, the
// office/address panel is a compact card floating over the hero photo
// (not a full-width 3-column row), the hero has a real bottom-anchored
// photo, offer cards carry real photos with a numbered badge, there's a
// distinct dark CTA banner, a "why one team" illustrated diagram, a dark
// "Serving Karachi" dashboard panel with a nested office-pin card, a Bin
// Adam Textiles photo/swatch/timeline result card, and a native-details
// FAQ accordion. (The canvas's second, butter-yellow closing band is the
// sitewide pre-footer CTA SiteFooter already renders on every page -- not
// duplicated here.)
//
// generateMetadata/canonical/robots/revalidate stay in page.tsx, untouched.
// Structured data: breadcrumb + Service JSON-LD + <FaqSchema>.

import Image from 'next/image'
import SiteChrome from '@/components/SiteChrome'
import FaqSchema from '@/components/FaqSchema'
import { breadcrumbJsonLd, ORGANIZATION_ID } from '@/lib/schema'
import { escapeScriptHtml } from '@/lib/safe-script'
import { routes } from '@/lib/routes'
import RedesignMotion from './RedesignMotion'
import s from './karachi.module.css'
import shared from './redesign-shared.module.css'

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12 5 5L19 7" /></svg>
)
const Star = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" /></svg>
)
const Pin = ({ color = '#fff' }: { color?: string }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></svg>
)

const ROOT_ID = 'page-karachi-redesign'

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

const SWATCHES = ['#efe7d6', '#d9c4a3', '#8a8f6a', '#2f3d5c', '#22252b', '#8fa3b8', '#6e5b4f', '#6b2433', '#5f6673', '#b9b3a6']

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

        <section className={`${s.hero} ${shared.heroMotion}`} data-hero data-tone="#00264d">
          <div className={s.heroBg}><Image src="/redesign-2026/karachi-hero-skyline.jpg" alt="Karachi skyline" fill sizes="100vw" priority /></div>
          <div className={s.heroShade} aria-hidden="true" />
          <div className={s.in}>
            <div>
              <span className={s['badge-pill']} data-rise="kicker"><b>5,000+</b>Karachi businesses online with MatjarX</span>
              <span className={s.kicker} data-rise="kicker">Karachi</span>
              <h1 data-rise="h1">Website design and development in Karachi, <em>live in 7 business days</em></h1>
              <p className={s.lead} data-rise="lead">Design, development, hosting, SEO and marketing — one team, one monthly plan, instead of three separate vendors who&apos;ve never spoken to each other.</p>
              <div className={s.ctas} data-rise="ctas">
                <a className={`${shared.btn} ${shared['btn-primary']} ${s.btnKr}`} href="https://matjarx.com/pricing" target="_blank" rel="noopener">See pricing plans</a>
                <a className={`${shared.btn} ${s.btnKr}`} style={{ background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,.55)' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
              </div>
            </div>
            <div className={s.kstats} data-rise="kpis">
              <div className={s.ks}><b data-count>7 days</b><span>to a live website</span></div>
              <div className={s.ks}><b data-count>5,000+</b><span>Karachi businesses</span></div>
              <div className={s.ks}><b>1 team</b><span>site, SEO and marketing</span></div>
              <div className={s.ks}>
                <b data-count>4.1</b><span>on Trustpilot</span>
                <div className={s.stars} aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <Star key={i} />)}</div>
              </div>
            </div>
          </div>
        </section>

        <div className={shared.wrap} style={{ position: 'relative', zIndex: 3 }}>
          <div className={s.office} data-reveal="up">
            <span className={s.oi}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 9l9-6 9 6v11H3V9Zm5 11v-6h8v6" /></svg></span>
            <div>
              <span className={s.ot}>Our office</span>
              <span className={s.oa}>B6, 4th Street, Zamzama, Clifton, Karachi</span>
              <div className={s.om}>
                <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>Mon–Sat, 10am–8pm</span>
                <span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>WhatsApp and phone 24/7: +92 303 372 0953</span>
              </div>
            </div>
            <div className={s.op2}><small>Prefer to meet in person?</small>Our sales team comes to your shop or office anywhere in Karachi.</div>
          </div>
        </div>

        <section className={shared.marq} aria-hidden="true" data-words="Karachi,Launch,Grow,Rank,Sell,Trust"></section>

        <div className={`${shared.wrap} ${s.lift}`} data-tone="#F7EEDD">
          <div className={`${s['sec-head']} ${s.secHeadRow}`} data-reveal="up">
            <div><span className={s.eyebrow}><span className={s.num}>01</span>What we do in Karachi</span><h2>One team for your site, <em>your SEO and your marketing</em></h2></div>
            <p className={s.secHeadNote}>Built around how Karachi customers actually pay and search, not a generic template.</p>
          </div>
          <div className={shared.svGrid}>
            <div className={shared.svCard} data-reveal="up">
              <div className={shared.svImgWrap}><Image src="/redesign-2026/offer-design-real.jpg" alt="A website design editor with font and color controls" fill sizes="(max-width: 900px) 100vw, 33vw" /><span className={shared.svBadge} style={{ color: 'var(--navy)' }}>01</span></div>
              <div className={shared.svBody}><h3>Website design &amp; development in Karachi</h3><p>A complete business website — design, development, hosting, editor training — delivered in 7 business days once your details are provided. Built around how Karachi customers actually pay and search, not a generic template.</p><span className={shared.svTag} style={{ color: 'var(--terracotta)' }}>Every plan</span></div>
            </div>
            <div className={shared.svCard} data-reveal="up">
              <div className={shared.svImgWrap}><Image src="/redesign-2026/offer-seo-real.jpg" alt="A professional business website presented cleanly" fill sizes="(max-width: 900px) 100vw, 33vw" /><span className={shared.svBadge} style={{ color: 'var(--navy)' }}>02</span></div>
              <div className={shared.svBody}><h3>SEO company in Karachi</h3><p>Local SEO, Google Business Profile management and ongoing content, built into Growth and Platinum. As an SEO company in Karachi, we structure your pages around how Karachi customers actually search, like &quot;restaurant near me&quot; or &quot;salon near me&quot;, in your specific area.</p><span className={shared.svTag} style={{ color: 'var(--terracotta)' }}>Growth &amp; Platinum</span></div>
            </div>
            <div className={shared.svCard} data-reveal="up">
              <div className={shared.svImgWrap}><Image src="/redesign-2026/offer-marketing-real.jpg" alt="A sponsored social media ad with campaign performance stats" fill sizes="(max-width: 900px) 100vw, 33vw" /><span className={shared.svBadge} style={{ color: 'var(--navy)' }}>03</span></div>
              <div className={shared.svBody}><h3>Digital marketing agency in Karachi</h3><p>Social media and ad campaigns, run by the same team that understands your site and SEO. As a digital marketing agency in Karachi, your web developer and your marketing partner are the same team.</p><span className={shared.svTag} style={{ color: 'var(--terracotta)' }}>Platinum</span></div>
            </div>
          </div>
          <div className={shared.ctaBanner} style={{ background: 'var(--navy)' }} data-reveal="up">
            <span className={shared.ctaBannerIcon}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M12 4v16m8-8H4" /></svg></span>
            <p>Need custom functionality — a booking system, a customer portal, deep integrations? We scope that separately, same as any proper software house would.</p>
            <a className={`${shared.btn} ${shared.btnSm}`} style={{ background: 'var(--butter)', color: '#16210B' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us</a>
          </div>
        </div>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
          <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>02</span>Which do you need</span><h2>Software house in Karachi <em>or a website company?</em></h2></div>
          <div className={shared.vsGrid2}>
            <div className={shared.vsCard2} data-reveal="up">
              <span className={shared.vsIcon2} style={{ color: 'var(--terracotta)' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m8 9-5 3 5 3M16 9l5 3-5 3M13 5l-2 14" /></svg></span>
              <h4 style={{ color: 'var(--deep)' }}>A software house in Karachi</h4>
              <p className={s.vsP17} style={{ color: '#6b584a' }}>Typically builds custom software, apps and complex systems — useful if you need something genuinely bespoke.</p>
              <span className={shared.vsNote}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 0v10m0 0-9-5m9 5 9-5" /></svg>Custom software &amp; apps</span>
            </div>
            <span className={shared.vsOr}>or</span>
            <div className={`${shared.vsCard2} ${shared.vsCard2Dark}`} style={{ background: 'var(--navy)' }} data-reveal="up">
              <span className={shared.vsIcon2}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M12 19 19 12M17 4a2.5 2.5 0 0 1 3.5 3.5L19 9l-3.5-3.5Zm-3 2L4 16l-1 5 5-1 10-10Z" /></svg></span>
              <h4>A done-for-you website company</h4>
              <p className={s.vsP17}>Most businesses looking for &quot;website design Karachi&quot; actually need this — faster and more predictable than custom software.</p>
              <span className={shared.vsNote}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12 5 5L19 7" /></svg>Most Karachi businesses</span>
            </div>
          </div>
          <p className={s.cmp165} style={{ marginTop: 16, lineHeight: 1.6, color: '#6b584a', maxWidth: '70ch', textAlign: 'center', marginLeft: 'auto', marginRight: 'auto' }}>See our comparison of <a href="https://matjarx.com/blogs/best-software-houses-in-karachi" target="_blank" rel="noopener" className={s.cmp165} style={{ color: 'var(--terracotta)', fontWeight: 900 }}>best software houses in Karachi</a> if you&apos;re weighing the two. We also build on Shopify and WordPress where that&apos;s the better fit for your project, alongside our own platform.</p>
          <div className={shared.chipRow2} style={{ justifyContent: 'center', marginTop: 10 }}>
            <span className={shared.chipPlain} style={{ background: '#F7EEDD', border: '1px solid #EFE2CC', color: 'var(--deep)' }}>Shopify</span>
            <span className={shared.chipPlain} style={{ background: '#F7EEDD', border: '1px solid #EFE2CC', color: 'var(--deep)' }}>WordPress</span>
            <span className={shared.chipPlain} style={{ background: '#F7EEDD', border: '1px solid #EFE2CC', color: 'var(--deep)' }}>MatjarX platform</span>
          </div>
          </div>
        </section>

        <section style={{ paddingTop: 58 }} data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>03</span>Pricing</span><h2>What does this cost <em>in Karachi?</em></h2></div>
            <div className={shared.priceGrid}>
              <div className={shared.priceCard} data-reveal="up"><h3 style={{ color: 'var(--deep)' }}>Launch</h3><p className={shared.pr} style={{ color: 'var(--deep)' }}>Rs. 4,500<small>/mo</small></p><p className={shared.su}>+ 22,500 setup</p><ul style={{ color: '#6b584a' }}><li><Check />Up to 10 pages</li><li><Check />Self-edit theme editor</li></ul><a className={shared.priceBtn} style={{ color: '#003366' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">Choose Launch</a></div>
              <div className={`${shared.priceCard} ${shared.priceCardHi}`} style={{ background: 'var(--navy)' }} data-reveal="up"><span className={shared.priceBadge}>Most popular</span><h3>Boost</h3><p className={shared.pr}>Rs. 15,600<small>/mo</small></p><p className={shared.su}>+ 22,500 setup</p><ul><li><Check />Up to 30 pages</li><li><Check />Local SEO</li></ul><a className={`${shared.priceBtn} ${shared.priceBtnHi}`} href="https://matjarx.com/pricing" target="_blank" rel="noopener">Choose Boost</a></div>
              <div className={shared.priceCard} data-reveal="up"><h3 style={{ color: 'var(--deep)' }}>Growth</h3><p className={shared.pr} style={{ color: 'var(--deep)' }}>Rs. 27,000<small>/mo</small></p><p className={shared.su}>+ 22,500 setup</p><ul style={{ color: '#6b584a' }}><li><Check />50–100 pages</li><li><Check />Full SEO</li><li><Check />3 blog posts/month</li></ul><a className={shared.priceBtn} style={{ color: '#003366' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">Choose Growth</a></div>
              <div className={shared.priceCard} data-reveal="up"><h3 style={{ color: 'var(--deep)' }}>Platinum</h3><p className={shared.pr} style={{ color: 'var(--deep)' }}>Rs. 55,000<small>/mo</small></p><p className={shared.su}>+ 140,000 setup</p><ul style={{ color: '#6b584a' }}><li><Check />Custom, unlimited pages</li><li><Check />20 social posts a month</li><li><Check />1 ad campaign designed and managed monthly (spend under Rs. 50,000, paid by you to the platform)</li></ul><a className={shared.priceBtn} style={{ color: '#003366' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us</a></div>
            </div>
            <div className={shared.priceAsk} data-reveal="up">
              <span>Not sure which plan fits?</span>
              <a className={`${shared.btn} ${shared.btnSm}`} style={{ background: '#fff', color: '#0B6B38', border: '2px solid #0B6B38' }} href="https://wa.me/923033720953" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg> Ask us on WhatsApp <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            </div>
          </div>
        </section>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>04</span>Why one team</span><h2>Why work with one team <em>instead of three separate vendors</em></h2></div>
            <div className={s.diag}>
              <div className={`${s.diagCard} ${s.diagBad}`} data-reveal="up">
                <span className={shared.vsLabel}>Three vendors</span>
                <h4>Three disconnected relationships</h4>
                <svg viewBox="0 0 520 200" role="img" aria-label="A developer, SEO agency and ad agency each separately connected to you, with broken links between them">
                  <text x="60" y="30" fontSize="12" fontWeight="700" fill="#5A2A1E">Developer</text>
                  <text x="220" y="30" fontSize="12" fontWeight="700" fill="#5A2A1E">SEO agency</text>
                  <text x="380" y="30" fontSize="12" fontWeight="700" fill="#5A2A1E">Ad agency</text>
                  <rect x="30" y="12" width="90" height="26" rx="8" fill="none" stroke="#b14e1a" strokeWidth="1.5" />
                  <rect x="190" y="12" width="90" height="26" rx="8" fill="none" stroke="#b14e1a" strokeWidth="1.5" />
                  <rect x="350" y="12" width="90" height="26" rx="8" fill="none" stroke="#b14e1a" strokeWidth="1.5" />
                  <line x1="75" y1="38" x2="230" y2="150" stroke="#b14e1a" strokeWidth="1.5" strokeDasharray="4 5" />
                  <line x1="235" y1="38" x2="235" y2="150" stroke="#b14e1a" strokeWidth="1.5" strokeDasharray="4 5" />
                  <line x1="395" y1="38" x2="240" y2="150" stroke="#b14e1a" strokeWidth="1.5" strokeDasharray="4 5" />
                  <circle cx="155" cy="94" r="9" fill="none" stroke="#b14e1a" strokeWidth="2" />
                  <line x1="149" y1="88" x2="161" y2="100" stroke="#b14e1a" strokeWidth="2" />
                  <line x1="161" y1="88" x2="149" y2="100" stroke="#b14e1a" strokeWidth="2" />
                  <circle cx="320" cy="94" r="9" fill="none" stroke="#b14e1a" strokeWidth="2" />
                  <line x1="314" y1="88" x2="326" y2="100" stroke="#b14e1a" strokeWidth="2" />
                  <line x1="326" y1="88" x2="314" y2="100" stroke="#b14e1a" strokeWidth="2" />
                  <rect x="200" y="155" width="70" height="30" rx="8" fill="#5A2A1E" />
                  <text x="235" y="174" fontSize="12" fontWeight="700" fill="#fff" textAnchor="middle">You</text>
                </svg>
                <p style={{ color: '#6b584a', marginTop: 10 }}>A developer builds the site, a separate SEO agency optimizes it without full access or context, and a separate marketing agency runs ads pointing at a site neither of the other two understands deeply. Each handoff is a place for things to fall through.</p>
              </div>
              <div className={`${s.diagCard} ${s.diagGood}`} data-reveal="up">
                <span className={shared.vsLabel} style={{ background: 'var(--butter)', color: '#16210B' }}>One team</span>
                <h4>What one connected team changes</h4>
                <svg viewBox="0 0 520 200" role="img" aria-label="One MatjarX team covering website, SEO and marketing, cleanly connected to you">
                  <rect x="30" y="10" width="340" height="40" rx="12" fill="none" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" strokeDasharray="5 5" />
                  <text x="200" y="34" fontSize="11" fontWeight="800" fill="#f4f2ae" textAnchor="middle" letterSpacing="1">ONE MATJARX TEAM</text>
                  <rect x="40" y="70" width="90" height="26" rx="13" fill="rgba(255,255,255,.14)" />
                  <text x="85" y="88" fontSize="11" fontWeight="700" fill="#fff" textAnchor="middle">Website</text>
                  <rect x="155" y="70" width="90" height="26" rx="13" fill="rgba(255,255,255,.14)" />
                  <text x="200" y="88" fontSize="11" fontWeight="700" fill="#fff" textAnchor="middle">SEO</text>
                  <rect x="270" y="70" width="110" height="26" rx="13" fill="rgba(255,255,255,.14)" />
                  <text x="325" y="88" fontSize="11" fontWeight="700" fill="#fff" textAnchor="middle">Marketing</text>
                  <line x1="200" y1="96" x2="235" y2="150" stroke="#f4f2ae" strokeWidth="1.5" />
                  <rect x="200" y="155" width="70" height="30" rx="8" fill="#f4f2ae" />
                  <text x="235" y="174" fontSize="12" fontWeight="900" fill="#16210B" textAnchor="middle">You</text>
                </svg>
                <p style={{ color: 'rgba(255,255,255,.85)', marginTop: 10 }}>When the same team builds your website, manages its SEO, and runs its marketing, there&apos;s no translation gap — the person optimizing your SEO already understands exactly how the site is built, and the person running your ads already knows what the site actually says.</p>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={`${s['sec-head']} ${s.secHeadRow}`} data-reveal="up">
              <div><span className={s.eyebrow}><span className={s.num}>05</span>By industry</span><h2>Websites for <em>Karachi&apos;s industries</em></h2></div>
              <a className={shared.priceBtn} style={{ color: '#003366' }} href={routes.websiteExamples}>See examples <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            </div>
            <div className={shared.incGrid2}>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: 'var(--navy)' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 21V9l8-5 8 5v12M4 21h16M9 21v-5h6v5M8 12h2M14 12h2M8 16h2M14 16h2" /></svg></span><span className={shared.incTag} style={{ color: 'var(--navy)' }}>Zainab Market &amp; Tariq Road</span><h4>Zainab Market &amp; Tariq Road retail</h4><p>Product showcase, online store, loyalty features, built for &quot;shop near me&quot; searches in a high-footfall shopping area.</p></div>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#5A2A1E' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 20V10m6 10V4m6 16v-7m-12 0 6-6 4 4 6-6" /></svg></span><span className={shared.incTag} style={{ color: '#5A2A1E' }}>SITE &amp; Korangi</span><h4>SITE &amp; Korangi textile and B2B</h4><p>Product catalogues, bulk enquiry forms, and pages written for buyers sourcing by category, not just browsing.</p></div>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#13433d' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v3a5 5 0 0 0 10 0v-2m-2 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" /></svg></span><span className={shared.incTag} style={{ color: '#13433d' }}>DHA &amp; Clifton</span><h4>DHA &amp; Clifton clinics, salons, restaurants</h4><p>Appointment booking, service menus, staff or stylist profiles, and reviews, built for &quot;near me&quot; searches.</p></div>
              <div className={shared.incCard} data-reveal="up"><span className={shared.incIcon} style={{ background: '#4b2a63' }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 7h11v9H3V7Zm11 3h4l3 3v3h-7v-6Z" /><circle cx="7.5" cy="19.5" r="1.6" /><circle cx="18.5" cy="19.5" r="1.6" /></svg></span><span className={shared.incTag} style={{ color: '#4b2a63' }}>Anywhere in Karachi</span><h4>Online stores anywhere in Karachi</h4><p>COD, courier integration, and JazzCash/Easypaisa checkout built in, not bolted on.</p></div>
            </div>
          </div>
        </section>

        <section className={s.serveSection} data-tone="#00264d">
          <div className={shared.wrap}>
            <div className={shared.servingGrid}>
              <div className={shared.servingText} data-reveal="up">
                <span className={s.eyebrow} style={{ color: 'var(--butter)' }}><span className={s.num} style={{ background: 'var(--butter)', color: '#16210B' }}>06</span>Serving Karachi</span>
                <h2 style={{ color: '#fff' }}>Every major <em>commercial area</em></h2>
                <p>Whether you run a <b>boutique in Zainab Market</b>, a <b>clinic in DHA</b> or a <b>factory in SITE</b>, your site is written for the customers in that specific area. That&apos;s what a good website designer in Karachi should do: write each page for the area your customers are actually in, not swap a neighbourhood name into a template.</p>
                <a className={`${shared.btn} ${shared['btn-primary']} ${s.btnKr}`} href="https://matjarx.com/pricing" target="_blank" rel="noopener">See pricing plans <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
              </div>
              <div className={s.board} data-reveal="up">
                <div className={shared.servingFeat}>
                  <span className={s.kFeat}><Pin color="#16210B" />Shahra-e-Faisal</span><span className={s.kFeat}><Pin color="#16210B" />Gulshan-e-Iqbal</span><span className={s.kFeat}><Pin color="#16210B" />DHA</span><span className={s.kFeat}><Pin color="#16210B" />Clifton</span><span className={s.kFeat}><Pin color="#16210B" />Gulzar-e-Hijri</span><span className={s.kFeat}><Pin color="#16210B" />+ the whole city</span>
                </div>
                <div className={shared.servingRest}>
                  <span className={s.kRest}><i style={{ background: '#f6b27a' }} />DHA Phase 1–8</span><span className={s.kRest}><i style={{ background: '#f6b27a' }} />Zamzama</span><span className={s.kRest}><i style={{ background: '#f6b27a' }} />Saddar</span><span className={s.kRest}><i style={{ background: '#f6b27a' }} />North Nazimabad</span><span className={s.kRest}><i style={{ background: '#f6b27a' }} />Korangi</span><span className={s.kRest}><i style={{ background: '#f6b27a' }} />Malir</span><span className={s.kRest}><i style={{ background: '#f6b27a' }} />Tariq Road</span><span className={s.kRest}><i style={{ background: '#f6b27a' }} />Zainab Market</span><span className={s.kRest}><i style={{ background: '#f6b27a' }} />SITE Area</span><span className={s.kRest}><i style={{ background: '#f6b27a' }} />Bahadurabad</span><span className={s.kRest}><i style={{ background: '#f6b27a' }} />Gulistan-e-Johar</span>
                </div>
                <div className={shared.officePin}>
                  <span className={shared.officePinIcon} style={{ background: 'var(--butter)', color: '#16210B' }}><Pin color="#16210B" /></span>
                  <div><b>Our office: Zamzama, Clifton</b><small>Our sales team comes to your shop or office anywhere in Karachi.</small></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>07</span>A real result</span><h2>A real <em>Karachi result</em></h2></div>
            <div className={shared.rsCard} data-reveal="up">
              <div className={shared.rsImg}>
                <Image src="/redesign-2026/karachi-fabric-bin-adam.jpg" alt="Folded shalwar kameez fabric bundles in ten colours, Bin Adam Textiles" fill sizes="(max-width: 800px) 100vw, 40vw" />
                <span className={shared.rsImgTag}>Bin Adam Textiles</span>
                <div className={shared.rsImgPal}>
                  <b>One palette is a pack of fabric for 50 suits</b>
                  <small>Men&apos;s shalwar kameez fabric in 10 colours</small>
                  <div className={shared.swatchRow}>{SWATCHES.map((c) => <i key={c} style={{ background: c }} />)}</div>
                </div>
              </div>
              <div className={shared.rsBody}>
                <p className={s.p185m} style={{ lineHeight: 1.65, color: '#6b584a' }}><strong style={{ color: 'var(--deep)' }}>Bin Adam Textiles</strong>, a Karachi menswear brand selling men&apos;s shalwar kameez fabric in 10 colours, went live in 7 business days and got its first Google organic order within 40 days. They sell by the palette: one palette is a pack of fabric for 50 suits.</p>
                <ol className={shared.timeline} style={{ color: 'var(--deep)' }}>
                  <li><b>7 days</b><span>to go live (business days)</span></li>
                  <li><b>40 days</b><span>to the first Google organic order</span></li>
                  <li><b>50 suits</b><span>of fabric in one palette</span></li>
                </ol>
                <figure className={shared.reviewCard} style={{ background: 'var(--navy)', margin: 0 }}>
                  <div className={shared.reviewStars} aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <Star key={i} />)}</div>
                  <blockquote className={s.bq195}>&ldquo;Karachi main, agar apko samajh ke online kaam karwana hai, to MatjarX se behtar koi company nahi hai. Or ye mere 10 saal ka experience bata raha hai. To choose MatjarX for website, socials, and specially SEO and AI for organic growth.&rdquo;</blockquote>
                  <figcaption>— <b>Zohaib Sethia</b>, Bin Adam Textiles, Karachi</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>08</span>Why MatjarX</span><h2>Why MatjarX <em>over other options</em></h2></div>
            <div className={shared.vsGrid2}>
              <div className={shared.vsCard2} data-reveal="up">
                <span className={shared.vsLabel}>The market</span>
                <h4 className={s.h4m21} style={{ color: 'var(--deep)', fontSize: 26 }}>Other options in the market</h4>
                <span className={shared.vsStat} style={{ color: 'var(--deep)' }}>PKR 49,000 – 280,000+<small>agency packages</small></span>
                <p className={s.p17m} style={{ color: '#6b584a' }}>Published website packages from Pakistani agencies range from about PKR 49,000 to 280,000+ (checked Oct 2026). A self-managed WordPress site carries its own ongoing hosting and plugin costs on top of the build — shared hosting alone runs roughly PKR 3,000–10,000 a year, more for a busier store — and usually needs a developer for changes.</p>
              </div>
              <div className={`${shared.vsCard2} ${shared.vsCard2Dark}`} style={{ background: 'var(--navy)' }} data-reveal="up">
                <span className={shared.vsLabel}>MatjarX</span>
                <h4 className={s.h4m21} style={{ fontSize: 26 }}>What MatjarX includes</h4>
                <span className={shared.vsStat}>Rs. 22,500<small>setup</small></span>
                <p className={s.p17m}>Our setup fee is Rs. 22,500 for Launch, Boost and Growth, with hosting, changes and support included in the monthly fee rather than billed separately afterward — one bill, one team, no developer on call. See our <a href="https://matjarx.com/blogs/website-price-in-pakistan" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 900, textDecoration: 'underline' }}>website price guide</a> for the full comparison.</p>
              </div>
            </div>
            <div className={shared.vsGrid2} style={{ marginTop: 20, alignItems: 'start' }}>
              <div data-reveal="up" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--terracotta)', color: '#fff', display: 'grid', placeItems: 'center' }}><Pin /></span>
                <h4 className={s.h4m21} style={{ color: 'var(--deep)', fontSize: 24 }}>Our Karachi office</h4>
                <p style={{ color: '#6b584a', fontSize: 16.5, lineHeight: 1.6 }}>Website design for Karachi businesses, from our office in Zamzama, Clifton. Get your business website live in 7 business days.</p>
              </div>
              <div className={shared.vsCard2} data-reveal="up">
                <h4 className={s.h4m21} style={{ color: 'var(--deep)', fontSize: 24 }}>What to check before hiring any Karachi agency</h4>
                <div className={shared.checkGrid}>
                  <div className={shared.checkItem}><span className={shared.checkNum} style={{ background: 'var(--deep)' }}>01</span>Can they show real, live websites?</div>
                  <div className={shared.checkItem}><span className={shared.checkNum} style={{ background: 'var(--deep)' }}>02</span>Do you retain ownership of domain and files?</div>
                  <div className={shared.checkItem}><span className={shared.checkNum} style={{ background: 'var(--deep)' }}>03</span>Is SEO genuinely understood, or a bolt-on?</div>
                  <div className={shared.checkItem}><span className={shared.checkNum} style={{ background: 'var(--deep)' }}>04</span>What happens after launch?</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={shared.faqSectionPad} data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>09</span>Questions</span><h2>Frequently asked <em>questions</em></h2></div>
            <div className={shared.faqGrid2}>
              <div className={shared.faqSidebar} data-reveal="up">
                <div className={shared.faqSideRow}>
                  <span className={shared.faqSideIcon}><Pin color="var(--deep)" /></span>
                  <div><b>B6, 4th Street, Zamzama, Clifton</b><small>Mon–Sat, 10am–8pm</small></div>
                </div>
                <div className={shared.faqSideRow}>
                  <span className={shared.faqSideIcon}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--deep)" strokeWidth="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg></span>
                  <div><b>+92 303 372 0953</b><small>WhatsApp and phone 24/7</small></div>
                </div>
                <div className={shared.faqSideRow}>
                  <span className={shared.faqSideIcon}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--deep)" strokeWidth="1.8"><path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></svg></span>
                  <div><b>Prefer to meet in person?</b><small>Our sales team comes to your shop or office anywhere in Karachi.</small></div>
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

        <section data-tone="#B5533C">
          <div className={shared.wrap}>
            <div className={shared.kcCard} style={{ background: 'var(--terracotta)' }}>
              <div className={shared.bgsky}><Image src="/redesign-2026/karachi-hero-skyline.jpg" alt="" fill sizes="100vw" /></div>
              <div className={shared.kcLeft}>
                <h2>Ready for a site built, managed and marketed by one team?</h2>
                <p>Our team has 7+ years of experience and has built 70,000+ websites, first under our US brand and now in Pakistan.</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a className={`${shared['cta-orb']} ${shared['is-pale']}`} style={{ color: 'var(--deep)' }} href="https://app.matjarx.com/signup" target="_blank" rel="noopener">
                    <span className={shared['cta-orb-c']}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                    <span className={shared['cta-orb-t']}>Get your website in 7 days</span>
                  </a>
                  <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
                </div>
              </div>
              <div className={shared.kcRight}>
                <span className={shared.exploreLabel}>Want SEO or ads too?</span>
                <div className={shared.exploreGrid}>
                  <a href="https://matjarx.com/local-national-and-global-seo" target="_blank" rel="noopener">SEO services</a>
                  <a href="https://matjarx.com/growth-marketing-service" target="_blank" rel="noopener">Growth marketing</a>
                  <a href="https://matjarx.com/pricing" target="_blank" rel="noopener">Pricing plans</a>
                  <a href="https://matjarx.com/blogs/website-price-in-pakistan" target="_blank" rel="noopener">Price guide</a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </SiteChrome>
  )
}
