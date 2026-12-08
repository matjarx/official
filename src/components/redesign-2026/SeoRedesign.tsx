'use client'

// SEO services page (Dec 2026 redesign) -- reads as a data/analytics
// report: tabular, chart-forward, monochrome-plus-navy. Ported verbatim
// (copy, links, stats) from the client-approved Artifact preview at
// https://claude.ai/artifact/WV4tS6DEvDJubQFXZpiUFn (#page-seo).
//
// generateMetadata/canonical/revalidate stay in page.tsx, untouched.
// Structured data: this component emits the FAQPage schema itself
// (<FaqSchema>), matching what ServiceDetailSections.tsx emits for the
// template this page used to render.

import SiteChrome from '@/components/SiteChrome'
import FaqSchema from '@/components/FaqSchema'
import RedesignMotion from './RedesignMotion'
import s from './seo.module.css'
import shared from './redesign-shared.module.css'

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12 5 5L19 7" /></svg>
)

const ROOT_ID = 'page-seo-redesign'

const FAQS = [
  { question: 'How much does SEO cost in Pakistan?', answer: "Typically PKR 25,000 to 200,000+ a month, depending on your business size, competition and what's included. Ask for a written scope before comparing any two quotes." },
  { question: 'How long until I see results?', answer: "Early movement can show within 1–3 months, with meaningful ranking and traffic growth typically by 3–6 months. There's no guarantee beyond that — competition and your starting condition both matter." },
  { question: 'Can an agency guarantee a #1 ranking?', answer: "No legitimate provider can — nobody controls Google's algorithm. Be cautious of anyone who promises a specific ranking position." },
  { question: "What's the difference between SEO and AEO/GEO?", answer: 'SEO targets traditional search engine rankings; AEO and GEO focus on being found and cited correctly inside AI tools like ChatGPT and Gemini. The fundamentals — technical health, clear content, real authority — support both.' },
  { question: 'Should I hire a separate SEO agency if MatjarX built my website?', answer: 'Not necessarily — our Growth and Platinum plans include full SEO as part of the monthly fee, so your website and its SEO stay connected rather than managed by two separate teams. Add a separate agency only if you need work genuinely beyond that scope.' },
  { question: "What's included in local SEO specifically?", answer: 'Google Business Profile management, local citations, NAP consistency and genuine review generation — the things that actually move "near me" searches, not a generic city paragraph.' },
  { question: 'Can you handle multiple locations?', answer: 'Yes — each location gets its own accurate Google Business Profile and, where it makes sense, its own location-specific page, rather than one generic page covering every branch.' },
  { question: 'Google pe business kaise laye?', answer: 'Apni Google Business Profile ko claim aur verify karein, har field complete karein (categories, hours, photos), regularly posts karein, aur har review ka professional jawab dein. NAP (naam, address, number) har jagah same hona chahiye — website, profile aur directories mein.' },
]

export default function SeoRedesign() {
  return (
    <SiteChrome active="services">
      <div className={s.seo} id={ROOT_ID}>
      <RedesignMotion rootId={ROOT_ID} />
      <FaqSchema faqs={FAQS} />

        <section className={`${s.hero} ${shared.heroMotion}`} data-hero data-tone="#FCFAF3">
          <div className={s.in}>
            <div>
              <span className={s.kicker} data-rise="kicker">SEO services</span>
              <h1 data-rise="h1">SEO services in Pakistan: get found on Google, Maps and AI</h1>
              <p className={s.tagline} data-rise="tagline">Get found on Google, Maps and now, AI.</p>
              <p className={s.lead} data-rise="lead">SEO services in Pakistan are usually sold as a separate retainer. Here, SEO is built into your website plan and run by the same team that built your site — not handed off to a separate SEO agency in Pakistan.</p>
              <div className={s.ctas} data-rise="ctas">
                <a className={`${shared.btn} ${shared['btn-navy']}`} href="https://matjarx.com/pricing" target="_blank" rel="noopener">See pricing plans</a>
                <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
              </div>
              <div className={s.kpis} data-rise="kpis">
                <div className={s.kpi}><b data-count>900+</b><span>keywords ranking, one client</span></div>
                <div className={s.kpi}><b data-count>3–6 mo</b><span>to meaningful growth</span></div>
                <div className={s.kpi}><b data-count>7+ yrs</b><span>building websites</span></div>
              </div>
            </div>
            <div className={s.report} data-rise="report">
              <div className={s.bar}><span></span>search-console.matjarx-client.report</div>
              <div className={s.body}>
                <div className={s.row}><span>Total impressions</span><span className={s.num}>17.4K</span></div>
                <div className={s.row}><span>Total clicks</span><span className={s.num}>2.08K</span></div>
                <div className={s.chart}>
                  <svg viewBox="0 0 300 90" preserveAspectRatio="none" data-draw-in>
                    <polyline className="line-draw" points="0,70 40,66 80,60 120,55 160,42 200,34 240,22 300,10" fill="none" stroke="#2E6EA8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <polyline className="line-fill" points="0,70 40,66 80,60 120,55 160,42 200,34 240,22 300,10 300,90 0,90" fill="rgba(46,110,168,0.08)" stroke="none" />
                  </svg>
                </div>
                <div className={s.row}><span>Avg. position <span className={s.tag}>8.1</span></span><span className={s.num}>900+ kw</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className={shared.marq} aria-hidden="true" data-words="Rankings,Traffic,Visibility,AI search,Keywords,Clicks"></section>

        <section data-tone="#F3F7FB">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}>Audit sheet</span><h2>Six things most &quot;SEO packages&quot; leave vague</h2></div>
            <div className={s['audit-table']}>
              <div className={s['audit-row']} data-reveal="up"><span className={s.ix}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2-2Z" /></svg></span><h3>Technical health</h3><p>Crawlability, indexing, broken links, redirects and mobile usability.</p></div>
              <div className={s['audit-row']} data-reveal="up"><span className={s.ix}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M7 3h7l4 4v14H7V3Zm7 0v4h4" /></svg></span><h3>On-page optimization</h3><p>Titles, headings, meta descriptions and internal links.</p></div>
              <div className={s['audit-row']} data-reveal="up"><span className={s.ix}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 20l4-1 11-11-3-3L5 16l-1 4Z" /></svg></span><h3>Content strategy</h3><p>Service pages, blog posts and FAQs built around what your customers actually search for.</p></div>
              <div className={s['audit-row']} data-reveal="up"><span className={s.ix}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></svg></span><h3>Local SEO</h3><p>Google Business Profile management, local citations and location-specific content.</p></div>
              <div className={s['audit-row']} data-reveal="up"><span className={s.ix}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M10 14a5 5 0 0 1 0-7l2-2a5 5 0 0 1 7 7l-1 1M14 10a5 5 0 0 1 0 7l-2 2a5 5 0 0 1-7-7l1-1" /></svg></span><h3>Link building</h3><p>References from relevant, credible websites, never bulk packages.</p></div>
              <div className={s['audit-row']} data-reveal="up"><span className={s.ix}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" /></svg></span><h3>AI search visibility (AEO/GEO)</h3><p>Structuring content so tools like ChatGPT and Gemini can find and cite your business directly.</p></div>
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }} data-tone="#FCFAF3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}>Market rates, not our price</span><h2>What does SEO typically cost in Pakistan?</h2></div>
            <div className={s['rate-strip']}>
              <div className={s['rate-row']} data-reveal="up"><span className={s.rt}>Local, single-location business</span><span className={s.rp}>PKR 25–50K<small>/mo</small></span><span className={s.rd}>Audit, core keywords, local listings, basic reporting</span></div>
              <div className={s['rate-row']} data-reveal="up"><span className={s.rt}>Growing small business</span><span className={s.rp}>PKR 40–80K<small>/mo</small></span><span className={s.rd}>Broader keyword targeting, regular content, technical fixes</span></div>
              <div className={s['rate-row']} data-reveal="up"><span className={s.rt}>Competitive or national campaign</span><span className={s.rp}>PKR 100–200K+<small>/mo</small></span><span className={s.rd}>Content at scale, link building, multi-location SEO</span></div>
            </div>
            <p style={{ margin: '14px 2px 0', fontSize: 13.5, color: 'var(--rdx-ink-soft)', maxWidth: '70ch' }}>Compiled from multiple Pakistani SEO agencies&apos; and marketing publications&apos; published pricing, reviewed 25 Oct 2026. These are market ranges, not a MatjarX quote. See our full <a href="https://matjarx.com/blogs/seo-cost-in-pakistan" target="_blank" rel="noopener" style={{ color: 'var(--acc)', fontWeight: 700 }}>SEO cost in Pakistan</a> breakdown, or <strong>scroll down for what we actually charge.</strong></p>
          </div>
        </section>

        <section style={{ paddingTop: 0 }} data-tone="#EEF4EE">
          <div className={`${shared.wrap} ${s['two-col']}`}>
            <div className={s.panel} data-reveal="up">
              <h3 style={{ fontFamily: 'var(--rdx-display)', marginBottom: 16, fontSize: 18 }}>What you should actually get for that price</h3>
              <ul className={s.checklist}>
                <li><Check /><strong>Written deliverables</strong> — exactly what&apos;s included, not vague language like &quot;ongoing optimization.&quot;</li>
                <li><Check /><strong>Realistic timelines</strong> — early movement in 1–3 months, meaningful growth in 3–6 months, and no guarantees beyond that.</li>
                <li><Check /><strong>Transparency and reporting</strong> — access to your own Google Analytics and Search Console.</li>
              </ul>
            </div>
            <div className={s.panel} data-reveal="up">
              <h3 style={{ fontFamily: 'var(--rdx-display)', marginBottom: 16, fontSize: 18 }}>How SEO differs by business type</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div><span className={s.eyebrow} style={{ marginBottom: 4, display: 'block' }}>Local businesses</span><p style={{ margin: 0, fontSize: 14, color: 'var(--rdx-ink-soft)' }}>City-specific visibility, an accurate Google Business Profile and NAP consistency across directories — see our full <a href="https://matjarx.com/blogs/local-seo-for-small-business-guide" target="_blank" rel="noopener" style={{ color: 'var(--acc)', fontWeight: 700 }}>local SEO guide</a> for local SEO services done properly.</p></div>
                <div><span className={s.eyebrow} style={{ marginBottom: 4, display: 'block' }}>E-commerce stores</span><p style={{ margin: 0, fontSize: 14, color: 'var(--rdx-ink-soft)' }}>Clean navigation, crawlable filters and the right structured data, with platform-specific review for Shopify or WooCommerce.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }} data-tone="#FCFAF3">
          <div className={`${shared.wrap} ${s['two-col']}`}>
            <div className={s.panel} data-reveal="up">
              <h3 style={{ fontFamily: 'var(--rdx-display)', marginBottom: 16, fontSize: 18 }}>What you get every month</h3>
              <ul className={s.checklist}>
                <li><Check />A written monthly report connecting completed work to real Search Console and Analytics numbers, not a task list.</li>
                <li><Check />Ongoing technical fixes as they come up — broken links, speed issues, new crawl errors.</li>
                <li><Check />Content published against a real keyword plan, not ad hoc topics.</li>
                <li><Check />Google Business Profile posts and monitoring.</li>
                <li><Check />A monthly call or written check-in on what moved and what&apos;s next, on Growth and Platinum.</li>
              </ul>
            </div>
            <div className={s.panel} data-reveal="up">
              <h3 style={{ fontFamily: 'var(--rdx-display)', marginBottom: 16, fontSize: 18 }}>How to choose an SEO company in Pakistan</h3>
              <p style={{ margin: '0 0 14px', fontSize: 14, color: 'var(--rdx-ink-soft)' }}>Choosing an SEO company in Pakistan comes down to a handful of real checks, not a list of awards or client logos.</p>
              <ul className={s.checklist}>
                <li><Check /><strong>Ask what&apos;s actually included</strong> — technical work, content, local SEO and link building are each separate jobs; a vague &quot;we do SEO&quot; answer isn&apos;t enough.</li>
                <li><Check /><strong>Ask who does the work</strong> — in-house staff, freelancers, or outsourced to another provider.</li>
                <li><Check /><strong>Ask for one real, dated result</strong> — not a testimonial, an actual number over an actual period.</li>
                <li><Check /><strong>Confirm you keep access</strong> — to your own Google Analytics, Search Console and Google Business Profile, regardless of who you hire.</li>
                <li><Check /><strong>Check the timeline they&apos;re promising</strong> — anyone claiming fast, guaranteed rankings is a red flag, not a selling point.</li>
              </ul>
            </div>
          </div>
        </section>

        <section style={{ paddingTop: 0 }} data-tone="#071826">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}>Step by step</span><h2>Google Business Profile management</h2></div>
            <div className={s.steps}>
              <div className={s.s}><h4>Claim &amp; verify</h4><p>Using Google&apos;s current method for your business type</p></div>
              <div className={s.s}><h4>Complete every field</h4><p>Categories, areas, hours, photos, a real description</p></div>
              <div className={s.s}><h4>Post regularly</h4><p>Offers and updates, so it doesn&apos;t look abandoned</p></div>
              <div className={s.s}><h4>Respond to reviews</h4><p>Every one, positive or negative, professionally</p></div>
              <div className={s.s}><h4>Keep NAP consistent</h4><p>Name, address, phone — matching everywhere</p></div>
              <div className={s.s}><h4>Monitor monthly</h4><p>Calls, directions and clicks, alongside your SEO</p></div>
            </div>
            <p style={{ margin: '16px 2px 0', fontSize: 13.5, color: 'var(--rdx-ink-soft)' }}>See our full <a href="https://matjarx.com/blogs/google-business-profile-setup-pakistan" target="_blank" rel="noopener" style={{ color: 'var(--acc)', fontWeight: 700 }}>Google Business Profile setup guide</a> for the verification process in detail.</p>
          </div>
        </section>

        <section data-tone="#FCFAF3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}>Pricing</span><h2>How our SEO plans work</h2></div>
            <div className={s['pricing-strip']}>
              <div className={s.plan} data-reveal="up"><h3>Boost</h3><div className={s.price}>Rs. 15,600<span>/mo + Rs. 22,500 setup</span></div><ul><li>Local SEO</li><li>Google Business Profile</li><li>2 GBP posts/month</li></ul></div>
              <div className={`${s.plan} ${s.hi}`} data-reveal="up"><span className={s.badge}>Most popular</span><h3>Growth</h3><div className={s.price}>Rs. 27,000<span>/mo + Rs. 22,500 setup</span></div><ul><li>Full SEO</li><li>3 blog posts/month</li><li>10 backlinks a month</li><li>Dedicated expert + monthly 1-on-1</li></ul></div>
              <div className={s.plan} data-reveal="up"><h3>Platinum</h3><div className={s.price}>Rs. 55,000<span>/mo + Rs. 140,000 setup</span></div><ul><li>Full SEO</li><li>20 social media posts/month</li><li>1 managed ad campaign (spend under Rs. 50,000, paid by you to the platform)</li></ul></div>
            </div>
            <p style={{ margin: '16px 2px 0', fontSize: 13.5, color: 'var(--rdx-ink-soft)' }}>Not sure which plan fits? <a href="https://wa.me/923033720953" target="_blank" rel="noopener" style={{ color: '#25D366', fontWeight: 700, textDecoration: 'none' }}>Ask us on WhatsApp →</a></p>
            <div className={s.steps}>
              <div className={s.s}><h4>Audit</h4><p>Technical &amp; content baseline</p></div>
              <div className={s.s}><h4>Fix</h4><p>Priority issues resolved first</p></div>
              <div className={s.s}><h4>Build</h4><p>Pages optimized, content live</p></div>
              <div className={s.s}><h4>Grow</h4><p>Content and links compound</p></div>
              <div className={s.s}><h4>Report</h4><p>Monthly, real Search Console data</p></div>
            </div>
          </div>
        </section>

        <section data-tone="#FCFAF3">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}>Reviews</span><h2>What clients say</h2></div>
            <div className={s['reviews-grid']}>
              <div className={s['review-card']} data-reveal="up"><p>&ldquo;Amazing team to work, our SEO metrics improved dramatically as soon as we got MatjarX onboard. Highly recommended.&rdquo;</p><div className={s.who}><span className={s.av}>SK</span><span className={s['who-text']}>Syed K.<span>Trustpilot, Aug 2026</span></span></div></div>
            </div>
            <span className={s['review-label']}>Reviews of our team from international clients (Clutch)</span>
            <div className={s['reviews-grid']}>
              <div className={s['review-card']} data-reveal="up"><p>&ldquo;We were impressed with their work ethics, honesty, and professionalism.&rdquo;</p><div className={s.who}><span className={s.av}>SS</span><span className={s['who-text']}>Steve Smith<span>Co-Founder &amp; CEO, Watkins Home Goods (e-commerce, Texas)</span></span></div></div>
              <div className={s['review-card']} data-reveal="up"><p>&ldquo;They were creative, smart, and extremely patient with a novice like me.&rdquo;</p><div className={s.who}><span className={s.av}>BR</span><span className={s['who-text']}>Bhavana Rangaraj<span>Director, Praroha Yoga Studio (Texas)</span></span></div></div>
            </div>
          </div>
        </section>

        <section data-tone="#071826">
          <div className={shared.wrap}>
            <div className={s.proof}>
              <div className={s['proof-left']}>
                <h2>90 days, real numbers</h2>
                <p>We don&apos;t publish client numbers without permission to use their name — so here&apos;s the honest, anonymized version from an ongoing client relationship.</p>
                <div className={s['stat-grid']}>
                  <div className={s.stat}><b>17.4K</b><span>impressions</span></div>
                  <div className={s.stat}><b>2.08K</b><span>clicks</span></div>
                  <div className={s.stat}><b>12%</b><span>CTR</span></div>
                  <div className={s.stat}><b>8.1</b><span>avg. position</span></div>
                  <div className={s.stat}><b>900+</b><span>keywords</span></div>
                  <div className={s.stat}><b>Rs 537K</b><span>sales, 19 orders</span></div>
                </div>
              </div>
              <div className={s['proof-right']}>
                <div className={s['chart-wrap']}>
                  <svg viewBox="0 0 440 180" className={s['seo-chart']} role="img" aria-label="Daily impressions climbing from around 135 a day to over 275 a day across the 90-day period">
                    <line x1="10" y1="140" x2="420" y2="140" stroke="rgba(255,255,255,.18)" />
                    <rect x="10" y="91" width="44" height="49" rx="5" fill="rgba(255,255,255,.35)" /><text x="32" y="83" className="bv">135</text><text x="32" y="158" className="bl">Day 1</text>
                    <rect x="74" y="87" width="44" height="53" rx="5" fill="rgba(255,255,255,.4)" /><text x="96" y="79" className="bv">148</text><text x="96" y="158" className="bl">18</text>
                    <rect x="138" y="80" width="44" height="60" rx="5" fill="rgba(255,255,255,.5)" /><text x="160" y="72" className="bv">165</text><text x="160" y="158" className="bl">36</text>
                    <rect x="202" y="69" width="44" height="71" rx="5" fill="rgba(255,255,255,.62)" /><text x="224" y="61" className="bv">195</text><text x="224" y="158" className="bl">54</text>
                    <rect x="266" y="57" width="44" height="83" rx="5" fill="rgba(255,255,255,.8)" /><text x="288" y="49" className="bv">230</text><text x="288" y="158" className="bl">72</text>
                    <rect x="330" y="40" width="44" height="100" rx="5" fill="#CFE8D1" /><text x="352" y="32" className="bv">278</text><text x="352" y="158" className="bl">Day 90</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#FCFAF3">
          <div className={`${shared.wrap} ${s['two-col']}`}>
            <div className={s.panel} data-reveal="up">
              <h3 style={{ fontFamily: 'var(--rdx-display)', marginBottom: 16, fontSize: 18 }}>What to check before hiring any SEO provider</h3>
              <ul className={s.checklist}>
                <li><Check />How will they choose your target keywords?</li>
                <li><Check />What&apos;s the proposal&apos;s actual scope?</li>
                <li><Check />Who writes content, who implements fixes?</li>
                <li><Check />Rankings alone, or real traffic and enquiries?</li>
                <li><Check />Any guaranteed-ranking promises? (red flag)</li>
              </ul>
            </div>
            <div className={s.panel} data-reveal="up">
              <h3 style={{ fontFamily: 'var(--rdx-display)', marginBottom: 6, fontSize: 18 }}>Frequently asked questions</h3>
              <div className={s.faq} data-faq>
                {FAQS.map((f, i) => (
                  <div key={f.question} className={s['faq-item']} data-faq-item data-open={i === 0 ? 'true' : 'false'}>
                    <button type="button">{f.question}<svg className={s.chev} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg></button>
                    <div className={s.a}><p>{f.answer}</p></div>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 14, fontSize: 13, color: '#6b584a' }}>Still have questions? <a href="https://wa.me/923033720953" target="_blank" rel="noopener" style={{ color: '#1da851', fontWeight: 700 }}>Chat with us on WhatsApp →</a></p>
            </div>
          </div>
        </section>

        <section data-tone="#F4F2AE">
          <div className={shared.wrap}>
            <div className={s.closing}>
              <h2>Want SEO built in, not bolted on?</h2>
              <p>Our team has 7+ years of experience and has built 70,000+ websites, first under our US brand and now in Pakistan.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                <a className={`${shared['cta-orb']} ${shared['is-navy']}`} href="https://matjarx.com/complete-website-audit-for-organic-visibility" target="_blank" rel="noopener">
                  <span className={shared['cta-orb-c']}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                  <span className={shared['cta-orb-t']}>Check your website&apos;s SEO for free, within 24 hours</span>
                </a>
                <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
              </div>
              <p style={{ marginTop: 4, fontSize: 13, color: '#33485B' }}>Also running ads? <a href="https://matjarx.com/growth-marketing-service" target="_blank" rel="noopener" style={{ color: '#2E6EA8', fontWeight: 700 }}>See Growth marketing</a> · Based in Karachi? <a href="https://matjarx.com/website-design-karachi" target="_blank" rel="noopener" style={{ color: '#2E6EA8', fontWeight: 700 }}>See Website design in Karachi</a></p>
            </div>
          </div>
        </section>

      </div>
    </SiteChrome>
  )
}
