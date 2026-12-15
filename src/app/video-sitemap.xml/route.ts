// Google's video sitemap extension for /videos -- one <url> with one
// <video:video> per visible card. Kept separate from the main sitemap
// children (src/app/sitemap/[section]/route.ts) because those emit the
// plain sitemap namespace only; /videos itself still appears there too
// (routes.videos, 'pages' section) so it's never missing from the index
// if this file's data is briefly stale.

import { NextResponse } from 'next/server'
import { getMergedContent } from '@/lib/marketing-content'
import { VIDEO_SECTIONS, getVideoByNumber, type VideoSection, type Video } from '@/lib/videos-data'
import { youTubeId } from '@/lib/youtube'

export const revalidate = 60

// Pages outside /videos that embed one video each (Dec 2026 video-match
// table) -- kept here, not derived from the pages themselves, since a
// Route Handler can't import a 'use client' page component.
const SINGLE_VIDEO_PAGES: { loc: string; video: Video }[] = [
  { loc: 'https://matjarx.com/website-design-karachi', video: getVideoByNumber(15) },
  { loc: 'https://matjarx.com/blogs/website-price-in-pakistan', video: getVideoByNumber(9) },
  { loc: 'https://matjarx.com/plans/boost', video: getVideoByNumber(14) },
  { loc: 'https://matjarx.com/plans/platinum', video: getVideoByNumber(13) },
  { loc: 'https://matjarx.com/complete-website-audit-for-organic-visibility', video: getVideoByNumber(16) },
  { loc: 'https://matjarx.com/website-examples', video: getVideoByNumber(17) },
  { loc: 'https://matjarx.com/done-for-you-website', video: getVideoByNumber(18) },
  { loc: 'https://matjarx.com/blogs/website-kaise-banaye', video: getVideoByNumber(19) },
]

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
}

/** "PT1M2S" -> 62, "PT43S" -> 43. Returns undefined for anything it can't parse. */
function isoDurationToSeconds(iso: string | undefined): number | undefined {
  if (!iso) return undefined
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso)
  if (!m) return undefined
  const [, h, min, s] = m
  const total = Number(h || 0) * 3600 + Number(min || 0) * 60 + Number(s || 0)
  return total > 0 ? total : undefined
}

function videoEntryXml(v: Video): string | null {
  const id = youTubeId(v.url)
  if (!id) return null
  const seconds = isoDurationToSeconds(v.duration)
  return [
    '    <video:video>',
    `      <video:thumbnail_loc>https://i.ytimg.com/vi/${id}/hqdefault.jpg</video:thumbnail_loc>`,
    `      <video:title>${escapeXml(v.title)}</video:title>`,
    `      <video:description>${escapeXml(v.body)}</video:description>`,
    `      <video:player_loc>https://www.youtube.com/embed/${id}</video:player_loc>`,
    v.uploadDate ? `      <video:publication_date>${escapeXml(v.uploadDate)}</video:publication_date>` : null,
    seconds !== undefined ? `      <video:duration>${seconds}</video:duration>` : null,
    '    </video:video>',
  ].filter(Boolean).join('\n')
}

export async function GET() {
  const content = await getMergedContent<{ sections: VideoSection[] }>('videos')
  const sections = content.sections ?? VIDEO_SECTIONS
  const videos = sections.flatMap((s) => s.videos).filter((v) => v.url && youTubeId(v.url))

  const entries = videos.map(videoEntryXml).filter(Boolean).join('\n')

  const singleVideoUrls = SINGLE_VIDEO_PAGES
    .map(({ loc, video }) => {
      const entry = videoEntryXml(video)
      if (!entry) return null
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n${entry}\n  </url>`
    })
    .filter(Boolean)
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>https://matjarx.com/videos</loc>
${entries}
  </url>
${singleVideoUrls}
</urlset>`

  return new NextResponse(xml, { headers: { 'Content-Type': 'application/xml' } })
}
