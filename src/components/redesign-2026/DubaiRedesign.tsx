'use client'

// Website design Dubai page (Dec 2026 rebuild) -- rebuilt directly from the
// recovered Dubai.dc.html canvas source, following the same conversion
// pattern as Karachi/Lahore/Islamabad. Dubai has no MatjarX office and is
// not a Pakistani CityKey, so there's no LocalBusiness schema and no
// "areas we serve" board (same shape as Lahore). The hero is an inline SVG
// Dubai skyline (Burj Khalifa, Burj Al Arab, Museum of the Future, Dubai
// Frame silhouettes) with a sailing dhow, twinkling windows and gentle
// waves, ported 1:1 from the canvas's own .dsky/.dsun/.dhow/.dwave markup
// and @keyframes dSail/dSun/dTw/dWave. The ecommerce section's AED/PKR
// toggle is a real useState (the canvas's own tiny `this.state.cur` demo
// component). Pricing is a real <table> on desktop, card list on mobile,
// per the canvas's own .ptab/.pcards split. The "why one team" section
// ports both comparison-diagram SVGs from the canvas.
//
// generateMetadata/canonical/robots/revalidate stay in page.tsx.
// Structured data: breadcrumb + Service JSON-LD (areaServed: Dubai, UAE,
// no LocalBusiness) plus <FaqSchema>.

import { useState } from 'react'
import Image from 'next/image'
import SiteChrome from '@/components/SiteChrome'
import FaqSchema from '@/components/FaqSchema'
import { breadcrumbJsonLd, ORGANIZATION_ID } from '@/lib/schema'
import { escapeScriptHtml } from '@/lib/safe-script'
import { routes } from '@/lib/routes'
import RedesignMotion from './RedesignMotion'
import s from './dubai.module.css'
import shared from './redesign-shared.module.css'

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12 5 5L19 7" /></svg>
)

const ROOT_ID = 'page-dubai-redesign'

const FAQS = [
  { question: 'How much does a website cost in Dubai?', answer: 'Plans start at Rs. 4,500/month plus a Rs. 22,500 setup fee (Platinum: Rs. 140,000 setup). Higher plans add more pages, deeper SEO and, on Platinum, social media and ads management. See website packages for the full breakdown.' },
  { question: 'How long does it take?', answer: '7 business days once your details and content are ready (Platinum: up to 10 business days). Custom functionality is scoped and timed separately.' },
  { question: 'Do I need a separate SEO company?', answer: 'Not necessarily. SEO is built in from Boost up, and Growth and Platinum add a dedicated growth team, all from the same team that builds your site.' },
  { question: 'Does MatjarX have an office in Dubai?', answer: 'Not yet — our concierge team works UAE and Gulf business hours and replies within 30 minutes, by WhatsApp, phone or video call.' },
  { question: 'Do you build on Shopify or WordPress?', answer: "Yes. We build on WordPress, Shopify or our own MatjarX platform (early access). On Shopify, you pay Shopify's plan, apps and fees separately." },
  { question: 'Can you migrate my existing website?', answer: "Yes. Migration is included in your setup fee. We rebuild your site on a test link within 7 business days — every page, with content refreshed around your target keywords, plus your images, blog posts, products, and customer and order data. We set up redirects from your old URLs so you don't lose your existing search rankings, and switch over on your quietest traffic day, with 24–48 hours of downtime. You can keep your current email provider throughout." },
]

// Same 3 uploaded photos as the Design canvas's own service cards (reused
// 1:1 from Karachi/Lahore -- byte-identical to the canvas's own asset
// blobs, not a generic stand-in). alt/title/caption/description follow the
// same WordPress-media-attachment convention as blog cover images
// (src/lib/blog-data.ts): alt describes the image, title is the hover
// tooltip, caption is a short line for people, description is the longer
// line surfaced to search engines via the ImageObject entries below (the
// canvas's own cards have no visible caption UI, so caption/description
// are carried in schema only, not rendered, to keep the approved design
// pixel-for-pixel).
const SERVICE_IMAGES = [
  {
    src: '/redesign-2026/offer-design-real.jpg',
    alt: 'A website design editor with font and color controls',
    title: 'Website design editor interface',
    caption: 'Pick your fonts, colors and photos — we build the site around them',
    description: "Illustration of a website design editor showing a color palette, a font selector and an image crop tool, representing MatjarX's done-for-you website design process for Dubai businesses.",
  },
  {
    src: '/redesign-2026/offer-seo-real.jpg',
    alt: 'A professional business website presented cleanly',
    title: 'Clean, SEO-ready website design example',
    caption: 'A clear, well-structured website search engines and customers can both read',
    description: "Screenshot of a clean business website with clear navigation and a photo grid, representing the SEO-ready site structure MatjarX builds for Dubai clients.",
  },
  {
    src: '/redesign-2026/offer-marketing-real.jpg',
    alt: 'A sponsored social media ad with campaign performance stats',
    title: 'Social media ad campaign management',
    caption: 'We run the ad campaign — you watch the results come in',
    description: "A sponsored social media product ad shown next to an ads-manager panel with revenue, impressions and budget, representing the social media ads management included on MatjarX's Growth and Platinum plans.",
  },
] as const

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Website Design Dubai',
  serviceType: 'Website design and development',
  url: 'https://matjarx.com' + routes.websiteDesignDubai,
  provider: {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'MatjarX',
    url: 'https://matjarx.com/',
  },
  areaServed: {
    '@type': 'City',
    name: 'Dubai',
    containedInPlace: { '@type': 'Country', name: 'United Arab Emirates' },
  },
  image: SERVICE_IMAGES.map((img) => ({
    '@type': 'ImageObject',
    contentUrl: 'https://matjarx.com' + img.src,
    name: img.title,
    caption: img.caption,
    description: img.description,
  })),
}

function DubaiSkyline() {
  return (
    <svg className={s.heroSky} viewBox="-200 -10 1840 390" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Illustration of the Dubai skyline with Burj Khalifa, Burj Al Arab, Museum of the Future and Dubai Frame">
      <defs>
        <linearGradient id="dsun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd27a" /><stop offset="1" stopColor="#f08a3c" /></linearGradient>
        <linearGradient id="dwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14324d" /><stop offset="1" stopColor="#0a1c2c" /></linearGradient>
      </defs>
      <circle className={s.dsun} cx="420" cy="250" r="96" fill="url(#dsun)" />
      <g fill="#2c4a68" opacity=".55"><rect x="-200" y="221" width="54" height="159" rx="2" /><rect x="-138" y="231" width="37" height="149" rx="2" /><rect x="-91" y="194" width="40" height="186" rx="2" /><rect x="-49" y="213" width="66" height="167" rx="2" /><rect x="19" y="185" width="39" height="195" rx="2" /><rect x="66" y="210" width="38" height="170" rx="2" /><rect x="107" y="186" width="69" height="194" rx="2" /><rect x="178" y="225" width="70" height="155" rx="2" /><rect x="253" y="167" width="37" height="213" rx="2" /><rect x="298" y="212" width="37" height="168" rx="2" /><rect x="337" y="131" width="69" height="249" rx="2" /><rect x="410" y="187" width="52" height="193" rx="2" /><rect x="466" y="225" width="68" height="155" rx="2" /><rect x="540" y="136" width="69" height="244" rx="2" /><rect x="613" y="166" width="40" height="214" rx="2" /><rect x="658" y="228" width="57" height="152" rx="2" /><rect x="725" y="168" width="38" height="212" rx="2" /><rect x="765" y="177" width="47" height="203" rx="2" /><rect x="822" y="141" width="61" height="239" rx="2" /><rect x="890" y="166" width="63" height="214" rx="2" /><rect x="962" y="202" width="57" height="178" rx="2" /><rect x="1024" y="151" width="45" height="229" rx="2" /><rect x="1074" y="167" width="39" height="213" rx="2" /><rect x="1119" y="177" width="67" height="203" rx="2" /><rect x="1193" y="204" width="62" height="176" rx="2" /><rect x="1258" y="175" width="41" height="205" rx="2" /><rect x="1307" y="144" width="44" height="236" rx="2" /><rect x="1358" y="178" width="43" height="202" rx="2" /><rect x="1409" y="155" width="36" height="225" rx="2" /><rect x="1448" y="167" width="69" height="213" rx="2" /><rect x="1524" y="152" width="55" height="228" rx="2" /><rect x="1586" y="166" width="65" height="214" rx="2" /></g>
      <g fill="#1a3550"><rect x="-190" y="269" width="30" height="111" rx="2" /><rect x="-125" y="191" width="43" height="189" rx="2" /><rect x="-22" y="273" width="30" height="107" rx="2" /><rect x="45" y="207" width="48" height="173" rx="2" /><rect x="139" y="231" width="37" height="149" rx="2" /><rect x="236" y="278" width="39" height="102" rx="2" /><rect x="322" y="259" width="39" height="121" rx="2" /><rect x="418" y="217" width="31" height="163" rx="2" /><rect x="470" y="244" width="34" height="136" rx="2" /><rect x="530" y="249" width="51" height="131" rx="2" /><rect x="624" y="217" width="40" height="163" rx="2" /><rect x="687" y="223" width="33" height="157" rx="2" /><rect x="763" y="245" width="45" height="135" rx="2" /><rect x="834" y="225" width="54" height="155" rx="2" /><rect x="941" y="190" width="36" height="190" rx="2" /><rect x="1021" y="193" width="39" height="187" rx="2" /><rect x="1102" y="261" width="35" height="119" rx="2" /><rect x="1160" y="261" width="33" height="119" rx="2" /><rect x="1225" y="251" width="49" height="129" rx="2" /><rect x="1292" y="205" width="43" height="175" rx="2" /><rect x="1364" y="244" width="36" height="136" rx="2" /><rect x="1418" y="227" width="32" height="153" rx="2" /><rect x="1502" y="202" width="39" height="178" rx="2" /><rect x="1595" y="264" width="38" height="116" rx="2" /></g>
      <g fill="#0e2338">
        <path d="M222 340 V112 L230 100 V114 C290 152 316 250 318 340 Z" /><rect x="217" y="70" width="4" height="270" /><ellipse cx="300" cy="214" rx="20" ry="4" />
        <path fillRule="evenodd" d="M490 340 C480 300 488 250 528 226 C572 200 628 214 642 262 C654 302 640 330 628 340 Z M560 268 m-34 0 a34 30 0 1 0 68 0 a34 30 0 1 0 -68 0 Z" />
        <rect x="684" y="110" width="44" height="230" rx="20" />
        <path d="M865 340 V250 H872 V182 H879 V124 H885 V80 H890 V44 H896 L898 8 L900 -6 L902 8 L904 44 H910 V80 H915 V124 H921 V182 H928 V250 H935 V340 Z" />
        <path d="M1006 340 V140 L1026 100 L1044 140 V340 Z" /><path d="M1046 340 V118 L1066 76 L1084 118 V340 Z" />
        <rect x="1296" y="180" width="52" height="160" /><rect x="1352" y="214" width="40" height="126" /><rect x="110" y="200" width="60" height="140" /><rect x="-150" y="170" width="54" height="170" /><rect x="-80" y="220" width="40" height="120" /><rect x="1470" y="190" width="56" height="150" /><rect x="1540" y="240" width="44" height="100" /><rect x="760" y="230" width="70" height="110" /><rect x="845" y="250" width="12" height="90" />
      </g>
      <g fill="#c9a227"><rect x="1150" y="150" width="18" height="190" /><rect x="1232" y="150" width="18" height="190" /><rect x="1150" y="150" width="100" height="16" /><rect x="1150" y="232" width="100" height="6" opacity=".7" /></g>
      <g fill="#e6c873"><rect className={s.w2} x="1016" y="226" width="4" height="6" /><rect className={s.w3} x="1025" y="226" width="4" height="6" /><rect className={s.w1} x="1016" y="242" width="4" height="6" /><rect className={s.w1} x="1025" y="242" width="4" height="6" /><rect className={s.w1} x="1016" y="258" width="4" height="6" /><rect className={s.w1} x="1025" y="258" width="4" height="6" /><rect className={s.w3} x="1016" y="274" width="4" height="6" /><rect className={s.w1} x="1025" y="274" width="4" height="6" /><rect className={s.w1} x="1016" y="306" width="4" height="6" /><rect className={s.w2} x="1054" y="132" width="4" height="6" /><rect className={s.w2} x="1054" y="164" width="4" height="6" /><rect className={s.w1} x="1054" y="196" width="4" height="6" /><rect className={s.w3} x="1054" y="244" width="4" height="6" /><rect className={s.w3} x="1063" y="244" width="4" height="6" /><rect className={s.w3} x="1063" y="260" width="4" height="6" /><rect className={s.w3} x="1054" y="276" width="4" height="6" /><rect className={s.w2} x="1063" y="292" width="4" height="6" /><rect className={s.w1} x="1063" y="308" width="4" height="6" /><rect className={s.w1} x="714" y="132" width="4" height="6" /><rect className={s.w1} x="696" y="164" width="4" height="6" /><rect className={s.w3} x="696" y="180" width="4" height="6" /><rect className={s.w3} x="696" y="212" width="4" height="6" /><rect className={s.w3} x="714" y="212" width="4" height="6" /><rect className={s.w1} x="714" y="228" width="4" height="6" /><rect className={s.w2} x="696" y="244" width="4" height="6" /><rect className={s.w1} x="705" y="244" width="4" height="6" /><rect className={s.w3} x="714" y="260" width="4" height="6" /><rect className={s.w3} x="696" y="276" width="4" height="6" /><rect className={s.w3} x="705" y="276" width="4" height="6" /><rect className={s.w2} x="714" y="276" width="4" height="6" /><rect className={s.w3} x="696" y="308" width="4" height="6" /><rect className={s.w3} x="705" y="308" width="4" height="6" /><rect className={s.w2} x="714" y="308" width="4" height="6" /><rect className={s.w1} x="875" y="262" width="4" height="6" /><rect className={s.w1} x="884" y="262" width="4" height="6" /><rect className={s.w3} x="893" y="262" width="4" height="6" /><rect className={s.w3} x="884" y="278" width="4" height="6" /><rect className={s.w3} x="875" y="294" width="4" height="6" /><rect className={s.w3} x="893" y="294" width="4" height="6" /><rect className={s.w1} x="1333" y="202" width="4" height="6" /><rect className={s.w2} x="1315" y="218" width="4" height="6" /><rect className={s.w3} x="1324" y="218" width="4" height="6" /><rect className={s.w3} x="1333" y="218" width="4" height="6" /><rect className={s.w3} x="1306" y="234" width="4" height="6" /><rect className={s.w1} x="1315" y="234" width="4" height="6" /><rect className={s.w3} x="1324" y="234" width="4" height="6" /><rect className={s.w2} x="1333" y="234" width="4" height="6" /><rect className={s.w1} x="1315" y="266" width="4" height="6" /><rect className={s.w2} x="1333" y="266" width="4" height="6" /><rect className={s.w1} x="1333" y="282" width="4" height="6" /><rect className={s.w3} x="1333" y="298" width="4" height="6" /><rect className={s.w1} x="126" y="238" width="4" height="6" /><rect className={s.w1} x="135" y="238" width="4" height="6" /><rect className={s.w3} x="144" y="254" width="4" height="6" /><rect className={s.w2} x="135" y="270" width="4" height="6" /><rect className={s.w3} x="135" y="302" width="4" height="6" /><rect className={s.w2} x="153" y="302" width="4" height="6" /></g>
      <rect x="-200" y="338" width="1840" height="42" fill="url(#dwater)" />
      <g stroke="#e6c873" strokeWidth="2" strokeLinecap="round" opacity=".35" className={s.dwave}><path d="M380 352 h80 M330 364 h40 M520 358 h60 M880 352 h40 M960 366 h70 M1180 356 h50" /></g>
      <g className={s.dhow} fill="#0e2338"><path d="M0 0 h60 l-10 12 h-40 z" /><path d="M28 -2 V-46 L54 -4 Z" fill="#e6c873" opacity=".9" /></g>
    </svg>
  )
}

function CompareBadDiagram() {
  return (
    <svg className={s.diagram} viewBox="0 0 520 250" role="img" aria-label="A developer, an SEO contractor and an ad agency each linked to you, with broken links between them">
      <g fontFamily="Lato,sans-serif" fontWeight="900" fontSize="14" textAnchor="middle">
        <line x1="260" y1="200" x2="110" y2="80" stroke="#b78a62" strokeWidth="2.5" strokeDasharray="7 7" />
        <line x1="260" y1="200" x2="260" y2="70" stroke="#b78a62" strokeWidth="2.5" strokeDasharray="7 7" />
        <line x1="260" y1="200" x2="410" y2="80" stroke="#b78a62" strokeWidth="2.5" strokeDasharray="7 7" />
        <line x1="175" y1="64" x2="200" y2="58" stroke="#b14e1a" strokeWidth="2.5" strokeDasharray="3 6" />
        <line x1="320" y1="58" x2="345" y2="64" stroke="#b14e1a" strokeWidth="2.5" strokeDasharray="3 6" />
        <rect x="45" y="44" width="130" height="50" rx="14" fill="#fff" stroke="#e0d5bb" /><text x="110" y="74" fill="#04121f">Developer</text>
        <rect x="195" y="30" width="130" height="50" rx="14" fill="#fff" stroke="#e0d5bb" /><text x="260" y="60" fill="#04121f">SEO contractor</text>
        <rect x="345" y="44" width="135" height="50" rx="14" fill="#fff" stroke="#e0d5bb" /><text x="412" y="74" fill="#04121f">Ad agency</text>
        <g stroke="#b14e1a" strokeWidth="2.5"><circle cx="188" cy="61" r="11" fill="#fbf6ec" /><path d="M183 56l10 10M193 56l-10 10" /><circle cx="332" cy="61" r="11" fill="#fbf6ec" /><path d="M327 56l10 10M337 56l-10 10" /></g>
        <rect x="195" y="176" width="130" height="50" rx="25" fill="#7a2e12" /><text x="260" y="206" fill="#fff">You</text>
      </g>
    </svg>
  )
}

function CompareGoodDiagram() {
  return (
    <svg className={s.diagram} viewBox="0 0 520 250" role="img" aria-label="One MatjarX team covering website, SEO and marketing, linked to you">
      <g fontFamily="Lato,sans-serif" fontWeight="900" fontSize="14" textAnchor="middle">
        <rect x="70" y="22" width="380" height="104" rx="26" fill="none" stroke="#f4f2ae" strokeWidth="2" strokeDasharray="8 7" />
        <text x="260" y="46" fill="#f4f2ae" fontSize="11.5" letterSpacing="2">ONE MATJARX TEAM</text>
        <rect x="92" y="60" width="104" height="44" rx="12" fill="#f4f2ae" /><text x="144" y="87" fill="#16210b">Website</text>
        <rect x="208" y="60" width="104" height="44" rx="12" fill="#f4f2ae" /><text x="260" y="87" fill="#16210b">SEO</text>
        <rect x="324" y="60" width="104" height="44" rx="12" fill="#f4f2ae" /><text x="376" y="87" fill="#16210b">Marketing</text>
        <line x1="196" y1="82" x2="208" y2="82" stroke="#f4f2ae" strokeWidth="3" /><line x1="312" y1="82" x2="324" y2="82" stroke="#f4f2ae" strokeWidth="3" />
        <line x1="260" y1="126" x2="260" y2="176" stroke="#f4f2ae" strokeWidth="3" />
        <rect x="195" y="176" width="130" height="50" rx="25" fill="#fff" /><text x="260" y="206" fill="#00264d">You</text>
      </g>
    </svg>
  )
}

const Stars = () => (
  <span className={s.stars}>
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
    ))}
  </span>
)

export default function DubaiRedesign() {
  const [cur, setCur] = useState<'aed' | 'pkr'>('aed')
  const prices = cur === 'aed' ? ['AED 240', 'AED 390', 'AED 95'] : ['Rs. 18,300', 'Rs. 29,700', 'Rs. 7,200']

  return (
    <SiteChrome active="services">
      <div className={s.dxb} id={ROOT_ID}>
        <RedesignMotion rootId={ROOT_ID} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(breadcrumbJsonLd([
          ['Home', routes.home],
          ['Website design Dubai', routes.websiteDesignDubai],
        ]))) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(serviceJsonLd)) }} />
        <FaqSchema faqs={FAQS} />

        <section className={`${s.hero} ${shared.heroMotion}`} data-hero data-tone="#10293D">
          <DubaiSkyline />
          <div className={s.in}>
            <p className={s.crumb} data-rise="kicker"><a href={routes.home}>Home</a><span aria-hidden="true">/</span><span>Website design Dubai</span></p>
            <div className={s.heroText}>
              <span className={s.city} data-rise="kicker">Dubai · UAE</span>
              <h1 data-rise="h1">Website design company in Dubai, live in <em>7 business days</em></h1>
              <p className={s.lead} data-rise="lead">Design, development, hosting, SEO and marketing — one team, one monthly plan, instead of three separate vendors who&apos;ve never spoken to each other.</p>
              <div className={s.ctas} data-rise="ctas">
                <a className={shared.btn} style={{ background: 'var(--gold)', color: '#16210b' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">See pricing plans</a>
                <a className={shared.btn} style={{ background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,.55)' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
              </div>
            </div>
            <div className={s.heroStats} data-rise="kpis">
              <div className={s.kpis}>
                <div className={s.kpi}><b>7 business days</b><span>to a live website</span></div>
                <div className={s.kpi}><b>AED pricing</b><span>quoted for UAE clients</span></div>
                <div className={s.kpi}><b>1 team</b><span>site, SEO and marketing</span></div>
                <div className={s.kpi}><b>4.1</b><span>on Trustpilot</span><Stars /></div>
              </div>
              <p className={s['hero-note']} data-rise="report"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m22 8-6 4 6 4z" /></svg><span>Our concierge team replies within 30 minutes, Monday to Friday, and works Gulf time zones. We don&apos;t have a Dubai office: everything runs by video call, WhatsApp and phone (<a href="tel:+923033720953">+92 303 372 0953</a>).</span></p>
            </div>
          </div>
        </section>

        <section className={shared.marq} aria-hidden="true" data-words="Dubai,Launch,Grow,Rank,Sell,Trust"></section>

        <section style={{ paddingTop: 58 }} data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>01</span>What we do in Dubai</span><h2>One team, one monthly plan: your site, your SEO and your marketing.</h2></div>
            <div className={shared.svGrid}>
              <div className={shared.svCard} data-reveal="up">
                <div className={shared.svImgWrap}><Image src={SERVICE_IMAGES[0].src} alt={SERVICE_IMAGES[0].alt} title={SERVICE_IMAGES[0].title} fill sizes="(max-width: 900px) 100vw, 33vw" /><span className={shared.svBadge} style={{ color: 'var(--deep)' }}>01</span></div>
                <div className={shared.svBody}>
                  <h3>Website design &amp; development in Dubai</h3>
                  <p>A complete business website — design, development, hosting, editor training — delivered in 7 business days once your details are provided. Built around how Dubai customers actually search and buy, not a generic template.</p>
                  <span className={shared.svTag} style={{ color: 'var(--deep)' }}>Every plan</span>
                </div>
              </div>
              <div className={shared.svCard} data-reveal="up">
                <div className={shared.svImgWrap}><Image src={SERVICE_IMAGES[1].src} alt={SERVICE_IMAGES[1].alt} title={SERVICE_IMAGES[1].title} fill sizes="(max-width: 900px) 100vw, 33vw" /><span className={shared.svBadge} style={{ color: 'var(--deep)' }}>02</span></div>
                <div className={shared.svBody}>
                  <h3>SEO company in Dubai</h3>
                  <p>SEO is built in from Boost up, with local SEO and Google Business Profile work. Growth and Platinum add a dedicated growth team and more content each month. As a <b>website development company in Dubai</b> that also handles SEO, we structure your pages around how your customers actually search, in your specific industry and area of the UAE.</p>
                  <span className={shared.svTag} style={{ color: 'var(--deep)' }}>Boost and up</span>
                </div>
              </div>
              <div className={shared.svCard} data-reveal="up">
                <div className={shared.svImgWrap}><Image src={SERVICE_IMAGES[2].src} alt={SERVICE_IMAGES[2].alt} title={SERVICE_IMAGES[2].title} fill sizes="(max-width: 900px) 100vw, 33vw" /><span className={shared.svBadge} style={{ color: 'var(--deep)' }}>03</span></div>
                <div className={shared.svBody}>
                  <h3>Digital marketing agency in Dubai</h3>
                  <p>On Platinum, the same team runs 20 social posts a month and an ad campaign (ad spend under Rs. 50,000, paid by you to the platform). Growth includes advice on email, social, ads, SEO and reputation. Your web developer and your marketing partner are the same team.</p>
                  <span className={shared.svTag} style={{ color: 'var(--deep)' }}>Growth &amp; Platinum</span>
                </div>
              </div>
            </div>

            <div className={shared.ctaBanner} style={{ background: 'var(--deep)' }} data-reveal="up">
              <span className={shared.ctaBannerIcon}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6" /></svg></span>
              <p>Need custom functionality — a booking system, a customer portal, deep integrations? We scope that separately, same as any proper software house would.</p>
              <a className={shared.btn} style={{ background: 'var(--gold)', color: '#16210b' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            </div>

            <div className={s.ec} data-reveal="up" style={{ marginTop: 20 }}>
              <div>
                <span className={s.eyebrow} style={{ justifyContent: 'flex-start', color: 'var(--gold)' }}><span className={s.num} style={{ background: 'var(--gold)', color: '#16210b' }}>02</span>Selling online</span>
                <h2>Ecommerce website development <em>in Dubai</em></h2>
                <p>Selling online in the UAE needs local payment context, not a theme bolted onto a template. Every plan can sell online, with multi-currency prices. Payment and shipping options for UAE customers depend on your business set-up, so we confirm them with you before we build.</p>
              </div>
              <div className={s.shop}>
                <span className={s.stamp}>Every plan</span>
                <div className={s.shTop}><span>Example store · multi-currency</span>
                  <span className={s.cur}>
                    <button type="button" data-on={cur === 'aed'} aria-pressed={cur === 'aed'} onClick={() => setCur('aed')}>AED</button>
                    <button type="button" data-on={cur === 'pkr'} aria-pressed={cur === 'pkr'} onClick={() => setCur('pkr')}>PKR</button>
                  </span>
                </div>
                <ul className={s.items}>
                  <li className={s.item}><span className={s.itemSwatch} style={{ background: 'linear-gradient(135deg,#e6c873,#c98a3d)' }} /><b>Oud gift set</b><span>{prices[0]}</span></li>
                  <li className={s.item}><span className={s.itemSwatch} style={{ background: 'linear-gradient(135deg,#10293D,#2a5170)' }} /><b>Abaya, navy</b><span>{prices[1]}</span></li>
                  <li className={s.item}><span className={s.itemSwatch} style={{ background: 'linear-gradient(135deg,#d6c7a3,#8a6514)' }} /><b>Date box</b><span>{prices[2]}</span></li>
                </ul>
                <ul className={s.pays}>
                  <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>Payment options</li>
                  <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 3h15v13H1z" /><path d="M16 8h4l3 3v5h-7z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>Shipping options</li>
                  <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6 9 17l-5-5" /></svg>Confirmed with you before we build</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#10293D">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>03</span>Pricing</span><h2>What does this cost <em>in Dubai?</em></h2></div>

            <div className={s.ptab} data-reveal="up">
              <table>
                <thead>
                  <tr><th scope="col">Plan</th><th scope="col">Launch</th><th scope="col">Boost</th><th scope="col">Growth</th><th scope="col" className={s.pl}>Platinum</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Monthly fee</th><td><b>Rs. 4,500</b><small>/ month</small></td><td><b>Rs. 15,600</b><small>/ month</small></td><td><b>Rs. 27,000</b><small>/ month</small></td><td><b>Rs. 55,000</b><small>/ month</small></td></tr>
                  <tr><th scope="row">One-time setup</th><td>Rs. 22,500</td><td>Rs. 22,500</td><td>Rs. 22,500</td><td>Rs. 140,000</td></tr>
                  <tr><th scope="row">Pages</th><td>Up to 10</td><td>Up to 30</td><td>50–100</td><td>Unlimited</td></tr>
                  <tr><th scope="row">Live in</th><td>7 business days</td><td>7 business days</td><td>7 business days</td><td>Up to 10 business days</td></tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td></td>
                    <td><a className={shared.priceBtn} style={{ color: '#003366' }} href="https://app.matjarx.com/signup?plan=launch&amp;source=marketing" target="_blank" rel="noopener">Choose Launch</a></td>
                    <td><a className={shared.priceBtn} style={{ color: '#003366' }} href="https://app.matjarx.com/signup?plan=pro&amp;source=marketing" target="_blank" rel="noopener">Choose Boost</a></td>
                    <td><a className={shared.priceBtn} style={{ color: '#003366' }} href="https://app.matjarx.com/signup?plan=growth&amp;source=marketing" target="_blank" rel="noopener">Choose Growth</a></td>
                    <td><a className={shared.priceBtn} style={{ background: 'var(--deep)', color: 'var(--gold)' }} href="https://app.matjarx.com/signup?plan=platinum&amp;source=marketing" target="_blank" rel="noopener">Talk to us</a></td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className={s.pcards}>
              <div className={s.pc}><h3>Launch</h3><dl><dt>Monthly fee</dt><dd><b>Rs. 4,500</b></dd><dt>One-time setup</dt><dd>Rs. 22,500</dd><dt>Pages</dt><dd>Up to 10</dd><dt>Live in</dt><dd>7 business days</dd></dl><a className={shared.priceBtn} style={{ color: '#003366' }} href="https://app.matjarx.com/signup?plan=launch&amp;source=marketing" target="_blank" rel="noopener">Choose Launch</a></div>
              <div className={s.pc}><h3>Boost</h3><dl><dt>Monthly fee</dt><dd><b>Rs. 15,600</b></dd><dt>One-time setup</dt><dd>Rs. 22,500</dd><dt>Pages</dt><dd>Up to 30</dd><dt>Live in</dt><dd>7 business days</dd></dl><a className={shared.priceBtn} style={{ color: '#003366' }} href="https://app.matjarx.com/signup?plan=pro&amp;source=marketing" target="_blank" rel="noopener">Choose Boost</a></div>
              <div className={s.pc}><h3>Growth</h3><dl><dt>Monthly fee</dt><dd><b>Rs. 27,000</b></dd><dt>One-time setup</dt><dd>Rs. 22,500</dd><dt>Pages</dt><dd>50–100</dd><dt>Live in</dt><dd>7 business days</dd></dl><a className={shared.priceBtn} style={{ color: '#003366' }} href="https://app.matjarx.com/signup?plan=growth&amp;source=marketing" target="_blank" rel="noopener">Choose Growth</a></div>
              <div className={`${s.pc} ${s.pcPlat}`}><h3>Platinum</h3><dl><dt>Monthly fee</dt><dd><b>Rs. 55,000</b></dd><dt>One-time setup</dt><dd>Rs. 140,000</dd><dt>Pages</dt><dd>Unlimited</dd><dt>Live in</dt><dd>Up to 10 business days</dd></dl><a className={shared.priceBtn} style={{ background: 'var(--gold)', color: '#16210b', borderColor: 'transparent' }} href="https://app.matjarx.com/signup?plan=platinum&amp;source=marketing" target="_blank" rel="noopener">Talk to us</a></div>
            </div>

            <p className={s.kpAsk} data-reveal="up">Not sure which plan fits? <a className={shared.priceNoteAsk} href="https://wa.me/923033720953" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" /></svg>Talk to us on WhatsApp</a></p>
            <p className={s.dpn} data-reveal="up">(Prices approximate, billed in PKR at the equivalent rate — see <a href="https://matjarx.com/pricing" target="_blank" rel="noopener">website packages</a> for the full PKR pricing and everything each plan includes.)</p>
          </div>
        </section>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>04</span>Why one team</span><h2 style={{ maxWidth: 900, margin: '0 auto' }}>Why work with one team <em>instead of three separate vendors</em></h2></div>
            <div className={s.otGrid}>
              <div className={s.otc} data-reveal="up">
                <span className={s.lab}>Three vendors</span>
                <CompareBadDiagram />
                <p><b style={{ color: 'var(--ink)' }}>Three disconnected relationships:</b> a developer builds the site, a separate SEO contractor optimizes it without full context, and a separate marketing agency runs ads pointing at a site neither of the other two understands deeply. Each handoff is a place for things to fall through.</p>
              </div>
              <div className={`${s.otc} ${s.otcGood}`} data-reveal="up">
                <span className={s.lab}>One team</span>
                <CompareGoodDiagram />
                <p><b>What one connected team changes:</b> when the same team builds your website, manages its SEO, and runs its marketing, there&apos;s no translation gap — the person optimizing your SEO already understands exactly how the site is built, and the person running your ads already knows what the site actually says.</p>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#10293D">
          <div className={shared.wrap}>
            <div className={`${s['sec-head']} ${s.secHeadRow}`} data-reveal="up">
              <div><span className={s.eyebrow}><span className={s.num}>05</span>UAE clients</span><h2>Real results <em>for UAE businesses</em></h2></div>
              <a className={shared.priceBtn} style={{ color: '#003366' }} href={routes.websiteExamples}>Website examples <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            </div>
            <div className={s.resultGrid} data-reveal="up">
              <div className={s.resultCard}>
                <div className={s.resultHead}><b>Wrapology.ae</b><span>PLATINUM PLAN · FIRST 3 MONTHS</span></div>
                <div className={s.tiles}>
                  <div className={`${s.tile} ${s.tileHi}`}><span className={s.tileIcon}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg></span><b>25</b><span>enquiries from Google search</span></div>
                  <div className={s.tile}><span className={s.tileIcon}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg></span><b>200+</b><span>chats from the Meta ads we run</span></div>
                  <div className={s.tile}><span className={s.tileIcon}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg></span><b>3</b><span>months</span></div>
                </div>
                <p className={s.sum}><b>Wrapology.ae</b>, a UAE vinyl-wrap and furniture lamination business on our Platinum plan, got 25 enquiries from Google search and 200+ chats from the Meta ads we run for them in its first three months.</p>
              </div>
              <div className={s.mv}>
                <div><span className={s.ml}>UAE client</span><h3>Matbakh Vibes</h3><p>Matbakh Vibes started getting orders within its first three months.</p></div>
                <div className={s.ord}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0" /></svg>
                  <span><b>Orders coming in</b><small>within the first three months</small></span>
                </div>
              </div>
            </div>
            <p className={s.both} data-reveal="up"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>Both are UAE-based MatjarX clients we actively manage.</p>
          </div>
        </section>

        <section data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>06</span>Why MatjarX</span><h2>Why MatjarX <em>over other options</em></h2></div>
            <div className={s.woxGrid}>
              <div className={s.woc} data-reveal="up"><span className={s.wl}>Typical Dubai agency</span><p>Many Dubai web design agencies charge a one-time project fee, then bill hosting and changes separately.</p></div>
              <div className={`${s.woc} ${s.wocUs}`} data-reveal="up">
                <span className={s.wl}>MatjarX</span>
                <span className={s.big}>Rs. 22,500<small>setup · Launch, Boost and Growth</small></span>
                <p>Our setup fee is Rs. 22,500 for Launch, Boost and Growth (Rs. 140,000 for Platinum), with hosting, changes and support included in the monthly fee rather than billed separately — one bill, one team.</p>
              </div>
            </div>
            <div className={s.checklist} data-reveal="up">
              <h3 style={{ color: 'var(--deep)' }}>What to check before hiring any Dubai agency</h3>
              <div className={s.checkGrid}>
                <div className={s.checkItem}><span className={s.checkNum}>1</span>Can they show real, live websites, not just mockups?</div>
                <div className={s.checkItem}><span className={s.checkNum}>2</span>Do you retain ownership of your domain and files?</div>
                <div className={s.checkItem}><span className={s.checkNum}>3</span>Is SEO genuinely understood, or a bolt-on?</div>
                <div className={s.checkItem}><span className={s.checkNum}>4</span>What happens after launch — is support included or billed separately?</div>
              </div>
            </div>
            <p className={s.yr} data-reveal="up">Our team has 7+ years of experience and has built 70,000+ websites, first under our US brand and now in Pakistan.</p>
          </div>
        </section>

        <section className={shared.faqSectionPad} data-tone="#F7EEDD">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}><span className={s.num}>07</span>Questions</span><h2>Dubai <em>questions</em></h2></div>
            <div className={s.faqGrid}>
              <div className={shared.faqSidebar} data-reveal="up">
                <div className={shared.faqSideRow}>
                  <span className={shared.faqSideIcon}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--deep)" strokeWidth="1.8"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg></span>
                  <div><b>Replies within 30 minutes</b><small>UAE and Gulf business hours</small></div>
                </div>
                <div className={shared.faqSideRow}>
                  <span className={shared.faqSideIcon}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--deep)" strokeWidth="1.8"><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m22 8-6 4 6 4z" /></svg></span>
                  <div><b>WhatsApp, phone or video call</b><small>+92 303 372 0953</small></div>
                </div>
                <a className={shared.priceBtn} style={{ color: '#0B6B38', borderColor: '#0B6B38' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
                <div className={s.flinks}>
                  <a href="https://matjarx.com/pricing" target="_blank" rel="noopener">Website packages <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                  <a href="https://matjarx.com/website-examples" target="_blank" rel="noopener">Website examples <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                  <a href="https://matjarx.com/blogs/local-seo-dubai" target="_blank" rel="noopener">Local SEO in Dubai <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
                </div>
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

        <section data-tone="#10293D">
          <div className={shared.wrap}>
            <div className={s.kcCard}>
              <div className={s.kcLeft}>
                <h2>Professional website done for you. 7-day turnaround.</h2>
                <p>No long-term contract. Cancel with 30 days&apos; notice. Unmatched customer service.</p>
                <p>Your website is the foundation of your online business. Let us build it for you — right, fast, and affordable.</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
                  <a className={`${shared['cta-orb']} ${shared['is-pale']}`} style={{ color: 'var(--deep)' }} href="https://app.matjarx.com/signup" target="_blank" rel="noopener">
                    <span className={shared['cta-orb-c']}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                    <span className={shared['cta-orb-t']}>Get my website in 7 days</span>
                  </a>
                  <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
                </div>
              </div>
              <div className={s.kcRight}>
                <span className={s.exploreLabel}>Explore</span>
                <div className={s.exploreGrid}>
                  <a href="https://matjarx.com/pricing" target="_blank" rel="noopener">Pricing</a>
                  <a href="https://matjarx.com/done-for-you-website" target="_blank" rel="noopener">Done-for-you website</a>
                  <a href="https://matjarx.com/local-national-and-global-seo" target="_blank" rel="noopener">SEO services</a>
                  <a href="https://matjarx.com/growth-marketing-service" target="_blank" rel="noopener">Growth marketing</a>
                  <a href="https://matjarx.com/website-examples" target="_blank" rel="noopener">Website examples</a>
                  <a href="https://matjarx.com/blogs/local-seo-dubai" target="_blank" rel="noopener">Local SEO in Dubai</a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </SiteChrome>
  )
}
