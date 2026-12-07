// Google's video sitemap extension for /videos -- one <url> with one
// <video:video> per visible card. Kept separate from the main sitemap
// children (src/app/sitemap/[section]/route.ts) because those emit the
// plain sitemap namespace only; /videos itself still appears there too
// (routes.videos, 'pages' section) so it's never missing from the index
// if this file's data is briefly stale.

import { NextResponse } from 'next/server'
import { getMergedContent } from '@/lib/marketing-content'
import { VIDEO_SECTIONS, type VideoSection } from '@/lib/videos-data'
import { youTubeId } from '@/components/videos/YouTubeEmbed'

export const revalidate = 60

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

export async function GET() {
  const content = await getMergedContent<{ sections: VideoSection[] }>('videos')
  const sections = content.sections ?? VIDEO_SECTIONS
  const videos = sections.flatMap((s) => s.videos).filter((v) => v.url && youTubeId(v.url))

  const entries = videos
    .map((v) => {
      const id = youTubeId(v.url) as string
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
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>https://matjarx.com/videos</loc>
${entries}
  </url>
</urlset>`

  return new NextResponse(xml, { headers: { 'Content-Type': 'application/xml' } })
}
