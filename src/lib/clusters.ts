// Internal-links topic clusters: a finer-grained grouping than pillars.ts
// (which groups the whole site into 6 broad pillars). These clusters came
// out of the Nov/Dec 2026 internal-links campaign's own CSV -- e.g. pillar
// P3 (SEO) alone spans local SEO, AI search, reviews and on-page basics as
// one undifferentiated pool; this file splits that into the campaign's own
// tighter groups, so "Keep reading" on a JazzCash setup guide shows other
// payment posts, not a GA4 tutorial.
//
// A post's cluster normally comes straight from its own `cluster` column
// on marketing_blog_posts (nullable; set in the admin editor -- see the
// matjarx-platform migration that added it). This file is only the
// FALLBACK for a post whose `cluster` column is still null, which today is
// every post from the original campaign: they were all written before that
// column existed, so they are grouped here by slug instead of needing a
// one-time backfill. A post written after the column existed is expected
// to have it set directly and never needs an entry here.
//
// A cluster's hub is looked up by cluster NAME, not by slug -- so a brand
// new post joins an existing cluster, and inherits its hub for the widget,
// purely by having its own `cluster` column match one of these names
// exactly (e.g. 'Domains, hosting & tech'). No code change needed on
// either repo to add a post to an existing cluster; only a genuinely new
// cluster (not one of the ones below) needs this file touched at all.
//
// Source: the campaign's own internal-links CSV (cluster + hub columns).

const CLUSTER_OF_SLUG: Record<string, string> = {
  // Payments
  'payment-gateways-in-pakistan': 'Payments',
  'accept-international-payments-pakistan': 'Payments',
  'jazzcash-easypaisa-business-account-rejected': 'Payments',
  'jazzcash-vs-easypaisa': 'Payments',
  'setup-easypaisa-business-website': 'Payments',
  'setup-jazzcash-jazz-business-website': 'Payments',
  'setup-payfast-payment-gateway': 'Payments',
  'setup-sadapay-sadabiz-website': 'Payments',

  // E-commerce operations
  'ecommerce-website-features-checklist': 'E-commerce operations',
  '11-11-sale-checklist-pakistan': 'E-commerce operations',
  'cod-optimization-reduce-rto': 'E-commerce operations',
  'shopify-vs-woocommerce-pakistan': 'E-commerce operations',

  // Website cost & hiring
  'website-price-in-pakistan': 'Website cost & hiring',
  'best-software-houses-in-pakistan': 'Website cost & hiring',
  'diy-vs-hiring-help-website': 'Website cost & hiring',
  'free-website-builders-pros-cons': 'Website cost & hiring',
  'how-long-to-build-a-website': 'Website cost & hiring',
  'web-design-agency-vs-freelancer': 'Website cost & hiring',
  'website-maintenance-cost-pakistan': 'Website cost & hiring',
  'website-ownership-after-development': 'Website cost & hiring',
  'website-templates-vs-custom-design': 'Website cost & hiring',

  // Building a good website
  'website-development-in-pakistan-guide': 'Building a good website',
  'b2b-website-myths-broken': 'Building a good website',
  'common-website-mistakes': 'Building a good website',
  'matjarx-complete-guide-small-business': 'Building a good website',
  'mobile-first-design-tips-ux': 'Building a good website',
  'professional-website-build-trust': 'Building a good website',
  'starting-online-business-in-pakistan': 'Building a good website',
  'top-5-website-mistakes-killing-conversions': 'Building a good website',
  'website-kaise-banaye': 'Building a good website',
  'website-pages-checklist': 'Building a good website',
  'website-post-launch-checklist': 'Building a good website',
  'website-redesign-when-and-how': 'Building a good website',
  'website-speed-core-web-vitals': 'Building a good website',
  'why-website-is-important-for-business': 'Building a good website',

  // Domains, hosting & tech -- the December posts (best-hosting-in-pakistan,
  // domain-registration-in-pakistan, ssl-certificate-explained,
  // business-email-setup-pakistan) are not listed here on purpose: they
  // join this cluster entirely through their own `cluster` column, the
  // scenario this whole column/fallback split exists to support.
  'domain-and-hosting-explained': 'Domains, hosting & tech',
  'pk-vs-com-domain': 'Domains, hosting & tech',

  // Local SEO & SEO basics
  'local-seo-for-small-business-guide': 'Local SEO & SEO basics',
  'business-listing-sites-pakistan': 'Local SEO & SEO basics',
  'ga4-basics-small-business': 'Local SEO & SEO basics',
  'google-business-profile-setup-pakistan': 'Local SEO & SEO basics',
  'google-changed-my-business-information-what-should-i-do': 'Local SEO & SEO basics',
  'how-to-rank-on-google-maps': 'Local SEO & SEO basics',
  'on-page-seo-checklist': 'Local SEO & SEO basics',
  'seo-cost-in-pakistan': 'Local SEO & SEO basics',
  'seo-vs-ads-which-first': 'Local SEO & SEO basics',

  // AI search (GEO/AEO)
  'definitive-master-guide-to-generative-engine-optimization': 'AI search (GEO/AEO)',
  'aeo-for-faqs': 'AI search (GEO/AEO)',
  'ai-search-changing-how-customers-find-businesses': 'AI search (GEO/AEO)',
  'beyond-blue-links-how-generative-engine-optimization-drives-traffic': 'AI search (GEO/AEO)',
  'hiring-a-geo-expert-agencies-and-consulting-services': 'AI search (GEO/AEO)',
  'how-generative-engine-optimization-works': 'AI search (GEO/AEO)',
  'mastering-ai-search-best-generative-ai-geo-training-courses': 'AI search (GEO/AEO)',
  'top-geo-and-content-automation-tools-search-strategy': 'AI search (GEO/AEO)',

  // Reviews & reputation
  'online-reputation-management-small-business': 'Reviews & reputation',
  'get-more-google-reviews-pakistan': 'Reviews & reputation',
  'how-to-remove-fake-google-reviews': 'Reviews & reputation',

  // Social media & ads
  'digital-marketing-guide-pakistan': 'Social media & ads',
  'business-content-ideas-no-dancing': 'Social media & ads',
  'facebook-page-setup-guide': 'Social media & ads',
  'instagram-marketing-small-business-pakistan': 'Social media & ads',
  'linkedin-marketing-b2b-pakistan': 'Social media & ads',
  'meta-vs-tiktok-ads-cost': 'Social media & ads',
  'set-up-tiktok-ads': 'Social media & ads',
  'social-media-management-diy-vs-hiring': 'Social media & ads',
  'tiktok-growth-limit-switch-business-account': 'Social media & ads',
  'trends-in-digital-marketing-for-pakistani-businesses': 'Social media & ads',

  // WhatsApp for business
  'whatsapp-business-marketing-beyond-customer-service': 'WhatsApp for business',
  'whatsapp-automation-setup': 'WhatsApp for business',

  // Client stories -- no single hub post; the campaign's "hub" for this
  // group is the /blogs/category/client-stories archive page, not a post,
  // so these four just relate to each other (see CLUSTER_HUB below).
  'rastah-case-study-lessons-small-business': 'Client stories',
  'elegance-embroidery-mukesh-kumar-lucky-draw-winner': 'Client stories',
  'hair-extension-brand-seo-case-study': 'Client stories',
  'eid-flyer-campaign-404-story': 'Client stories',
}

/** Hub post per cluster, keyed by cluster NAME (see file header). Client
 *  stories has none -- its "hub" is a category archive page, not a post. */
const CLUSTER_HUB: Record<string, string | undefined> = {
  'Payments': 'payment-gateways-in-pakistan',
  'E-commerce operations': 'ecommerce-website-features-checklist',
  'Website cost & hiring': 'website-price-in-pakistan',
  'Building a good website': 'website-development-in-pakistan-guide',
  'Domains, hosting & tech': 'domain-and-hosting-explained',
  'Local SEO & SEO basics': 'local-seo-for-small-business-guide',
  'AI search (GEO/AEO)': 'definitive-master-guide-to-generative-engine-optimization',
  'Reviews & reputation': 'online-reputation-management-small-business',
  'Social media & ads': 'digital-marketing-guide-pakistan',
  'WhatsApp for business': 'whatsapp-business-marketing-beyond-customer-service',
}

/** A post's cluster when its own `cluster` column is null (every post from
 *  the original campaign, until someone sets it directly). Null if the
 *  slug is not in this map either -- the post has no cluster at all, and
 *  the caller should fall back further (e.g. to pillars.ts). */
export function clusterOf(slug: string): string | null {
  return CLUSTER_OF_SLUG[slug] ?? null
}

/** The hub post for a cluster name, or null (no hub, e.g. Client stories,
 *  or a cluster name this file does not recognise at all). */
export function clusterHub(cluster: string): string | null {
  return CLUSTER_HUB[cluster] ?? null
}
