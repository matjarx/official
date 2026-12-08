// One standalone VideoObject for a page that embeds a single video (as
// opposed to VideoSchema.tsx's ItemList, used on /videos where many cards
// are visible at once). Same field set and same source data as /videos,
// so the two can't drift apart -- pass the exact entry from
// src/lib/videos-data.ts for this video.
import { escapeScriptHtml } from '@/lib/safe-script'
import { youTubeId } from '@/lib/youtube'
import { ORGANIZATION_ID } from '@/lib/schema'

type SchemaVideo = { title: string; body: string; url: string; uploadDate: string; duration: string }

export default function SingleVideoSchema({ video }: { video: SchemaVideo }) {
  const id = youTubeId(video.url)
  if (!id) return null

  const json = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.body,
    thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    uploadDate: video.uploadDate,
    duration: video.duration,
    embedUrl: `https://www.youtube.com/embed/${id}`,
    contentUrl: `https://www.youtube.com/watch?v=${id}`,
    publisher: { '@type': 'Organization', '@id': ORGANIZATION_ID },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(json)) }} />
}
