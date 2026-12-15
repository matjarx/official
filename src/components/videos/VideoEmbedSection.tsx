// A single-video embed block for a non-/videos page: a heading, the same
// click-to-load YouTube facade /videos uses (no autoplay before a click,
// fixed aspect-ratio box so there's no layout shift), and a one-line
// caption taken verbatim from that video's approved card description.
import YouTubeEmbed from './YouTubeEmbed'

export default function VideoEmbedSection({
  heading, title, url, caption, maxWidth = 640, aspectRatio,
}: { heading: string; title: string; url: string; caption: string; maxWidth?: number | string; aspectRatio?: string }) {
  return (
    <div style={{ maxWidth, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h2 style={{ margin: 0, fontFamily: 'var(--font-lato), Lato, sans-serif', fontWeight: 800, fontSize: 'clamp(20px, 2.6vw, 26px)', textAlign: 'center', color: 'var(--ink-1)' }}>{heading}</h2>
      <div style={{ borderRadius: 18, overflow: 'hidden', boxShadow: '0 12px 32px rgba(var(--scrim-rgb), 0.12)' }}>
        <YouTubeEmbed url={url} title={title} aspectRatio={aspectRatio} />
      </div>
      <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, textAlign: 'center', color: 'var(--ink-5)' }}>{caption}</p>
    </div>
  )
}
