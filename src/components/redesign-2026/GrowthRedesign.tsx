'use client'

// Growth marketing services page (Dec 2026 redesign) -- a social/ads
// creative-wall look: tilted phone-mockup collage, punchy accent color.
// Ported verbatim (copy, links, stats) from the client-approved Artifact
// preview at https://claude.ai/artifact/WV4tS6DEvDJubQFXZpiUFn (#page-growth).
//
// generateMetadata/canonical/revalidate stay in page.tsx, untouched.
// Structured data: this component emits the FAQPage schema itself
// (<FaqSchema>).

import Image from 'next/image'
import SiteChrome from '@/components/SiteChrome'
import FaqSchema from '@/components/FaqSchema'
import RedesignMotion from './RedesignMotion'
import s from './growth.module.css'
import shared from './redesign-shared.module.css'

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12 5 5L19 7" /></svg>
)

const ROOT_ID = 'page-growth-redesign'

const FAQS = [
  { question: 'How much does digital marketing cost?', answer: 'Agency management fees in Pakistan often start around PKR 20,000–35,000 a month, separate from your ad spend, and full-service packages cost more depending on scope. Our Growth plan (Rs. 27,000/mo) includes marketing advice and 3 blog posts a month; Platinum (Rs. 55,000/mo) adds 1 managed ad campaign.' },
  { question: 'Facebook ads or TikTok first?', answer: 'Most small businesses start with Facebook/Instagram — smaller test budgets, and a format that works well for WhatsApp-driven enquiries.' },
  { question: 'Do I own my ad accounts?', answer: 'You should — confirm this in writing before signing. An agency retaining control of your Meta Business Manager or TikTok Ads account is a real risk if the relationship ends.' },
  { question: "What's the difference between social media management and ads management?", answer: 'Social media management covers organic content and posting; ads management specifically handles paid campaigns, budgets, and targeting — some agencies offer only one, others both.' },
  { question: "Is digital marketing included in MatjarX's website plans?", answer: 'Yes. Growth includes marketing advice, a monthly 1-on-1 and 3 blog posts a month. Platinum adds 20 social media posts a month and 1 ad campaign designed and managed for you each month, so your website and marketing are run by one team.' },
  { question: 'Facebook ads kaise chalaye?', answer: 'Pehle ek clear offer aur 2–3 creatives choose karein, chhote daily budget se test shuru karein, aur likes ke bajaye asli enquiries track karein. Jo ad acha perform kare, usi par budget badhayein. Platinum plan mein hum 1 campaign aap ke liye manage karte hain.' },
]

function Collage() {
  return (
    <>
      <div className={s.collage}>
        <div className={s.phone + ' ' + s.p1} style={{ background: 'linear-gradient(160deg,#2E6EA8,#16314d)' }}>
          <div className={s.scr}><Image src="/redesign-2026/template-boutique-fashion.webp" alt="A real MatjarX template: a boutique fashion store's mobile homepage" width={150} height={195} /><span>The actual site we&apos;d build you</span></div>
        </div>
        <div className={s.phone + ' ' + s.p2} style={{ background: 'linear-gradient(160deg,var(--rdx-moss),#696d34)' }}>
          <div className={s.scr}><Image src="/redesign-2026/template-salon.webp" alt="A real MatjarX template: a salon's mobile homepage" width={166} height={215} /><span>Then run social and ads on top of it</span></div>
        </div>
        <div className={s.phone + ' ' + s.p3} style={{ background: 'linear-gradient(160deg,#E85D4C,#7a271c)' }}>
          <div className={s.scr}><Image src="/redesign-2026/template-beauty-brand.webp" alt="A real MatjarX template: a beauty brand's mobile homepage" width={150} height={195} /><span>One team, one connected result</span></div>
        </div>
      </div>
      <div className={s['collage-m']}>
        <div className={s['shot-card']}><Image src="/redesign-2026/template-boutique-fashion.webp" alt="A real MatjarX template: a boutique fashion store's mobile homepage" width={170} height={210} /><span>The actual site we&apos;d build you</span></div>
        <div className={s['shot-card']}><Image src="/redesign-2026/template-salon.webp" alt="A real MatjarX template: a salon's mobile homepage" width={170} height={210} /><span>Then run social and ads on top of it</span></div>
        <div className={s['shot-card']}><Image src="/redesign-2026/template-beauty-brand.webp" alt="A real MatjarX template: a beauty brand's mobile homepage" width={170} height={210} /><span>One team, one connected result</span></div>
      </div>
    </>
  )
}

export default function GrowthRedesign() {
  return (
    <SiteChrome active="services">
      <div className={s.growth} id={ROOT_ID}>
      <RedesignMotion rootId={ROOT_ID} />
      <FaqSchema faqs={FAQS} />

        <section className={`${s.hero} ${shared.heroMotion}`} data-hero data-tone="#2a1410">
          <div className={s.in}>
            <div>
              <span className={s.kicker} data-rise="kicker">Growth marketing</span>
              <h1 data-rise="h1">Digital marketing agency in Pakistan for social media, ads and SEO</h1>
              <p className={s.tagline} data-rise="tagline">Run your socials and ads without hiring a team.</p>
              <p className={s.lead} data-rise="lead">Social media, Meta ads, TikTok ads and reporting — built into your Growth and Platinum plans, run by the same team that built your site.</p>
              <div className={s.ctas} data-rise="ctas">
                <a className={`${shared.btn} ${shared['btn-primary']}`} href="https://matjarx.com/pricing" target="_blank" rel="noopener">See pricing plans</a>
                <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
              </div>
              <div className={s.kpis} data-rise="kpis">
                <div className={s.kpi}><b data-count>Rs 724K</b><span>Meta Ads sales, one client</span></div>
                <div className={s.kpi}><b>1 team</b><span>site, SEO and ads together</span></div>
                <div className={s.kpi}><b data-count>7+ yrs</b><span>building websites</span></div>
              </div>
            </div>
            <Collage />
          </div>
        </section>

        <section className={shared.marq} aria-hidden="true" data-words="Reach,Engagement,Ad spend,Sales,Reporting,Growth"></section>

        <section data-tone="#FFF9F0">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}>Who runs it</span><h2>One dedicated manager, not a ticket queue</h2></div>
            <div className={s['agent-panel']} data-reveal="up">
              <div className={s['agent-figure']}>
                <svg viewBox="0 0 220 220" aria-hidden="true">
                  <circle cx="110" cy="110" r="108" fill="rgba(255,255,255,.05)" />
                  <circle cx="110" cy="110" r="78" fill="url(#agentGrad)" />
                  <defs><linearGradient id="agentGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E85D4C" /><stop offset="1" stopColor="#7a271c" /></linearGradient></defs>
                  <path d="M70,150 Q70,104 110,104 Q150,104 150,150" fill="#fff5f0" />
                  <circle cx="110" cy="86" r="34" fill="#fff5f0" />
                  <path d="M80,78 a30,30 0 0 1 60,0" fill="none" stroke="#2B330F" strokeWidth="7" strokeLinecap="round" />
                  <ellipse cx="80" cy="90" rx="9" ry="13" fill="#2B330F" />
                  <ellipse cx="140" cy="90" rx="9" ry="13" fill="#2B330F" />
                  <path d="M140,96 Q146,118 122,122" fill="none" stroke="#2B330F" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="122" cy="122" r="5" fill="#2B330F" />
                  <path d="M96,96 q14,10 28,0" fill="none" stroke="#7a271c" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </div>
              <div className={s['agent-stats']}>
                <p className={s['agent-lede']}>Every client gets one person who knows their account — not a rotating queue of support tickets. They plan your content and campaigns, report every month on enquiries and sales, and are on a 1-on-1 call with you monthly.</p>
                <div className={s['agent-figure-stat']}>
                  <div className={s['agent-figure-stat-label']}>Enquiries and sales, tracked and reported monthly</div>
                  <svg className={s['agent-spark']} viewBox="0 0 220 70" preserveAspectRatio="none" aria-hidden="true">
                    <polyline points="0,58 40,50 80,52 120,34 160,22 220,6" fill="none" stroke="var(--rdx-moss)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    <polyline points="0,58 40,50 80,52 120,34 160,22 220,6 220,70 0,70" fill="rgba(105,109,52,.18)" stroke="none" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#FFF9F0">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}>What we run</span><h2>Channel by channel</h2></div>
            <div className={s['channel-list']}>
              <div className={s['channel-row']} data-reveal="up"><span className={s.ix}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 20V6M4 6l7 4 9-5v9l-9 5-7-4Z" /></svg></span><h4>Facebook &amp; Instagram</h4><p>Content calendar, posting, and community engagement — the starting point for most small businesses.</p></div>
              <div className={s['channel-row']} data-reveal="up"><span className={s.ix}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M8 5v14l11-7-11-7Z" /></svg></span><h4>TikTok</h4><p>Native-style, fast-paced video, suited to visual, affordably priced products — shorter test cycles, cheaper creative, a younger audience.</p></div>
              <div className={s['channel-row']} data-reveal="up"><span className={s.ix}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M4 6h16v12H4V6Zm0 0 8 7 8-7" /></svg></span><h4>Email</h4><p>Welcome series, promotional campaigns, and list-building — often the highest-return channel once it&apos;s actually set up.</p></div>
              <div className={s['channel-row']} data-reveal="up"><span className={s.ix}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 7H6" /><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></svg></span><h4>E-commerce channels</h4><p>Your product catalogue synced across Facebook, Instagram and Google Shopping from one inventory (Platinum).</p></div>
            </div>
            <p style={{ margin: '14px 2px 0', fontSize: 13.5, color: 'var(--rdx-ink-soft)', maxWidth: '70ch' }}>On Growth, your marketing partner plans and advises on each channel. On Platinum, our team creates 20 posts a month and designs and runs 1 ad campaign for you.</p>
          </div>
        </section>

        <section data-tone="#FFF9F0">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}>How it works</span><h2>How ads management works</h2></div>
            <div className={s.steps}>
              <div className={s.s}><h4>Audit</h4><p>Past ad activity and current social presence</p></div>
              <div className={s.s}><h4>Strategy</h4><p>Target platforms, audience, a real budget</p></div>
              <div className={s.s}><h4>Create</h4><p>Content matched to each platform&apos;s format</p></div>
              <div className={s.s}><h4>Launch &amp; test</h4><p>Small test budget, measure real enquiries</p></div>
              <div className={s.s}><h4>Scale</h4><p>Increase what converts, pause what doesn&apos;t</p></div>
              <div className={s.s}><h4>Report</h4><p>Monthly, real enquiries and sales</p></div>
            </div>
            <p style={{ margin: '16px 2px 0', fontSize: 13.5, color: 'var(--rdx-ink-soft)' }}>Genuine ads management, distinct from social media management — see the FAQ below on the difference.</p>
          </div>
        </section>

        <section data-tone="#FFF9F0">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}>Where to start</span><h2>Meta or TikTok first?</h2></div>
            <div className={s.vs}>
              <div style={{ background: '#fff', border: '1px solid var(--rdx-line)', borderRadius: 18, padding: 22 }} data-reveal="up"><h4 style={{ fontSize: 16, marginBottom: 8 }}>Start with Facebook &amp; Instagram</h4><p style={{ fontSize: 14, color: 'var(--rdx-ink-soft)', margin: 0 }}>Smaller test budgets, and a format that works well for WhatsApp-driven enquiries — the right starting point for most small businesses.</p></div>
              <div style={{ background: 'var(--rdx-ink)', color: '#fff', borderRadius: 18, padding: 22 }} data-reveal="up"><h4 style={{ fontSize: 16, marginBottom: 8, color: '#fff' }}>Add TikTok once you&apos;re ready</h4><p style={{ fontSize: 14, color: 'rgba(255,255,255,.75)', margin: 0 }}>Worth adding once you have a working video and a larger budget. See our full <a href="https://matjarx.com/blogs/meta-vs-tiktok-ads-cost" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>Facebook vs TikTok ads cost comparison</a> for the actual numbers.</p></div>
            </div>
          </div>
        </section>

        <section data-tone="#FFF9F0">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}>Market rates, not our price</span><h2>What this actually costs in Pakistan</h2></div>
            <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--rdx-ink-soft)', maxWidth: '68ch' }}>Agency management fees in Pakistan are often quoted from PKR 20,000–35,000+ a month for social media and ads, separate from ad spend. Full-service packages covering several platforms, content and ads cost more, depending on scope. <em>(Source: our <a href="https://matjarx.com/blogs/meta-vs-tiktok-ads-cost" target="_blank" rel="noopener" style={{ color: 'var(--acc)', fontWeight: 700 }}>Facebook vs TikTok ads cost guide</a>, checked Oct 2026.)</em></p>
            <p style={{ margin: '14px 0 0', fontSize: 13.5, color: 'var(--rdx-ink-soft)', maxWidth: '70ch' }}>Ad spend should always be billed separately and transparently — if a quoted package doesn&apos;t clearly separate the management fee from the ad budget, ask before you sign. <strong>Scroll down for our actual plans.</strong></p>
          </div>
        </section>

        <section style={{ paddingTop: 0 }} data-tone="#FFF9F0">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}>Already on a plan?</span><h2>How our plans include digital marketing</h2></div>
            <div className={s['pricing-grid']} style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}>
              <div className={s.plan} data-reveal="up"><h3>Growth</h3><div className={s.price}>Rs. 27,000<span style={{ fontSize: 11, fontWeight: 400 }}> + setup</span></div><ul><li>SEO, 3 blog posts a month</li><li>Monthly 1-on-1</li><li>Advice on social, ads, email and reputation</li></ul></div>
              <div className={`${s.plan} ${s.hi}`} data-reveal="up"><span className={s.badge}>Full service</span><h3>Platinum</h3><div className={s.price}>Rs. 55,000<span style={{ fontSize: 11, fontWeight: 400 }}> + setup</span></div><ul><li>Everything in Growth</li><li>20 social media posts a month</li><li>1 ad campaign designed and managed for you each month (spend under Rs. 50,000, paid directly to the platform)</li></ul></div>
            </div>
            <p style={{ margin: '16px 2px 0', fontSize: 13.5, color: 'var(--rdx-ink-soft)' }}>Not sure which plan fits? <a href="https://wa.me/923033720953" target="_blank" rel="noopener" style={{ color: '#1da851', fontWeight: 700, textDecoration: 'none' }}>Ask us on WhatsApp →</a></p>
          </div>
        </section>

        <section data-tone="#FFF9F0">
          <div className={shared.wrap}>
            <div className={s['sec-head']} data-reveal="up"><span className={s.eyebrow}>What to expect</span><h2>Your first 5 months</h2></div>
            <div className={s['month-table']}>
              <div className={s['month-row']} data-reveal="up"><span className={s.ix}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M4 20l4-1 11-11-3-3L5 16l-1 4Z" /></svg></span><b>Month 1</b><h4>Brand &amp; positioning</h4><p>A clear positioning statement and message for your marketing channels</p></div>
              <div className={s['month-row']} data-reveal="up"><span className={s.ix}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M12 17.3 6.2 20.5l1.1-6.5L2.5 9.3l6.5-.9L12 2.5l3 5.9 6.5.9-4.8 4.7 1.1 6.5Z" /></svg></span><b>Month 2</b><h4>Reputation</h4><p>A review collection system running, with professional responses</p></div>
              <div className={s['month-row']} data-reveal="up"><span className={s.ix}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M4 6h16v12H4V6Zm0 0 8 7 8-7" /></svg></span><b>Month 3</b><h4>Email marketing</h4><p>Your email platform set up, a welcome series live, first campaign sent</p></div>
              <div className={s['month-row']} data-reveal="up"><span className={s.ix}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M4 20V6M4 6l7 4 9-5v9l-9 5-7-4Z" /></svg></span><b>Month 4</b><h4>Social media</h4><p>A content calendar running, with consistent posting</p></div>
              <div className={s['month-row']} data-reveal="up"><span className={s.ix}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M12 21s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></svg></span><b>Month 5</b><h4>SEO</h4><p>Keyword-optimised content published and on-page SEO in place</p></div>
            </div>
            <p style={{ margin: '14px 2px 0', fontSize: 13, color: 'var(--rdx-ink-soft)' }}>Work continues monthly after month 5.</p>
          </div>
        </section>

        <section data-tone="#04121F">
          <div className={shared.wrap}>
            <div className={s.proof}>
              <div className={s['proof-left']}>
                <h2>A real result, not a testimonial</h2>
                <p>90 days, real anonymized data — a channel-by-channel comparison, not a cherry-picked number.</p>
                <div className={s['stat-row']}>
                  <div className={s.stat}><b data-count>Rs 724K</b><span>Meta Ads, 27 orders</span></div>
                  <div className={s.stat}><b data-count>Rs 958K</b><span>Instagram (organic)</span></div>
                  <div className={s.stat}><b data-count>Rs 537K</b><span>Google (organic)</span></div>
                </div>
              </div>
              <div className={s['proof-right']}>
                <div className={s['chart-wrap']}>
                  <svg viewBox="0 0 480 150" className={s['bar-chart']} role="img" aria-label="Sales by channel: Meta Ads Rs 724K, Instagram organic Rs 958K, Google organic Rs 537K">
                    <line x1="120" y1="8" x2="120" y2="142" stroke="rgba(255,255,255,.14)" />
                    <text x="0" y="28" className="bl">Meta Ads</text>
                    <rect x="120" y="14" width="219" height="28" rx="6" fill="#E85D4C" />
                    <text x="347" y="33" className="bv">Rs 724K</text>
                    <text x="0" y="78" className="bl">Instagram</text>
                    <rect x="120" y="64" width="290" height="28" rx="6" fill="var(--rdx-moss)" />
                    <text x="418" y="83" className="bv">Rs 958K</text>
                    <text x="0" y="128" className="bl">Google</text>
                    <rect x="120" y="114" width="163" height="28" rx="6" fill="#5B9BD9" />
                    <text x="291" y="133" className="bv">Rs 537K</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section data-tone="#FFF9F0">
          <div className={shared.wrap}>
            <blockquote style={{ background: '#fff', border: '1px solid var(--rdx-line)', borderRadius: 16, padding: '20px 22px', margin: '0 0 22px', fontSize: 14.5, lineHeight: 1.6, color: 'var(--rdx-ink-soft)' }} data-reveal="up">
              &ldquo;Karachi main, agar apko samajh ke online kaam karwana hai, to MatjarX se behtar koi company nahi hai. Or ye mere 10 saal ka experience bata raha hai. To choose MatjarX for website, socials, and specially SEO and AI for organic growth.&rdquo;
              <footer style={{ marginTop: 10, fontSize: 13, fontWeight: 700, color: 'var(--rdx-ink)', fontStyle: 'normal' }}>— Zohaib Sethia, Bin Adam Textiles, Karachi</footer>
            </blockquote>
            <span className={s['review-label']}>Reviews of our team from international clients (Clutch)</span>
            <div className={s['reviews-grid']}>
              <div className={s['review-card']} data-reveal="up"><p>&ldquo;We made decisions together as a team, and it was wonderful.&rdquo;</p><div className={s.who}><span className={s.av}>AK</span><span className={s['who-text']}>Andrew Kauffman<span>CEO, Bullfit Wellness (Pennsylvania)</span></span></div></div>
              <div className={s['review-card']} data-reveal="up"><p>&ldquo;They&apos;re effective, efficient, and they know what they&apos;re doing.&rdquo;</p><div className={s.who}><span className={s.av}>O</span><span className={s['who-text']}>Owner<span>Beauty company (Los Angeles)</span></span></div></div>
            </div>
          </div>
        </section>

        <section data-tone="#FFF9F0">
          <div className={`${shared.wrap} ${s['two-col']}`}>
            <div className={s.panel} data-reveal="up">
              <h3 style={{ fontFamily: 'var(--rdx-display)', marginBottom: 16, fontSize: 18 }}>What to ask before hiring any agency</h3>
              <ul className={s.checklist}>
                <li><Check />Is ad spend billed separately, in writing?</li>
                <li><Check />Do you keep access to your own ad accounts?</li>
                <li><Check />Does reporting cover sales, not just reach?</li>
                <li><Check />Can they show dated, real results?</li>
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

        <section data-tone="#E85D4C">
          <div className={shared.wrap}>
            <div className={s.closing}>
              <h2>Want your site and marketing run by one team?</h2>
              <p>Our team has 7+ years of experience and has built 70,000+ websites, first under our US brand and now in Pakistan.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                <a className={`${shared['cta-orb']} ${shared['is-pale']}`} style={{ color: 'var(--acc)' }} href="https://matjarx.com/pricing" target="_blank" rel="noopener">
                  <span className={shared['cta-orb-c']}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
                  <span className={shared['cta-orb-t']}>See pricing and compare plans</span>
                </a>
                <a className={shared.btn} style={{ background: '#25D366', color: '#fff' }} href="https://wa.me/923033720953" target="_blank" rel="noopener">Talk to us on WhatsApp</a>
              </div>
              <p style={{ marginTop: 4, fontSize: 13, color: 'rgba(255,255,255,.8)' }}>Need SEO too? <a href="https://matjarx.com/local-national-and-global-seo" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>See SEO services</a> · Based in Karachi? <a href="https://matjarx.com/website-design-karachi" target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}>See Website design in Karachi</a></p>
            </div>
          </div>
        </section>

      </div>
    </SiteChrome>
  )
}
