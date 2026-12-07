// VideoObject JSON-LD for /videos -- one per visible card, wrapped in an
// ItemList. Values are pulled from the same data the cards render, so the
// two can't drift apart.

import { escapeScriptHtml } from '@/lib/safe-script'
import { youTubeId } from '@/components/videos/YouTubeEmbed'
import { ORGANIZATION_ID } from '@/lib/schema'

type SchemaVideo = { title: string; body: string; url: string; uploadDate: string; duration: string }
type SchemaSection = { videos: SchemaVideo[] }

export default function VideoSchema({ sections }: { sections: SchemaSection[] }) {
  const videos = sections.flatMap((s) => s.videos).filter((v) => v.url && youTubeId(v.url))
  if (videos.length === 0) return null

  const json = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: videos.map((v, i) => {
      const id = youTubeId(v.url) as string
      return {
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'VideoObject',
          name: v.title,
          description: v.body,
          thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
          uploadDate: v.uploadDate,
          duration: v.duration,
          embedUrl: `https://www.youtube.com/embed/${id}`,
          contentUrl: `https://www.youtube.com/watch?v=${id}`,
          publisher: { '@type': 'Organization', '@id': ORGANIZATION_ID },
        },
      }
    }),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeScriptHtml(JSON.stringify(json)) }} />
}
