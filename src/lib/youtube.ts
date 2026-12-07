// Plain parsing helpers for YouTube URLs -- used from both server code
// (video-sitemap.xml, VideoSchema) and the client facade (YouTubeEmbed).
// Deliberately NOT in YouTubeEmbed.tsx: that file is 'use client', and a
// server Route Handler can't call a function from a client module ("It's
// not possible to invoke a client function from the server").

/**
 * The video id from any YouTube URL a person is likely to paste.
 *
 * Handles watch?v=, youtu.be/, /embed/, /shorts/ and /live/, with or
 * without extra query parameters, because "copy link" gives a different
 * shape depending on where you copied it from. Returns null for anything
 * else so the caller can fall back rather than render a broken player.
 */
export function youTubeId(url: string | undefined | null): string | null {
  if (!url) return null
  const raw = String(url).trim()
  if (!raw) return null
  // A bare id, which is what someone pastes when they already know the trick.
  if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw
  let u: URL
  try { u = new URL(raw.startsWith('http') ? raw : `https://${raw}`) } catch { return null }
  const host = u.hostname.replace(/^www\./, '')
  if (host === 'youtu.be') {
    const id = u.pathname.slice(1).split('/')[0]
    return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null
  }
  if (!/(^|\.)youtube(-nocookie)?\.com$/.test(host)) return null
  const v = u.searchParams.get('v')
  if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v
  const m = u.pathname.match(/\/(?:embed|shorts|live|v)\/([A-Za-z0-9_-]{11})/)
  return m ? m[1] : null
}

/** True for any URL this component can render. Lets the card choose. */
export function isYouTube(url: string | undefined | null): boolean {
  return youTubeId(url) !== null
}
