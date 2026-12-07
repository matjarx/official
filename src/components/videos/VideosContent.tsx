'use client'

// Videos page — from the "MatjarX Videos Page - Complete Content" the
// user shared directly, used in full: hero, 21 real videos across 7
// source sections, category cross-references (by purpose, by length,
// by audience), FAQ, closing CTAs. No video files or embed links were
// supplied, so each card shows an honest placeholder graphic (same
// convention as the blog post's "Article cover image" box) rather than
// a "Watch Now" link that doesn't actually play anything.

import { useState } from 'react'
import Link from 'next/link'
import SiteChrome from '@/components/SiteChrome'
import FaqSchema, { fromPairs } from '@/components/FaqSchema'
import AmbientOrbs from '@/components/AmbientOrbs'
import InstagramEmbed from './InstagramEmbed'
import YouTubeEmbed, { isYouTube } from './YouTubeEmbed'
import { routes } from '@/lib/routes'
import {
  HERO, INTRO, VIDEO_SECTIONS, CATEGORIES_BY_PURPOSE, CATEGORIES_BY_LENGTH,
  VIDEO_FAQS, RESOURCES_BY_AUDIENCE, CHANNELS,
} from '@/lib/videos-data'
import { FaqList } from '@/components/FaqList'
import { seoH1 } from '@/lib/seo-h1'
import { PAGE_ROOT, CONTAINER_WIDE, CONTAINER_MED, CONTAINER_NARROW, CONTAINER_PROSE } from '@/lib/page-styles'

function VideoCard({ video }: { video: (typeof VIDEO_SECTIONS)[number]['videos'][number] }) {
  return (
    <div className="glass-card" style={{ borderRadius: 22, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* YouTube first, because it is the one with a cover image and a
          click-to-play, and Instagram's embed.js replaces the whole block
          itself. Anything that is neither falls through to the honest
          placeholder rather than rendering a dead player. */}
      {isYouTube(video.url) ? (
        <YouTubeEmbed url={video.url!} title={video.title} />
      ) : video.url ? (
        <InstagramEmbed url={video.url} />
      ) : (
        <div style={{ height: 140, background: 'linear-gradient(150deg, var(--navy), var(--olive-ground))', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <span style={{ width: 42, height: 42, borderRadius: '50%', background: 'rgba(var(--surface-rgb), 0.14)', display: 'grid', placeItems: 'center' }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="rgba(var(--ink-inverse-rgb), 0.85)"><path d="M8 5v14l11-7z" /></svg>
          </span>
          <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.4px', color: 'rgba(var(--ink-inverse-rgb), 0.88)' }}>Video coming soon</span>
        </div>
      )}
      <div style={{ padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 15.5, color: 'var(--ink-1)' }}>{video.title}</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--olive)' }}>{video.length}</span>
        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: 'var(--ink-5)' }}>{video.body}</p>
        {video.items && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, paddingTop: 4 }}>
            {video.items.map((it) => (
              <span key={it} style={{ display: 'flex', alignItems: 'flex-start', gap: 7, fontSize: 12.5, lineHeight: 1.5, color: 'var(--ink-5)' }}>
                <span style={{ width: 7, height: 7, flex: '0 0 auto', marginTop: 6, borderRadius: '50%', background: 'var(--olive)' }} />
                {it}
              </span>
            ))}
          </div>
        )}
        {video.extra && <span style={{ fontSize: 12.5, fontStyle: 'italic', color: 'var(--ink-muted)', paddingTop: 2 }}>{video.extra}</span>}
      </div>
    </div>
  )
}

export type VideosContentShape = { hero: typeof HERO; sections: typeof VIDEO_SECTIONS; faqs: typeof VIDEO_FAQS }
const DEFAULT_CONTENT: VideosContentShape = { hero: HERO, sections: VIDEO_SECTIONS, faqs: VIDEO_FAQS }

export default function VideosContent({ content = DEFAULT_CONTENT }: { content?: VideosContentShape }) {
  const [openFaq, setOpenFaq] = useState(0)
  const HERO_ACTIVE = content.hero
  const VIDEO_SECTIONS_ACTIVE = content.sections
  const VIDEO_FAQS_ACTIVE = content.faqs

  return (
    <div style={PAGE_ROOT}>
      <SiteChrome active="resources">

      {/* Hero */}
      <section style={{ background: 'var(--navy)', padding: '58px 24px 52px' }}>
        <div style={{ maxWidth: CONTAINER_NARROW, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
          <span style={{ fontSize: 12, letterSpacing: '2.4px', textTransform: 'uppercase', color: 'var(--moss-light)', fontWeight: 600 }}>{HERO_ACTIVE.eyebrow}</span>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(28px, 5vw, 48px)', lineHeight: 1.1, letterSpacing: '-1.7px', color: 'var(--ink-inverse)' }}>{seoH1(content) ?? <>{HERO_ACTIVE.headline}</>}</h1>
          <p style={{ margin: 0, maxWidth: '32em', fontSize: 16.5, lineHeight: 1.6, color: 'rgba(var(--ink-inverse-rgb), 0.72)' }}>{HERO_ACTIVE.subhead}</p>
          <p style={{ margin: 0, maxWidth: '32em', fontSize: 14, lineHeight: 1.6, color: 'rgba(var(--ink-inverse-rgb), 0.72)' }}>{INTRO}</p>
        </div>
      </section>

      <div style={{ position: 'relative' }}>
        <AmbientOrbs />
        <div className="page-content">

          {/* Video sections — only videos with a real url are shown; the
              rest are "coming soon" until someone fills one in via the
              admin's Marketing Content editor (Dev Handoff v2, 1.3). A
              section with nothing to show is skipped entirely rather than
              rendering an empty heading. */}
          {VIDEO_SECTIONS_ACTIVE.map((section) => {
            const available = section.videos.filter((v) => v.url)
            if (available.length === 0) return null
            return (
              <section key={section.title} style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '66px 24px 0' }}>
                <span style={{ display: 'block', marginBottom: 22, fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>{section.title}</span>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 20 }}>
                  {available.map((v) => <VideoCard key={v.number} video={v} />)}
                </div>
              </section>
            )
          })}

          {/* Categories by purpose */}
          <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '66px 24px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'center', alignItems: 'center', marginBottom: 30 }}>
              <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Video categories</span>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 32px)', lineHeight: 1.16, letterSpacing: '-1px', color: 'var(--ink-1)' }}>By purpose</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 18 }}>
              {CATEGORIES_BY_PURPOSE.map((c) => (
                <div key={c.title} style={{ padding: '20px 24px 24px', borderRadius: 20, background: 'var(--surface)', border: '1px solid rgba(var(--ink-1-rgb), 0.08)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 15, color: 'var(--ink-1)' }}>{c.title}</span>
                  {c.videos.map((v) => <span key={v} style={{ fontSize: 12.5, lineHeight: 1.5, color: 'var(--ink-5)' }}>{v}</span>)}
                </div>
              ))}
            </div>
          </section>

          {/* Categories by length */}
          <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '46px 24px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'center', alignItems: 'center', marginBottom: 30 }}>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.6vw, 32px)', lineHeight: 1.16, letterSpacing: '-1px', color: 'var(--ink-1)' }}>By length</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 18 }}>
              {CATEGORIES_BY_LENGTH.map((c) => (
                <div key={c.title} style={{ padding: '20px 24px 24px', borderRadius: 20, background: 'var(--surface)', border: '1px solid rgba(var(--ink-1-rgb), 0.08)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 15, color: 'var(--ink-1)' }}>{c.title}</span>
                  {c.videos.map((v) => <span key={v} style={{ fontSize: 12.5, lineHeight: 1.5, color: 'var(--ink-5)' }}>{v}</span>)}
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section style={{ maxWidth: CONTAINER_PROSE, margin: '0 auto', padding: '66px 24px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'center', alignItems: 'center', marginBottom: 30 }}>
              <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Questions about our video library</span>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(25px, 4vw, 36px)', lineHeight: 1.16, letterSpacing: '-1.1px', color: 'var(--ink-1)' }}>FAQ: MatjarX videos</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <FaqList items={VIDEO_FAQS_ACTIVE.map(([q, a]) => ({ q, a }))} openIdx={openFaq} onToggle={setOpenFaq} itemKey={(_, i) => i} />
            </div>
          </section>

          {/* Resources by audience */}
          <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '66px 24px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, textAlign: 'center', alignItems: 'center', marginBottom: 30 }}>
              <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--olive)', fontWeight: 600 }}>Video resources</span>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(25px, 4vw, 36px)', lineHeight: 1.16, letterSpacing: '-1.1px', color: 'var(--ink-1)' }}>Find the right video for you</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 20 }}>
              {RESOURCES_BY_AUDIENCE.map((r) => (
                <div key={r.title} className="glass-card" style={{ padding: '24px 26px 26px', borderRadius: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 17, color: 'var(--ink-1)' }}>{r.title}</h3>
                  {r.groups.map((g) => (
                    <div key={g.label} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', color: 'var(--olive)' }}>{g.label}</span>
                      {g.videos.map((v) => (
                        <span key={v} style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--ink-5)' }}>{v}</span>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>

          {/* Closing CTA */}
          <section style={{ maxWidth: CONTAINER_WIDE, margin: '0 auto', padding: '66px 24px 0' }}>
            <div style={{ padding: 'clamp(28px, 4vw, 44px)', borderRadius: 26, background: 'var(--navy-deepest)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
              <span style={{ fontSize: 12, letterSpacing: '2.2px', textTransform: 'uppercase', color: 'var(--moss-light)', fontWeight: 600 }}>Your 7-day website awaits</span>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 3.8vw, 32px)', lineHeight: 1.18, letterSpacing: '-1px', color: 'var(--ink-inverse)' }}>Videos show what we do. But they don&apos;t compare to seeing your own website built in 7 days.</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', paddingTop: 6 }}>
                <Link href={routes.pricing} className="btn-primary">View pricing</Link>
                <a href={`https://wa.me/${CHANNELS.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="btn-ghost">Talk to our team</a>
              </div>
              <span style={{ fontSize: 13, color: 'rgba(var(--ink-inverse-rgb), 0.5)' }}>Call {CHANNELS.whatsapp} · {CHANNELS.email}</span>
            </div>
          </section>

          <div style={{ height: 74 }} />
          {/* The questions were on the page and nowhere in the structured data. */}
          <FaqSchema faqs={fromPairs(VIDEO_FAQS_ACTIVE)} />
        </div>
      </div>
      </SiteChrome>
    </div>
  )
}
