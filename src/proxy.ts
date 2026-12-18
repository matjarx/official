// 410 Gone for the WordPress site that used to live here.
//
// ── Why not leave them as 404s ───────────────────────────────────────
// Search Console currently lists about 120 dead WordPress URLs under
// "Not found (404)" — /faq-items/*, /faq_category/*, /portfolio/*,
// /project-cat/*, /element_category/*, /fusion_tb_category/*, /author/*,
// /tag/*, /artist/*, /my-account, /checkout, /newsletter, and a dozen
// more of the same shape. They 404 correctly. That is not the problem.
//
// The problem is what a 404 MEANS to a crawler: "not here right now".
// Google treats it as possibly temporary and keeps coming back for
// months, which is why URLs last crawled in May are still in the report
// in September, and why a handful of them are still sitting in the
// "Indexed" list.
//
// 410 Gone means "deliberately removed, stop asking". Google drops a 410
// substantially faster than a 404, and re-crawls it far less. Nothing
// here ever coming back is exactly the situation 410 is for.
//
// ── What is NOT in this list ─────────────────────────────────────────
// Anything with a real successor is a 301 in next.config.js, not a 410:
// the old flat blog slugs (/cod-optimization-reduce-rto and friends),
// /resources-tools/*, /blog/*, /terms-and-conditions, /refund-policy,
// /about, /best-builder. A 410 on a URL that has a successor throws away
// whatever authority it had accumulated. Check that redirect list before
// adding a prefix here.

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { LOCALE_HEADER, isLocale, DEFAULT_LOCALE, translatedLocales } from '@/lib/locale'

/**
 * WordPress custom post types, taxonomies and plugin routes. Every one of
 * these prefixes is verified present in Search Console's 404 report and
 * has no successor page on this site.
 *
 * Matched as a path SEGMENT, so `/tag/tattoo` matches and a hypothetical
 * future `/tagline` does not.
 */
const GONE_PREFIXES = [
  'faq_category',
  'portfolio',
  'portfolio__trashed',
  'project-cat',
  'element_category',
  'fusion_tb_category',
  'artist',
  'author',
  'tag',
  'category',
  'cms_block_cat',
  'resources-tools',
  'website-example',
  'wp-content',
  'wp-includes',
  'wp-admin',
  'wp-json',
]

/** src/app/untranslated-home: reachable only through the /ar and /ur rewrite. */
const UNTRANSLATED_HOME = 'untranslated-home'

/** Single dead pages rather than whole trees. */
const GONE_EXACT = new Set([
  '/my-account',
  '/checkout',
  '/cart',
  '/testing-form',
  '/404-2',
  '/matjar-x-home-copy',
])

/** Matches a bare WordPress post-ID query string like `/?p=334` -- the
 *  pathname alone is `/`, so GONE_PREFIXES/GONE_EXACT (which only look at
 *  path segments) never see it and it was silently serving the homepage
 *  as a 200, a duplicate-content soft-404. Numeric-only so it can't catch
 *  a real query param that merely happens to be named `p`, and checked
 *  as its own condition (not folded into the GONE_EXACT path check)
 *  so `/?utm_source=...` and every other homepage query string is
 *  untouched. A trailing slash in the query value (`/?p=334/`, from old
 *  WordPress links) is part of the value, not the pathname, so it's
 *  stripped before the digits check -- otherwise it silently falls
 *  through to the same 200 this function exists to prevent. */
function isWordpressPostIdQuery(url: URL): boolean {
  const p = url.searchParams.get('p')
  return url.pathname === '/' && p !== null && /^\d+\/?$/.test(p)
}

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/+$/, '') || '/'

  // /resources-tools/<slug> and /blog/<slug> have real successors and are
  // redirected in next.config.js, which runs BEFORE this. Anything of
  // that shape still arriving here had no matching post, so it is gone.
  const first = path.split('/')[1] || ''

  if (GONE_EXACT.has(path) || GONE_PREFIXES.includes(first) || isWordpressPostIdQuery(request.nextUrl)) {
    return new NextResponse(null, {
      status: 410,
      headers: {
        // Nothing to cache, and no crawler should be told otherwise.
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex',
      },
    })
  }

  // ── Trailing slash ────────────────────────────────────────────────────
  //
  // next.config.js sets skipTrailingSlashRedirect so its redirects can
  // match /pricing-table/ directly and send it to /pricing in ONE hop,
  // instead of Next stripping the slash first and redirecting again. That
  // turns Next's own slash strip off for every other URL too, so it is
  // done here, after the 410 check (which already ignores the slash).
  if (request.nextUrl.pathname !== '/' && request.nextUrl.pathname.endsWith('/')) {
    // A fresh URL, not request.nextUrl.clone(): NextURL re-applies the
    // trailing slash it was parsed with, and the clone redirects to itself.
    return NextResponse.redirect(new URL(path + request.nextUrl.search, request.url), 308)
  }

  // ── Locale routing ────────────────────────────────────────────────────
  //
  // /ar/pricing and /ur/pricing REWRITE to /pricing with the locale carried
  // in a header. English has no prefix and is not touched, so it keeps every
  // URL it already ranks for -- which is the reason for not prefixing it.
  //
  // A rewrite, never a redirect: the address bar keeps /ar/pricing, which is
  // the URL Google indexes and the one hreflang points at. A redirect would
  // make the Arabic URL a signpost to an English page.
  //
  // This runs AFTER the 410 check, which matches on the FIRST path segment
  // -- so /tag/x is 410 and /ar/tag/x is not: its first segment is `ar`, it
  // falls through to the rewrite, and the rewritten /tag/x then 404s.
  //
  // Left that way deliberately. Those WordPress URLs only ever existed
  // without a locale prefix, so /ar/tag/x has never been linked or indexed
  // by anyone and has no authority to preserve. Teaching the 410 list about
  // prefixes would add a branch for traffic that does not exist.
  //
  // It also means 105 route directories stay exactly where they are. The
  // alternative -- moving every one of them under app/[locale]/ -- would be
  // a vast refactor to change nothing for the language carrying all the
  // current traffic.
  // The internal route behind /ar and /ur (below) is not a URL of its own.
  if (first === UNTRANSLATED_HOME) {
    return new NextResponse(null, { status: 404 })
  }

  const seg = /^\/([a-z]{2})(\/.*)?$/.exec(request.nextUrl.pathname)
  const maybe = seg?.[1]
  if (maybe && isLocale(maybe) && maybe !== DEFAULT_LOCALE) {
    const url = request.nextUrl.clone()
    url.pathname = seg?.[2] || '/'
    // LOCALE_HEADER goes on the REQUEST for any server code that needs to
    // know, and on the RESPONSE so the locale a URL resolved to is visible
    // from outside -- which is how the routing gets tested at all, given the
    // rendered page itself is identical English either way today.
    const headers = new Headers(request.headers)
    headers.set(LOCALE_HEADER, maybe)
    // The bare /ar and /ur homepages also need the robots META tag, which
    // only a page's own metadata can render -- so untranslated, they go to
    // a prerendered noindex copy of the homepage rather than to `/`.
    if (url.pathname === '/' && !translatedLocales('/').includes(maybe)) {
      url.pathname = `/${UNTRANSLATED_HOME}/${maybe}`
    }
    const res = NextResponse.rewrite(url, { request: { headers } })
    res.headers.set(LOCALE_HEADER, maybe)
    // Untranslated locales must not be indexed.
    //
    // /ar/<path> renders ENGLISH until that page's Arabic strings exist. That
    // is useful for building and fatal for SEO: indexing it would publish a
    // duplicate of all 208 English pages, twice over, competing with the
    // originals that carry every ranking the site has.
    //
    // Sent as a header rather than a <meta name="robots"> tag because the tag
    // would have to be computed in the root layout, and reading the request
    // there makes all 154 prerendered pages render on demand instead. Google
    // treats X-Robots-Tag and the meta tag identically, and the header also
    // covers responses that have no <head> to put a tag in.
    //
    // `follow` so the English pages these link to still get crawled.
    if (!translatedLocales(seg?.[2] || '/').includes(maybe)) {
      res.headers.set('X-Robots-Tag', 'noindex, follow')
    }
    return res
  }

  const res = NextResponse.next()
  res.headers.set(LOCALE_HEADER, DEFAULT_LOCALE)
  // The homepage advertises its llms.txt via a Link header (RFC 8288) so an
  // agent that fetches / can discover the markdown alternate without a
  // separate guess-and-check request.
  if (path === '/') {
    res.headers.set('Link', '<https://matjarx.com/llms.txt>; rel="alternate"; type="text/markdown"')
  }
  return res
}

export const config = {
  // Everything except Next's own assets and the files in public/. Without
  // this the proxy runs on every stylesheet and image too, and a prefix
  // like `tag` would start eating real asset paths.
  //
  // The extension exclusion itself has to stop short of wp-content,
  // wp-includes, wp-admin and wp-json: those prefixes are WordPress media
  // and asset paths, almost all of which end in exactly these extensions
  // (jpg/png/css/js/...). Without the carve-out, every one of them looked
  // like "a real asset path" too and skipped the proxy entirely, so
  // /wp-content/uploads/*.jpg fell through to a generic Next 404 instead
  // of the 410 GONE_PREFIXES exists to give it.
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.png|robots.txt|sitemap.xml|(?:(?!wp-content/|wp-includes/|wp-admin/|wp-json/).)*\\.(?:webp|png|jpg|jpeg|svg|ico|css|js|txt|xml|woff2?)$).*)'],
}
