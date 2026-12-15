'use client'

// Website Audit page — rewritten per 31-audit-page-FINAL-dec15.md. Hero
// with a real intake form (inserts into matjarx-platform's
// website_audit_requests table via the anon-key Supabase client), the
// "what's holding you back" problem list, "two ways to get an audit",
// "how the free report works" (3 steps), "what's in the full audit"
// (plain list), example-audit video, "who we've audited", FAQ, closing CTA.

import { useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import SiteChrome from '@/components/SiteChrome'
import FaqSchema, { fromPairs } from '@/components/FaqSchema'
import AmbientOrbs from '@/components/AmbientOrbs'
import { routes } from '@/lib/routes'
import { supabase } from '@/lib/supabase'
import { trackEvent, trackGA4Event } from '@/lib/analytics'
import {
  HERO, WAYS, HOW_IT_WORKS, AUDIT_LIST, AUDIT_LIST_NOTE, WHO_AUDITED, AUDIT_FAQS, PROOF, CHANNELS,
} from '@/lib/website-audit-data'
import { FaqList } from '@/components/FaqList'
import { seoH1 } from '@/lib/seo-h1'
import { PAGE_ROOT, CONTAINER_WIDE, CONTAINER_MED, CONTAINER_NARROW, CONTAINER_PROSE } from '@/lib/page-styles'
import BodyLinks from '@/components/BodyLinks'
import { getVideoByNumber } from '@/lib/videos-data'
import VideoEmbedSection from '@/components/videos/VideoEmbedSection'
import SingleVideoSchema from '@/components/videos/SingleVideoSchema'

// Hardcoded (not part of `content`/WebsiteAuditContentShape) so this
// block survives a copy change made through the content editor, which
// can only touch hero/areas/process/faqs.
const AUDIT_VIDEO = getVideoByNumber(16)

// Tiny `[label](href)` renderer for the handful of body sentences that
// need an inline internal link. Keeps FAQ/paragraph text in the data file
// as one readable string (so the FAQPage schema -- which must match the
// visible text word for word -- can be built from the same plain string
// via stripLinks) while still rendering a real <Link> on the page.
const LINK_RE = /\[([^\]]+)\]\(([^)]+)\)/g

function renderLinks(text: string) {
  const parts: ReactNode[] = []
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  LINK_RE.lastIndex = 0
  while ((m = LINK_RE.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push(<Link key={i++} href={m[2]} style={{ fontWeight: 600 }}>{m[1]}</Link>)
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

function stripLinks(text: string) {
  return text.replace(LINK_RE, '$1')
}

function IntakeForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [preferredChannel, setPreferredChannel] = useState<'whatsapp' | 'email'>('whatsapp')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    const { error } = await supabase.from('website_audit_requests').insert({
      name, email: email || null, phone: phone || null, website_url: websiteUrl,
      preferred_channel: preferredChannel, source: 'website_form',
    })
    if (error) {
      setStatus('error')
      return
    }
    trackEvent('form_submit', { label: 'website_audit' })
    trackGA4Event('generate_lead', { form_name: 'website_audit' })
    router.push('/thank-you?source=website_form')
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ fontSize: 11.5, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 600 }}>Website URL</span>
        <input required type="text" name="website" autoComplete="url" value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} placeholder="https://yourbusiness.pk" className="input" style={{ width: '100%' }} />
      </label>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ fontSize: 11.5, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 600 }}>Your name</span>
        <input required type="text" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ahmed Khan" className="input" style={{ width: '100%' }} />
      </label>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: 14 }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontSize: 11.5, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 600 }}>Email</span>
          <input type="email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@yourbusiness.pk" className="input" style={{ width: '100%' }} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontSize: 11.5, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 600 }}>WhatsApp / phone</span>
          <input type="tel" name="phone" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0300 441 2887" className="input" style={{ width: '100%' }} />
        </label>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={{ fontSize: 11.5, letterSpacing: '1.2px', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 600 }}>Where should we send your report?</span>
        <div style={{ display: 'flex', gap: 8 }}>
          {(['whatsapp', 'email'] as const).map((c) => (
            <button key={c} type="button" onClick={() => setPreferredChannel(c)} style={{ all: 'unset', cursor: 'pointer', flex: 1, textAlign: 'center', padding: '11px 16px', borderRadius: 999, fontSize: 13.5, fontWeight: 600, color: preferredChannel === c ? 'var(--ink-inverse)' : 'var(--ink-4-alt)', background: preferredChannel === c ? 'var(--navy)' : 'var(--surface)', border: `1.5px solid ${preferredChannel === c ? 'var(--navy)' : 'rgba(var(--ink-1-rgb), 0.14)'}` }}>
              {c === 'whatsapp' ? 'WhatsApp' : 'Email'}
            </button>
          ))}
        </div>
      </div>
      <button type="submit" disabled={status === 'submitting'} className="btn-primary" style={{ textAlign: 'center', marginTop: 4 }}>
        {status === 'submitting' ? 'Sending…' : 'Get Your Website Audit'}
      </button>
      {status === 'error' && <p style={{ margin: 0, fontSize: 13, color: '#B4543C' }}>Something went wrong — please try again, or message us on WhatsApp at {CHANNELS.whatsapp}.</p>}
      <span style={{ fontSize: 12, lineHeight: 1.5, color: 'var(--ink-3)' }}>By sending this you agree to our <Link href={routes.legal('privacy')} style={{ fontWeight: 600 }}>privacy policy</Link>.</span>
    </form>
  )
}

export type WebsiteAuditContentShape = { hero: typeof HERO; ways: typeof WAYS; faqs: typeof AUDIT_FAQS }
const DEFAULT_CONTENT: WebsiteAuditContentShape = { hero: HERO, ways: WAYS, faqs: AUDIT_FAQS }

export default function WebsiteAuditContent({ content = DEFAULT_CONTENT }: { content?: WebsiteAuditContentShape }) {
  const HERO_ACTIVE = content.hero
  const WAYS_ACTIVE = content.ways
  const AUDIT_FAQS_ACTIVE = content.faqs
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div style={PAGE_ROOT}>
      <SiteChrome active="resources">

      {/* Hero + form */}
      <section style={{ background: 'var(--navy)', padding: '58px 24px 60px' }}>
        <div style={{ maxWidth: CONTAINER_MED, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: 40, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <span style={{ fontSize: 12, letterSpacing: '2.4px', textTransform: 'uppercase', color: 'var(--moss-light)', fontWeight: 600 }}>{HERO_ACTIVE.eyebrow}</span>
            <h1 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(28px, 4.8vw, 46px)', lineHeight: 1.1, letterSpacing: '-1.6px', color: 'var(--ink-inverse)' }}>{seoH1(content) ?? <>{HERO_ACTIVE.headline}</>}</h1>
            <p style={{ margin: 0, maxWidth: '32em', fontSize: 16.5, lineHeight: 1.62, color: 'rgba(var(--ink-inverse-rgb), 0.72)' }}>{HERO_ACTIVE.subhead}</p>
          </div>
          <div className="glass-card" style={{ padding: 'clamp(24px, 3.5vw, 32px)', borderRadius: 24 }}>
            <h2 style={{ margin: '0 0 18px', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 19, color: 'var(--ink-1)' }}>Check your website&apos;s SEO for free</h2>
            <IntakeForm />
          </div>
        </div>
      </section>

      <div style={{ position: 'relative' }}>
        <AmbientOrbs />
        <div className="page-content">

          {/* Two ways to get an audit */}
          <section style={{ maxWidth: CONTAINER_NARROW, margin: '0 auto', padding: '66px 24px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'center', alignItems: 'center', marginBottom: 28 }}>
              <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Two ways to get an audit</span>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 32px)', lineHeight: 1.16, letterSpacing: '-1px', color: 'var(--ink-1)' }}>Pick what fits you</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 18 }}>
              <div className="glass-card" style={{ padding: '24px 26px 26px', borderRadius: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 18, color: 'var(--ink-1)' }}>{WAYS_ACTIVE.free.title} <span style={{ fontWeight: 500, fontSize: 13, color: 'var(--ink-muted)' }}>{WAYS_ACTIVE.free.sub}</span></h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--ink-5)' }}>{WAYS_ACTIVE.free.body}</p>
              </div>
              <div className="glass-card" style={{ padding: '24px 26px 26px', borderRadius: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 18, color: 'var(--ink-1)' }}>{WAYS_ACTIVE.full.title} <span style={{ fontWeight: 500, fontSize: 13, color: 'var(--ink-muted)' }}>{WAYS_ACTIVE.full.sub}</span></h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--ink-5)' }}>{renderLinks(WAYS_ACTIVE.full.body)}</p>
              </div>
            </div>
          </section>

          {/* How the free report works */}
          <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '66px 24px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'center', alignItems: 'center', marginBottom: 30 }}>
              <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>How the free report works</span>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(25px, 4vw, 36px)', lineHeight: 1.16, letterSpacing: '-1.1px', color: 'var(--ink-1)' }}>Three steps</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 18 }}>
              {HOW_IT_WORKS.map((s) => (
                <div key={s.step} className="glass-card" style={{ padding: '20px 24px 24px', borderRadius: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--navy)', color: 'var(--butter)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 14 }}>{s.step}</span>
                  <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 17, color: 'var(--ink-1)' }}>{s.title}</span>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--ink-5)' }}>{s.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* What's in the full audit */}
          <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '66px 24px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'center', alignItems: 'center', marginBottom: 28 }}>
              <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>What's in the full audit</span>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 32px)', lineHeight: 1.16, letterSpacing: '-1px', color: 'var(--ink-1)' }}>Everything we check</h2>
            </div>
            <div style={{ position: 'relative', width: '100%', maxWidth: 560, height: 220, margin: '0 auto 28px', borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 44px rgba(var(--scrim-rgb), 0.14)' }}>
              <Image src="/website-audit/audit-report.webp" alt="A dashboard showing website traffic growth and Google ranking improvement" fill sizes="(max-width: 600px) 100vw, 560px" style={{ objectFit: 'cover' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 10 }}>
              {AUDIT_LIST.map((item) => (
                <span key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 14, lineHeight: 1.5, color: 'var(--ink-3-alt)' }}>
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="var(--olive)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto', marginTop: 2 }}><path d="m5 12.5 4.5 4.5L19 7" /></svg>
                  {item}
                </span>
              ))}
            </div>
            <p style={{ margin: '18px 0 0', fontSize: 13, color: 'var(--ink-muted)', textAlign: 'center' }}>{AUDIT_LIST_NOTE}</p>
          </section>

          {/* Example audit (hardcoded block — see AUDIT_VIDEO above) */}
          <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '66px 24px 0' }}>
            <VideoEmbedSection
              heading="See a real audit"
              title={AUDIT_VIDEO.title}
              url={AUDIT_VIDEO.url}
              caption={AUDIT_VIDEO.body}
            />
          </section>

          {/* Who we've audited */}
          <section style={{ maxWidth: CONTAINER_NARROW, margin: '0 auto', padding: '66px 24px 0' }}>
            <div className="glass-dark-panel" style={{ padding: 'clamp(26px, 3.6vw, 40px)', borderRadius: 26, display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'center', alignItems: 'center' }}>
              <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--moss-light)', fontWeight: 600 }}>Who we've audited</span>
              <p style={{ margin: 0, maxWidth: '34em', fontSize: 15.5, lineHeight: 1.62, color: 'rgba(var(--ink-on-dark-rgb), 0.82)' }}>{WHO_AUDITED}</p>
            </div>
          </section>

          <BodyLinks path="/complete-website-audit-for-organic-visibility" style={{ padding: '56px 0 0' }} />

          {/* FAQ */}
          <section style={{ maxWidth: 1160, margin: '0 auto', padding: '66px 24px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'center', alignItems: 'center', marginBottom: 30 }}>
              <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Common questions about our audit</span>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(25px, 4vw, 36px)', lineHeight: 1.16, letterSpacing: '-1.1px', color: 'var(--ink-1)' }}>FAQ: Website audit</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 40 }}>
              <FaqList items={AUDIT_FAQS_ACTIVE.map(([q, a]) => ({ q, a: renderLinks(a) }))} openIdx={openFaq} onToggle={setOpenFaq} itemKey={(_, i) => i} />
            </div>
          </section>

          {/* Closing CTA */}
          <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '66px 24px 0' }}>
            <div style={{ padding: 'clamp(28px, 4vw, 44px)', borderRadius: 26, background: 'var(--navy-deepest)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.8vw, 32px)', lineHeight: 1.18, letterSpacing: '-1px', color: 'var(--ink-inverse)' }}>Your website could be perfectly optimized. Or severely underperforming. You won&apos;t know until you look.</h2>
              <p style={{ margin: 0, maxWidth: '38em', fontSize: 15, lineHeight: 1.6, color: 'rgba(var(--ink-inverse-rgb), 0.65)' }}>{PROOF.stat} {PROOF.line}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', paddingTop: 6 }}>
                <a href={`https://wa.me/${CHANNELS.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="btn-primary">Request your free consultation</a>
                <a href={`mailto:${CHANNELS.email}`} className="btn-ghost">Email us</a>
                <Link href="/pricing" className="btn-ghost">Compare plans</Link>
              </div>
            </div>
          </section>

          <div style={{ height: 74 }} />
          {/* The questions were on the page and nowhere in the structured data. */}
          <FaqSchema faqs={fromPairs(AUDIT_FAQS_ACTIVE.map(([q, a]) => [q, stripLinks(a)]))} />
          <SingleVideoSchema video={AUDIT_VIDEO} />
        </div>
      </div>
      </SiteChrome>
    </div>
  )
}
