// Every currently-published blog slug (matches `marketing_blog_posts` in
// Supabase — the real content lives there, not in a static file, so this
// is a manually-kept mirror of that table's slugs) plus a map of any
// slug that got renamed after it was already indexed under its
// original name. Single source of truth for the redirect generations
// below, rather than one-off entries added by hand each time a Search
// Console report turns up another dead link: a Search Console crawl of
// the pre-rebuild WordPress site found the same 28 posts indexed under
// four different URL shapes — /resources-tools/<slug>, /blog/<slug>,
// bare /<slug>, and (for four renamed posts) their original slug — and
// the live site only ever serves /blogs/<slug>.
const CURRENT_BLOG_SLUGS = [
  'b2b-website-myths-broken',
  'business-content-ideas-no-dancing',
  'cod-optimization-reduce-rto',
  'definitive-master-guide-to-generative-engine-optimization',
  'domain-and-hosting-explained',
  'elegance-embroidery-mukesh-kumar-lucky-draw-winner',
  'facebook-page-setup-guide',
  'hiring-a-geo-expert-agencies-and-consulting-services',
  'local-seo-for-small-business-guide',
  'matjarx-complete-guide-small-business',
  'mobile-first-design-tips-ux',
  'professional-website-build-trust',
  'rastah-case-study-lessons-small-business',
  'set-up-tiktok-ads',
  'setup-easypaisa-business-website',
  'setup-jazzcash-jazz-business-website',
  'setup-payfast-payment-gateway',
  'setup-sadapay-sadabiz-website',
  'tiktok-growth-limit-switch-business-account',
  'top-5-website-mistakes-killing-conversions',
  'top-geo-and-content-automation-tools-search-strategy',
  'trends-in-digital-marketing-for-pakistani-businesses',
  'whatsapp-automation-setup',
  'why-website-is-important-for-business',
]

const RENAMED_BLOG_SLUGS = {
  'you-can-too-lessons-from-rastah-for-small-business-owners': 'rastah-case-study-lessons-small-business',
  'top-5-website-mistakes-killing-your-conversions-and-how-to-fix-them': 'top-5-website-mistakes-killing-conversions',
  'digital-marketing-trends-pakistan-2026': 'trends-in-digital-marketing-for-pakistani-businesses',
  'why-small-businesses-struggle-online': 'matjarx-complete-guide-small-business',
  // A shorter form of the Rastah post's original slug that was also
  // linked externally and 404s today.
  'you-can-too-lessons-from-rastah': 'rastah-case-study-lessons-small-business',
  // Dev Handoff v2, 1.2 (7 Dec 2026) consolidations. These used to also
  // sit in CURRENT_BLOG_SLUGS, which put a bare/:slug, /blog/:slug and
  // /resources-tools/:slug entry in front of their own /blogs/<old> ->
  // /blogs/<new> redirect below -- every old-shape URL took two hops,
  // landing on /blogs/<old> before being redirected again to <new>.
  'how-generative-engine-optimization-works': 'definitive-master-guide-to-generative-engine-optimization',
  'beyond-blue-links-how-generative-engine-optimization-drives-traffic': 'definitive-master-guide-to-generative-engine-optimization',
  'facebook-page-for-business': 'facebook-page-setup-guide',
  'mastering-ai-search-best-generative-ai-geo-training-courses': 'definitive-master-guide-to-generative-engine-optimization',
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    cpus: 2,
    // Marks this app for Next.js's security-only upgrade agent.
    agentUpgrade: 'security',
  },
  // Next's own trailing-slash 308 runs BEFORE these redirects, so a URL
  // like /pricing-table/ used to take two hops: slash strip, then the
  // prefix change. With it off, the redirects below match either form
  // (Next matches a custom route's source with an optional trailing
  // slash) and go straight to the final URL, and src/proxy.ts strips the
  // slash itself for everything else -- one hop either way.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      // /services was never a real page on the live site — the 4
      // services each have their own URL there. Redirect rather than
      // leave a dangling route now that ServicesContent requires a
      // serviceKey.
      { source: '/services', destination: '/done-for-you-website', permanent: true },

      // www never had its own content — it's the same CDN-fronted site as
      // the apex domain with no canonical redirect between them, so both
      // were live independently (duplicate content). Force everything to
      // the apex.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.matjarx.com' }],
        destination: 'https://matjarx.com/:path*',
        permanent: true,
      },

      // Old WordPress site (pre-rebuild) indexed these paths directly
      // under matjarx.com. The content moved but Google still has the
      // old URLs indexed — redirect rather than 404 real search traffic.
      { source: '/matjarx-vs-godaddy', destination: '/alternatives/matjarx-vs-godaddy', permanent: true },
      { source: '/matjarx-vs-squarespace', destination: '/alternatives/matjarx-vs-squarespace', permanent: true },
      { source: '/matjarx-vs-wix', destination: '/alternatives/matjarx-vs-wix', permanent: true },
      { source: '/terms-and-conditions', destination: '/legal/terms', permanent: true },
      { source: '/refund-policy', destination: '/legal/refund', permanent: true },
      { source: '/privacy-cookies-policy', destination: '/legal/privacy', permanent: true },
      { source: '/website-example', destination: '/website-examples', permanent: true },
      { source: '/website-audit', destination: '/complete-website-audit-for-organic-visibility', permanent: true },
      { source: '/pricing-table', destination: '/pricing', permanent: true },
      // Was a 410 in src/proxy.ts; it has a real successor, so it keeps
      // whatever authority it had by pointing there instead.
      { source: '/web-development-karachi', destination: '/website-design-karachi', permanent: true },

      // December SEO cleanup: real old-WordPress URLs with a genuine
      // successor, found still 404ing/410ing in Search Console. Each is
      // carved out of the proxy.ts GONE_PREFIXES/GONE_EXACT catch-all
      // below it would otherwise fall into -- that file's own comment
      // says to check here first before adding to that list, and these
      // are exactly that case: a prefix whose specific subpaths turned
      // out to have search demand and a real successor, unlike the rest
      // of that same prefix (e.g. /tag/tattoo has no successor and stays
      // 410; /tag/tools and /tag/resources do and are redirected here).
      { source: '/category/blog', destination: '/blogs', permanent: true },
      { source: '/category/resources-tools', destination: '/blogs', permanent: true },
      { source: '/faq_category/:path*', destination: '/faqs', permanent: true },
      { source: '/newsletter', destination: '/blogs', permanent: true },
      { source: '/tag/resources', destination: '/blogs', permanent: true },
      { source: '/tag/resources/:path*', destination: '/blogs', permanent: true },
      { source: '/tag/tools', destination: '/blogs', permanent: true },
      { source: '/plans', destination: '/pricing', permanent: true },
      { source: '/privacy-policy', destination: '/legal/privacy', permanent: true },

      // Dev Handoff v2, 1.2 (7 Dec 2026): consolidating near-duplicate GEO
      // posts and a stray "for business" variant into their single
      // canonical post, and one course-keyword post we don't target.
      // Now handled by RENAMED_BLOG_SLUGS above, which also covers their
      // /blog/, /resources-tools/ and bare shapes in one hop each.
      // Old WordPress comment-feed URLs, two segments deep -- the generic
      // /blog/:slug and bare-slug redirects below only capture one
      // segment, so these specific /<slug>/feed shapes need their own
      // entry or they fall all the way through to a 404.
      { source: '/blog/cod-optimization-reduce-rto/feed', destination: '/blogs/cod-optimization-reduce-rto', permanent: true },
      { source: '/blog/setup-jazzcash-jazz-business-website/feed', destination: '/blogs/setup-jazzcash-jazz-business-website', permanent: true },
      { source: '/blog/setup-sadapay-sadabiz-website/feed', destination: '/blogs/setup-sadapay-sadabiz-website', permanent: true },
      { source: '/set-up-tiktok-ads/feed', destination: '/blogs/set-up-tiktok-ads', permanent: true },
      { source: '/setup-jazzcash-jazz-business-website/feed', destination: '/blogs/setup-jazzcash-jazz-business-website', permanent: true },
      // Duplicate of the clinics-and-healthcare page. The route file stays
      // (nothing is deleted), but this redirect runs before routing, so
      // the duplicate is never served.
      { source: '/website-for-clinics', destination: '/website-for-clinics-and-healthcare', permanent: true },
      // Old WordPress FAQ custom post type. /faqs has no per-question
      // anchors, and the old item slugs don't map onto its questions, so
      // every item goes to the page itself rather than a guessed #anchor.
      { source: '/faq-items', destination: '/faqs', permanent: true },
      { source: '/faq-items/:path*', destination: '/faqs', permanent: true },
      // No real equivalent for the old partner-offer landing page.
      { source: '/partner-offer', destination: '/', permanent: true },

      // Blog posts that kept their old WordPress slug through a rename —
      // same content lives at a new slug now. Covers all four URL
      // shapes Search Console had indexed for these specific posts;
      // listed explicitly (rather than only relying on the generic
      // rules below) so each is a single hop straight to the real slug.
      ...Object.entries(RENAMED_BLOG_SLUGS).flatMap(([oldSlug, newSlug]) => [
        { source: `/blogs/${oldSlug}`, destination: `/blogs/${newSlug}`, permanent: true },
        { source: `/blog/${oldSlug}`, destination: `/blogs/${newSlug}`, permanent: true },
        { source: `/resources-tools/${oldSlug}`, destination: `/blogs/${newSlug}`, permanent: true },
        { source: `/${oldSlug}`, destination: `/blogs/${newSlug}`, permanent: true },
      ]),

      // Every other current post, indexed bare (no prefix at all) from
      // before the site adopted /blogs/ — safe to enumerate explicitly
      // (rather than a bare /:slug wildcard) since that would also catch
      // every real top-level route on the site.
      ...CURRENT_BLOG_SLUGS.map((slug) => ({ source: `/${slug}`, destination: `/blogs/${slug}`, permanent: true })),

      // Old WordPress site indexed posts under two other prefixes:
      // /resources-tools/<slug> (its real permalink structure) and
      // /blog/<slug> (singular — this site uses /blogs/, plural). Both
      // are exclusively legacy, so a wildcard here can't collide with a
      // real route the way a bare one could — this alone covers every
      // post's slug, current and future, without needing its own entry.
      // Two slugs that exist in the marketing_content SEO table but have no
      // route, so they 404 while looking like real pages. The content they
      // were for lives at the destinations below.
      { source: '/about', destination: '/about-us', permanent: true },
      { source: '/best-builder', destination: '/best-website-builder-pakistan', permanent: true },

      { source: '/resources-tools', destination: '/blogs', permanent: true },
      { source: '/resources-tools/:slug', destination: '/blogs/:slug', permanent: true },
      { source: '/blog', destination: '/blogs', permanent: true },
      // `:slug([^./]+)` and not `:slug`, because /public/blog/ holds the
      // post cover images and a bare wildcard swallowed them.
      //
      // The symptom was baffling: every blog image returned 200 when
      // requested directly, and every one failed through /_next/image with
      // "The requested resource isn't a valid image". Files in public/ are
      // served BEFORE redirects, so the direct request never saw this rule
      // -- but the image optimizer resolves the path through the redirect,
      // landed on /blogs/<name>.webp, got an HTML 404 back, and correctly
      // reported that HTML is not an image. All 27 covers, on every page
      // that lists a post.
      //
      // Excluding any segment containing a dot keeps the legacy redirect
      // working for real post slugs (none of which contain one) while
      // leaving files alone.
      // `/` is excluded too: without it the slug swallows a trailing
      // slash and /blog/x/ lands on /blogs/x/, which then needs a second hop.
      { source: '/blog/:slug([^./]+)', destination: '/blogs/:slug', permanent: true },

      // The old WordPress taxonomy — /artist, /project-cat, /category,
      // /tag — used to redirect here to the homepage. That is a soft 404:
      // Google's own guidance is that redirecting a pile of unrelated
      // dead URLs to the root is treated as one, and ranks worse than
      // simply saying the page is gone. It now returns 410 from
      // src/proxy.ts, along with the rest of the WordPress estate.
    ]
  },
  images: {
    // Lets next/image serve images uploaded through the admin's media
    // manager — those live in Supabase Storage (public marketing-media
    // bucket), not in this repo's own public/ folder, since a serverless
    // Next.js build can't accept runtime file writes to public/.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tbgywxuebckwhxukfkdx.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      // Some marketing_blog_posts rows store cover_image.src as a full
      // self-referencing URL (https://matjarx.com/blog/...) instead of a
      // relative path. next/image treats any absolute URL as remote and
      // 400s it unless the host is allow-listed here, even when it points
      // back at this same site -- this covers that case so a row written
      // either way renders.
      {
        protocol: 'https',
        hostname: 'matjarx.com',
        pathname: '/blog/**',
      },
      // A post with a video cover banner but no dedicated cover photo
      // (coverImage.videoId set, no real src of its own) falls back to
      // that video's own YouTube thumbnail as cover_image.src -- read
      // wherever a post's cover normally would be (og:image, related-post
      // cards), so it needs the same remote-pattern allowance.
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        pathname: '/vi/**',
      },
    ],
    // AVIF first: for photographic showcase/example images it typically
    // beats WebP by another 15-25% at the same visual quality, which is
    // where Lighthouse's "Improve image delivery" savings estimate was
    // coming from — next/image already negotiates format via the
    // request's Accept header, so declaring it here is the only change
    // needed. WebP stays as the fallback for the few clients that accept
    // it but not AVIF.
    formats: ['image/avif', 'image/webp'],
    // Default is 4 hours (14400s) — Lighthouse's "Use efficient cache
    // lifetimes" wants long-lived caching for content that rarely
    // changes, and these images (committed brand/showcase assets, or
    // admin-uploaded media that gets a new Storage URL rather than
    // overwriting an old one) qualify. A year, same as every other
    // fingerprinted asset under _next/static.
    minimumCacheTTL: 31536000,
  },
}

module.exports = nextConfig
