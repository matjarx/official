// One landing page per theme, at /templates/<slug>.
//
// ── The naming ───────────────────────────────────────────────────────────
//
// "Matjar" is متجر — shop, in Arabic — and it is the brand's own word, so
// every theme is named as a shop rather than as a website: Flower Matjar is
// a flower shop, Salon Matjar is a salon. The suffix is the product's
// identity and it stays.
//
// The keyword is not lost, it just moves. "Salon Matjar" is the <h1> and the
// name a returning visitor remembers; "salon website template" is the
// <title> and the meta description, which is what anybody actually types
// into Google. Brand in the heading, intent in the metadata.
//
// Slugs are hand-picked here rather than derived from the theme's
// structure_key, which is inconsistent by nature — `salon` next to
// `flower-matjar` next to `minimalist-matjar-product`. A column in the
// database was drafted for this and withdrawn: this is a marketing URL, it
// belongs to the marketing site, and a literal here needs no migration and
// no second source of truth.
//
// All ten themes now have one. Coffee and MatjarX Classic were held back
// while they had no content — Coffee had four pages and no sections, Classic
// had no pages at all — because a landing page framing an empty theme reads
// as a broken product rather than an unfinished one. Both were built out on
// 2026-09-26 and joined the list.
//
// ── 2027-01-01: Jan 1 template redesign ────────────────────────────────
//
// Added "Who this fits in Pakistan", per-template replacements for the four
// sentences that used to be identical on every page, and ten new entries
// (D1–D10) for themes that only ever linked to /templates?<slug>-website-
// template with no page of their own.
//
// The ten new entries' `themeKey` were GUESSES (slug-matched), since this
// file has no DB access and nothing in the Jan 1 content package states the
// real `structure_key`. 7 of 10 guesses turned out right, checked directly
// against app.matjarx.com/themes/<key>: finance, perfume, boutique, bedding,
// manufacturing, accessories, and beauty as "makeup-matjar" rather than
// "beauty-matjar" (the page itself stays at /templates/beauty-matjar --
// only `themeKey` changed). The other three needed the owner's own
// structure_key lookup, confirmed 1 Jan 2027: Industrial is
// "steelline-industrial", Import Export Goods is "goods-matjar", B2B
// Clothing is "premium-matjar" -- none guessable from the name. `primary`/
// `accent` for those three are the theme's own colours from that lookup;
// the other seven's colours are still a guess (nothing samples the theme's
// actual CSS the way the original ten were -- see the class comment below).

/** Which industry page carries the full commercial pitch, where one exists.
 *  Deliberately NOT repeated on the landing page: two pages arguing the same
 *  case for "salon website" split the signal and Google picks one. The
 *  landing page sells the design; the industry page sells the service. */
export type ThemeLanding = {
  /** URL: /templates/<slug> */
  slug: string
  /** The theme's `structure_key` in the platform — what /themes/<key> serves. */
  themeKey: string
  /** Display name, Matjar convention. */
  name: string
  /** One line under the H1. Says what it is for, not why websites matter. */
  tagline: string
  /** <title> and meta description carry the search intent, not the brand. */
  metaTitle: string
  metaDesc: string
  /** H1 override, when it needs to differ from `name` (Classic Matjar's
   *  service-framing fix, 15 Dec 2026). Falls back to the spec-sheet h1 from
   *  generated/seo-map.json, then to `name`. */
  h1?: string
  /** Pitch: three things this theme does that a generic template does not. */
  highlights: { title: string; body: string }[]
  /** Who this design is built for, in Pakistan. New H2 section, added Jan 1
   *  2027; not yet written for Bakery (stays Coming Soon) or the noindexed
   *  Scottish Clothing page. */
  whoThisFits?: string
  /** The pages a client gets on day one, in the theme's own words. Empty for
   *  a template with no page list written yet — the pill row is dropped
   *  rather than shown empty (see ThemeLandingContent). */
  pages: string[]
  /** Per-template replacement for the generic paragraph under "What we build
   *  from this design" (the section used to be headed "Every page, ready on
   *  day one" — renamed Jan 1 2027, see Design_Redesign_Queue.md). */
  whatWeBuildLine?: string
  /** Per-template replacement for the generic "Built for businesses across
   *  Pakistan" paragraph. */
  builtForPakistanLine?: string
  /** Per-template replacement for the closing "Start with [name]" paragraph. */
  startWithLine?: string
  /** Per-template lead-in sentence before the guide/industry link. Falls
   *  back to the generic "Want the full case first…" line. */
  guideLeadIn?: string
  /** Overrides `industryHref` as the guide-link target — for a template with
   *  no matching industry page, or Classic's done-for-you-website fix. */
  guideHref?: string
  /** Overrides the default "Read about websites for {industryLabel}" anchor text. */
  guideLinkText?: string
  /** Skips the lead-in sentence entirely and renders the guide link as its
   *  own sentence (Classic: the old "ecommerce website" link is gone, not
   *  replaced with another "want the full case first" framing). */
  guideNoLeadIn?: boolean
  /** Visible FAQ, word for word — also emits FAQPage schema via FaqSection.
   *  Not yet written for any template; left for the content chat to fill in. */
  faqs?: { question: string; answer: string }[]
  /** One extra line under the tagline. Not yet written; left for the content
   *  chat to fill in. */
  openingLine?: string
  /** The theme's real colours, sampled from its own CSS.
   *
   *  NOT read from `themes.primary_color`: four of the ten still hold the
   *  admin form's default #2563eb, a generic blue that appears nowhere in
   *  the actual design — Salon's site is gold and near-black, Sports Shoes
   *  is acid yellow on black. A landing page painted from that column would
   *  misrepresent the very thing it is selling.
   *
   *  `primary` is dark enough to carry white text (the closing band); it is
   *  the CTA surface, not necessarily the theme's loudest colour. `accent`
   *  is the bright one, used at small sizes where contrast does not apply. */
  primary: string
  accent: string
  /** Industry page slug, or null where no matching page exists yet. */
  industryHref: string | null
  industryLabel: string | null
  /** City page keys this trade actually clusters in — used for the local
   *  links block. Every one is a real /website-design-<key> page. */
  cities: string[]
  /** Set true to keep this template out of Google while it's not worth
   *  ranking for (e.g. a niche that doesn't fit the target audience). The
   *  page still renders normally; only indexing and the sitemap are affected. */
  noindex?: boolean
}

const COMMON_CITIES = ['lahore', 'karachi', 'islamabad', 'faisalabad', 'rawalpindi', 'multan', 'peshawar', 'gujranwala']

export const THEME_LANDINGS: ThemeLanding[] = [
  // ── Added 2026-10-08, second batch ────────────────────────────────────
  //
  // Fightwear and Tea were built (5 pages and 20/42 sections each, and
  // both /themes/<key> previews return 200) but are still flagged
  // coming_soon with no demo site. getThemes() filters coming_soon out, so
  // until that flag is cleared these two pages fall back to the Launch
  // plan in their CTA -- which is the exact bug minPlanFor exists to
  // prevent. The flag is a data fix, not a code one.
  //
  // Tea's colours are a worked example of why `primary` is not read from
  // themes.primary_color: that column holds #a6d86b, a bright green that
  // scores 1.66 against white text and would make the closing band
  // unreadable. The near-black is `primary`; the green is `accent`, which
  // is where a bright colour belongs.
  {
    slug: 'fightwear-matjar',
    themeKey: 'fightwear-matjar',
    name: 'Fightwear Matjar',
    tagline: 'A hard-edged storefront for fight gear, gyms and combat sports brands.',
    metaTitle: 'Fightwear & Combat Sports Website Template | Fightwear Matjar',
    metaDesc:
      'A ready-made website for fight gear brands and combat sports gyms: a dark, heavy design built around product photography, with a quote route for team and club orders.',
    highlights: [
      { title: 'Dark, because the kit is', body: 'Near-black with an oxblood and brass palette. Gloves, pads and rashguards photograph against it rather than disappearing into white.' },
      { title: 'Built for club orders', body: 'The quote route assumes a gym kitting out thirty people, not one person buying one pair of gloves.' },
      { title: 'Five pages, fast', body: 'A short site that loads on a phone in a gym car park, which is where this gets read.' },
    ],
    whoThisFits:
      "This fits a gym or combat-sports academy kitting out its own members, or a distributor supplying gloves, wraps, pads and rashguards to gyms in bulk — the kind of buyer ordering thirty sets at once, not one person buying one pair online. The design is built around that buyer: we set the site up so every path leads to a quote form instead of a cart. A gym placing a club order wants that form to ask for sizes and quantities across a group straight away, not make them add items one at a time the way a retail checkout would. A Sialkot fight-gear maker supplying local gyms, or a combat-sports academy branding its own kit for members, both work the same way here: send us photos and prices, we build the pages around them, and every enquiry comes in through one quote form.",
    pages: ['Home', 'Get a quote', 'Contact', 'Blog'],
    whatWeBuildLine: "The preview already shows fight gear, not placeholder stock photos. Send your products and your gym's branding, and we build your real pages from it.",
    builtForPakistanLine: "A gym in Gujranwala gets the same hosting, support and quote-routing as one in Karachi — city doesn't change how the site works.",
    startWithLine: "Send us your gear list, your prices and your gym or store's name, and this goes live in 7 business days.",
    guideLeadIn: "Not sure yet? See the cost, what's included and the timeline before you commit.",
    primary: '#0e0f13',
    accent: '#c9a24a',
    industryHref: '/website-for-gyms-and-fitness',
    industryLabel: 'gyms and fitness businesses',
    cities: COMMON_CITIES,
  },
  {
    slug: 'tea-matjar',
    themeKey: 'tea-matjar',
    name: 'Tea Matjar',
    tagline: 'A warm, produce-led storefront for tea growers, blenders and cafés.',
    metaTitle: 'Tea & Beverage Website Design Template | Tea Matjar',
    metaDesc:
      'A ready-made website for tea brands and blenders: a design built around origin, leaf and process, with an About page that carries the story a premium tea sells on.',
    highlights: [
      { title: 'Origin is the product', body: 'Layouts that give estate, altitude and harvest the room they need — the details a premium tea buyer reads before the price.' },
      { title: 'Green against near-black', body: 'A fresh-leaf green on a dark ground, so packaging and loose-leaf photography carry real colour.' },
      { title: 'The story has its own page', body: 'A proper About page, because a tea brand is bought on where it comes from as much as what it costs.' },
    ],
    whoThisFits:
      "This fits a tea importer or blending house that sources leaf from estates abroad and blends, packs and brands it here, or a café built around its own house blends — not a general grocery store that happens to stock tea tins alongside everything else. That's what this design is made to show: the brand's own story, and products that lead with origin, altitude and harvest — details about the tea garden a specific blend draws on, not something generic. Pakistan grows very little tea of its own, so in practice that's the difference between a chai, green tea or kahwa brand that can say exactly where its leaf comes from, and one that can't. A café using the same design just needs its own blends and a short \"find us\" section, which we add when we build the site, without inventing an estate story it doesn't have.",
    pages: ['Home', 'About', 'Contact', 'Blog'],
    whatWeBuildLine: "There's no placeholder text in this preview; it's written for a tea brand. Tell us what's different about yours and we build your pages around it.",
    builtForPakistanLine: "Hosting and support don't depend on your city. A tea brand in Lahore and one in Peshawar get exactly the same from us.",
    startWithLine: "Give us your blends, your sourcing and your own words for the About page — we'll have it live in 7 business days.",
    guideLeadIn: "Curious about price and timeline first? That's covered in the full guide.",
    primary: '#070a08',
    accent: '#a6d86b',
    industryHref: '/website-for-restaurants',
    industryLabel: 'cafés and food businesses',
    cities: COMMON_CITIES,
  },
  // ── Added 2026-10-08 ──────────────────────────────────────────────────
  //
  // Four themes had a finished design, a published demo and no landing
  // page, so the gallery showed them and no URL could rank for them.
  //
  // Colours are the theme's own, checked against the hexes its sections
  // actually use rather than taken on trust from `themes.primary_color` --
  // the four that still hold the admin default would have painted these
  // pages a blue that appears nowhere in the design. These four do match.
  //
  // The page lists are the theme's REAL pages, read from its own rows, not
  // an idealised set: Sportwear ships five, and saying eight would be a
  // promise the template does not keep.
  {
    slug: 'interior-matjar',
    themeKey: 'interior-matjar',
    name: 'Interior Matjar',
    tagline: 'A project-led site for interior fit-out, wrapping and renovation firms.',
    metaTitle: 'Interior Design & Fit-Out Website Template | Interior Matjar',
    metaDesc:
      'A ready-made website for interior fit-out and renovation companies: a project gallery that sells the work, service pages per discipline and a quote form on every one.',
    highlights: [
      { title: 'The work does the selling', body: 'A projects grid built for before-and-after pairs, because that is the one thing a prospect wants to see.' },
      { title: 'A page per service', body: 'Each discipline gets its own URL rather than a bullet on one long page, so each can rank for what it actually is.' },
      { title: 'A quote form that follows', body: 'Every service page ends in the same short form. No hunting for a contact page.' },
    ],
    whoThisFits:
      'This fits an interior fit-out contractor doing offices, retail or restaurant interiors, a car or home wrapping studio, or a renovation firm taking on full-house makeovers — not a furniture retailer selling individual pieces. A client hiring a fit-out firm in Pakistan wants to see finished projects before they call, which is why this design leads with a projects grid made for before-and-after pairs rather than a single hero image. When we build the site, each service (fit-out, wrapping, renovation) gets its own page rather than a shared bullet list, because a client searching for "office interior Lahore" and one searching for "car wrapping Karachi" are looking for completely different things, even from the same company. Each of those pages ends in a short quote form, so a lead never has to hunt for a contact page after deciding they\'re interested. For a real example of this kind of site, see Lux Builders, a custom-home and renovation builder, on our [website examples](/website-examples) page.',
    pages: ['Home', 'Services', 'Projects', 'Get a quote', 'About', 'Blog', 'Contact'],
    whatWeBuildLine: 'This design comes with a project layout made for fit-out work. Give us your own projects and services, and we turn it into your site.',
    builtForPakistanLine: 'Whether your crew is based in Islamabad or Multan, the site, its hosting and its support stay the same — only your project photos change.',
    startWithLine: "Share your past projects, your services and your rates, and the site's live in 7 business days, photos and all.",
    guideLeadIn: "If you want the cost and timeline laid out before deciding, that's in the full guide.",
    primary: '#171513',
    accent: '#c9ad82',
    industryHref: '/website-for-construction-companies',
    industryLabel: 'construction and fit-out firms',
    cities: COMMON_CITIES,
  },
  {
    slug: 'real-estate-matjar',
    themeKey: 'real-estate-matjar',
    name: 'Real Estate Matjar',
    tagline: 'A listings-first site for estate agents and property developers.',
    metaTitle: 'Real Estate Website Design & Template | Real Estate Matjar',
    metaDesc:
      'A ready-made estate agency website with a property listings grid, enquiry forms on every listing and an About page that builds the trust a sale needs.',
    highlights: [
      { title: 'Properties, not products', body: 'A listings layout that leads with location, size and price — the three things a buyer filters on.' },
      { title: 'An enquiry on every listing', body: 'The form sits with the property, so an interested buyer never has to go and find it.' },
      { title: 'Built to be believed', body: 'An About page with the licence, the team and the track record, because a property enquiry is a high-trust one.' },
    ],
    whoThisFits:
      'This fits an estate agency listing plots, houses and apartments for sale or rent, or a developer marketing units in its own project — not a construction firm whose site is built around finished work rather than active listings. This design leads each listing with location, size and price, the three things a property buyer sorts by. When we build your site, the enquiry form sits on the listing itself, so an interested buyer doesn\'t have to go looking for a contact page. We also give your agency\'s licence, team and track record a clear place, because a property enquiry needs more trust than most: a buyer wants to know who they\'re dealing with before they call. An Islamabad or Lahore agency running a constantly changing list of plots and houses is exactly what this design is made for. For a real example, see Askari Estates, an Islamabad agency with live plot and house listings, on our [website examples](/website-examples) page.',
    pages: ['Home', 'Properties', 'Get a quote', 'About us', 'Blog', 'Contact'],
    whatWeBuildLine: 'Your listings and your team go into a design already set up for property, so nothing starts from a blank page.',
    builtForPakistanLine: 'City doesn\'t change what you get: the same hosting, the same support, whether your listings are in Karachi or Peshawar.',
    startWithLine: "We build this out around your actual listings — the properties, the prices, the photos — and it's live in 7 business days.",
    guideLeadIn: "Cost, inclusions and turnaround are all in the full guide, if you'd rather read that first.",
    primary: '#1f2a27',
    accent: '#c8a96a',
    industryHref: '/website-for-real-estate',
    industryLabel: 'estate agents',
    cities: COMMON_CITIES,
  },
  {
    slug: 'scottish-clothing-matjar',
    themeKey: 'scotish-clothing-matjar',
    name: 'Scottish Clothing Matjar',
    tagline: 'A made-to-measure storefront for kilts, tartan and formal highland wear.',
    metaTitle: 'Kilt & Highland Wear Website Template | Scottish Clothing Matjar',
    metaDesc:
      'A ready-made storefront for made-to-measure clothing: a measuring guide, shipping and returns answered up front, and customer reviews where a buyer looks for them.',
    highlights: [
      { title: 'A measuring guide that reduces returns', body: 'Its own page, written to be followed with a tape measure in hand — the single biggest cost in made-to-measure.' },
      { title: 'Shipping answered before it is asked', body: 'Delivery times and returns have their own URL, because an international buyer checks before adding to a basket.' },
      { title: 'Reviews where the doubt is', body: 'A dedicated reviews page, which is what a first-time buyer of an expensive garment goes looking for.' },
    ],
    pages: ['Home', 'Measuring guide', 'Shipping and delivery', 'Customer reviews', 'FAQs', 'About', 'Blog', 'Contact'],
    primary: '#1f2a33',
    accent: '#9e1b2a',
    noindex: true,
    industryHref: '/website-for-boutiques',
    industryLabel: 'boutiques and clothing brands',
    cities: COMMON_CITIES,
  },
  {
    slug: 'sportwear-matjar',
    themeKey: 'sportwear-matjar',
    name: 'Sportwear Matjar',
    tagline: 'A dark, product-led storefront for sportswear and technical apparel.',
    metaTitle: 'Sportswear Website Design & Template | Sportwear Matjar',
    metaDesc:
      'A ready-made sportswear website: a dark product-led design that makes kit photography carry the page, with enquiry routing built for wholesale and custom orders.',
    highlights: [
      { title: 'Dark, so the product is not', body: 'A near-black palette with a brass accent — kit photography reads brighter against it than on white.' },
      { title: 'Built for bulk enquiries', body: 'The contact route assumes a team order or a wholesale question, not a single checkout.' },
      { title: 'Five pages, and that is the point', body: 'A short site that loads fast and says one thing, rather than ten pages nobody reads.' },
    ],
    whoThisFits:
      'This fits a sportswear or technical-apparel brand that sells mainly through team and wholesale orders — a kit supplier fitting out a cricket or football club, or an academy uniform maker pitching to schools — rather than a retail label built around individual shoppers. This design keeps things short on purpose: one strong impression of the kit, then a clear route to an enquiry built around a team order or a wholesale question. That matches how apparel brands in Pakistan that supply clubs, academies and corporate uniforms are usually approached: a team captain or a procurement officer asking about a batch, not a single customer buying one shirt. Sialkot and Faisalabad makers selling to teams and institutions, rather than running their own retail store, are the clearest fit. When we build your site, we fill it with your kit, your sizes and your order details.',
    pages: ['Home', 'About', 'Blog', 'Contact'],
    whatWeBuildLine: "The preview is filled with sportswear copy, not empty boxes. Point out what doesn't match your brand and our team changes it as we build.",
    builtForPakistanLine: "Support works the same no matter where you're based — a bulk enquiry to a Faisalabad supplier is handled exactly like one to a Lahore brand.",
    startWithLine: "This fills in with your kit, your pricing structure and your brand's own voice; 7 business days and it's live.",
    guideLeadIn: "The full guide has the price, what's included and how long it takes, if that's what you need before deciding.",
    primary: '#16181b',
    accent: '#d4b27a',
    industryHref: '/website-for-online-stores-ecommerce',
    industryLabel: 'online stores',
    cities: COMMON_CITIES,
  },
  {
    slug: 'salon-matjar',
    themeKey: 'salon',
    name: 'Salon Matjar',
    tagline: 'A booking-first storefront for salons, spas and barbers.',
    metaTitle: 'Salon Website Design & Template | Salon Matjar',
    metaDesc:
      'A ready-made salon website with online booking, a service menu with prices, stylist profiles and a gallery. Live in seven days, built for you.',
    highlights: [
      { title: 'Booking before browsing', body: 'The appointment form sits above the fold on every page, because a salon site has one job.' },
      { title: 'A service menu that prices itself', body: 'Treatments, durations and prices in a layout that reads on a phone at arm’s length.' },
      { title: 'Stylists, not stock photos', body: 'Team profiles with specialities, so a client can ask for someone by name.' },
    ],
    whoThisFits:
      "This fits a salon, spa or barbershop with more than one stylist and a service menu people compare before booking — not a home-based stylist taking appointments over WhatsApp with no fixed price list. This design puts booking first. When we build your site, the appointment form is easy to reach from every page, because a salon site has one main job: moving someone from browsing to booking a slot. Your services, how long each one takes and what it costs are laid out to read easily on a phone, where most people check before they book. Stylist profiles carry each person's specialities by name, so a returning client can ask for the same stylist again and a new client can choose based on what they need done. For a real example, see Zulfay Hair, which takes bookings across three branches, on our [website examples](/website-examples) page.",
    pages: ['Home', 'Services & prices', 'Book an appointment', 'Our stylists', 'Gallery', 'About', 'Contact', 'Blog'],
    whatWeBuildLine: 'What you see in the preview already reads like a working salon. Your own services, prices and stylists take its place when we build your site.',
    builtForPakistanLine: 'Move the salon from Multan to Islamabad and nothing about the hosting or support changes with it.',
    startWithLine: "Once we have your services, your prices and your team, 7 business days is all it takes to go live.",
    guideLeadIn: 'Before you decide, the full guide covers exactly what it costs and how long it takes.',
    primary: '#5C4526',
    accent: '#C9A96A',
    industryHref: '/website-for-salons-and-spas',
    industryLabel: 'salons and spas',
    cities: COMMON_CITIES,
  },
  {
    slug: 'flower-matjar',
    themeKey: 'flower-matjar',
    name: 'Flower Matjar',
    tagline: 'A florist storefront built around occasions and same-day delivery.',
    metaTitle: 'Florist Website Design & Flower Shop Template | Flower Matjar',
    metaDesc:
      'A ready-made flower shop website — shop by occasion, gift sets, wedding enquiries and same-day delivery. Built for you in seven days.',
    highlights: [
      { title: 'Shop by occasion', body: 'Birthdays, condolences, weddings — how people actually buy flowers, not by stem type.' },
      { title: 'Gift sets that upsell themselves', body: 'Bundles with add-ons at checkout, because a bouquet is rarely the whole order.' },
      { title: 'Weddings get their own room', body: 'A separate enquiry path for events, kept clear of the everyday delivery flow.' },
    ],
    whoThisFits:
      "This design fits a florist that sells around occasions — birthdays, condolences, weddings — rather than by stem type, since that's how most flower buyers think when they order. The layout groups products by occasion first, pairs gift sets with add-ons at the point of ordering rather than leaving a bouquet as a standalone purchase, and keeps weddings and events on a separate enquiry path, so a same-day birthday order and a six-month wedding booking never compete for the same attention. A Lahore or Karachi florist already running same-day delivery, or a gift-and-flowers business adding weddings as a second line, is exactly who this design is built around. When we build your site from this design, we bring in your own occasions, your own gift bundles and your own photos, so it reads as your shop from the first visit. For a real example, see The Flower Shop, a same-day flower and cake delivery business in the UAE, on our [website examples](/website-examples) page.",
    pages: ['Home', 'Shop by occasion', 'Gift sets', 'Weddings & events', 'About', 'Contact', 'Blog'],
    whatWeBuildLine: "Open the live preview and you'll see a florist's shop, not an empty theme. Whatever should be different for yours, we change as we build.",
    builtForPakistanLine: 'A Karachi florist and a Peshawar florist get exactly the same hosting and support from us.',
    startWithLine: 'Send us your occasions, your gift sets and your photos. Your shop goes live in 7 business days.',
    primary: '#54603F',
    accent: '#B9836F',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },
  {
    slug: 'pet-store-matjar',
    themeKey: 'pet-store-matjar',
    name: 'Pet Store Matjar',
    tagline: 'A vet clinic, grooming spa and pet shop under one roof.',
    metaTitle: 'Pet Shop & Vet Clinic Website Template | Pet Store Matjar',
    metaDesc:
      'A ready-made pet store website with appointment booking, a shop by pet catalogue, grooming services and 24/7 emergency contact.',
    highlights: [
      { title: 'Two businesses, one site', body: 'A clinic that books and a shop that sells, without either burying the other.' },
      { title: 'Shop by pet', body: 'Dogs, cats, small pets — the first question every customer asks themselves.' },
      { title: 'Emergency, always visible', body: 'A 24/7 line pinned in the header, where a worried owner will find it.' },
    ],
    whoThisFits:
      'This design fits a pet business that does more than one thing — a vet clinic that also grooms, or a grooming spa that also sells pet products. It keeps a bookable clinic and a browsable shop equally visible, so neither side buries the other. Products are grouped by pet (dogs, cats, small pets) first, because that\'s the first question any pet owner asks before looking at anything else. An emergency line stays pinned where a worried owner will see it straight away. That matters most for a clinic-and-shop combination, since a routine shopper and someone with a sick animal can be on the same site at the same moment. A Karachi or Lahore pet business running a clinic, grooming and retail together, rather than just one of the three, is the clearest fit for this design. When we build your site, we bring in your vets, your grooming services and prices, and your shop range, each with its own clear place.',
    pages: ['Home', 'Shop', 'Book an appointment', 'Services', 'Grooming', 'Meet the vets', 'Emergency 24/7', 'Blog'],
    whatWeBuildLine: "This preview is set up for a vet clinic and pet shop together. Point out what doesn't match your business and we build your version from there.",
    builtForPakistanLine: "Whichever city your clinic is in, we host and support the site the same way.",
    startWithLine: 'Your clinic services, your grooming menu and your shop range are what we build in. Allow 7 business days.',
    primary: '#173F35',
    accent: '#F0A83C',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },
  {
    slug: 'sports-shoes-matjar',
    themeKey: 'sports-shoes-matjar',
    name: 'Sports Shoes Matjar',
    tagline: 'A footwear storefront with sizes, variants and a size guide.',
    metaTitle: 'Shoe Store & Footwear Website Template | Sports Shoes Matjar',
    metaDesc:
      'A ready-made online shoe store — size and colour variants, a size guide, reviews and a checkout that takes cash on delivery.',
    highlights: [
      { title: 'Sizes done properly', body: 'Variants per size and colour, with stock per variant, so nobody orders what you cannot ship.' },
      { title: 'A real size guide', body: 'Its own page, because returns in footwear are almost always a sizing problem.' },
      { title: 'Reviews near the button', body: 'Social proof beside the price, not buried at the bottom of the page.' },
    ],
    whoThisFits:
      'This design fits a footwear retailer selling shoes with real size and colour variants, where the biggest cause of returns is a wrong size rather than a wrong product. That\'s why the design gives the size guide real space instead of a footnote, and puts reviews next to the price rather than at the bottom, where a buyer stuck between two sizes can actually use them. A sneaker or sports-shoe store carrying several brands and a full size range, rather than a single-model seller, is who this design is built around. That includes a Lahore or Karachi shop that already sells in store and wants the same range online. When we build your site from this design, we bring in your own sizes, your own stock levels for each size and colour, and your own product photos, so a buyer can tell at a glance what\'s available in their size before they add anything to the cart.',
    pages: ['Home', 'Shop', 'Collections', 'Size guide', 'Reviews', 'About', 'Contact', 'Blog'],
    whatWeBuildLine: "Nothing in the preview is filler: the copy is already about shoes. Your brands, sizes and photos replace it when we build your store.",
    builtForPakistanLine: "Faisalabad or Rawalpindi, your store's hosting and support don't change.",
    startWithLine: 'In 7 business days, this design becomes your store, built around your sizes, stock and product photos.',
    guideLeadIn: "What it costs, what's included and how long it takes are all covered in the full guide, if you want that first.",
    primary: '#0B0B0B',
    accent: '#D7FF2B',
    industryHref: '/website-for-online-stores-ecommerce',
    industryLabel: 'online stores',
    cities: COMMON_CITIES,
  },
  {
    slug: 'leather-matjar',
    themeKey: 'leather-goods',
    name: 'Leather Matjar',
    tagline: 'A B2B catalogue for manufacturers who quote rather than sell.',
    metaTitle: 'Leather Goods Manufacturer Website Template | Leather Matjar',
    metaDesc:
      'A ready-made B2B leather goods website — product catalogue, quote requests instead of a cart, material specs and export enquiries.',
    highlights: [
      { title: 'Quotes, not carts', body: 'Wholesale does not check out. Every product ends in a request, with quantities and specs.' },
      { title: 'Built for export enquiries', body: 'MOQ, materials and lead times stated up front, so the first email is already qualified.' },
      { title: 'A catalogue buyers can browse', body: 'Deep category nesting for ranges that run to hundreds of SKUs.' },
    ],
    whoThisFits:
      'This design fits a leather goods manufacturer selling wholesale and export, not a retail brand selling single bags or wallets to individual shoppers. Every product ends in a quote request that asks for quantities and specs, rather than a checkout, because a wholesale buyer is ordering a run, not one item. MOQ, materials and lead times are stated up front on every product, so the first enquiry that comes in is already a qualified one — a buyer who knows what they\'re asking for, not a shopper still deciding. The category structure is made to hold a catalogue running into hundreds of products without turning into one long scroll. That suits leather makers in Sialkot, Lahore and Karachi who sell to buyers abroad and need a catalogue those buyers can browse on their own time. When we build your site from this design, we bring in your own ranges, your own MOQs and your own lead times.',
    pages: ['Home', 'Catalogue', 'Request a quote', 'Materials', 'Our process', 'About', 'Contact', 'Blog'],
    whatWeBuildLine: "This design doesn't start blank: the live preview already reads like a wholesale leather catalogue. Tell us where that's wrong for your range and we adjust it before launch.",
    builtForPakistanLine: 'A leather exporter in Sialkot gets the same hosting and support as a catalogue run from Lahore.',
    startWithLine: "Your own ranges, MOQs and lead times go into this once we start — 7 business days later, it's live.",
    guideLeadIn: 'Full pricing, inclusions and timeline are one click away in the full guide.',
    primary: '#1C1917',
    accent: '#D4AF37',
    industryHref: '/website-for-b2b-leather-goods-manufacturer',
    industryLabel: 'leather goods manufacturers',
    cities: ['sialkot', 'lahore', 'karachi', 'faisalabad', 'gujranwala', 'multan'],
  },
  {
    slug: 'bakery-matjar',
    themeKey: 'bakery-and-cafe',
    name: 'Bakery Matjar',
    tagline: 'A bakery and café storefront with a menu and custom orders.',
    metaTitle: 'Bakery & Café Website Design Template | Bakery Matjar',
    metaDesc:
      'A ready-made bakery website — daily menu, custom cake orders, delivery and a shop people can actually order from.',
    highlights: [
      { title: 'The menu is the homepage', body: 'What is fresh today, priced and photographed, before anything else.' },
      { title: 'Custom orders have a form', body: 'Cakes get their own enquiry path — date, size, message, photo reference.' },
      { title: 'Built for repeat orders', body: 'Reorder from an account, because a bakery lives on the same people every week.' },
    ],
    pages: ['Home', 'Menu', 'Custom orders', 'Shop', 'About', 'Contact'],
    primary: '#7A3D11',
    accent: '#D2691E',
    industryHref: '/website-for-restaurants',
    industryLabel: 'restaurants and cafés',
    cities: COMMON_CITIES,
  },
  {
    slug: 'minimalist-matjar',
    themeKey: 'minimalist-matjar-product',
    name: 'Minimalist Matjar',
    tagline: 'A clean product storefront that gets out of the way.',
    metaTitle: 'Minimal Online Store Website Template | Minimalist Matjar',
    metaDesc:
      'A ready-made minimal ecommerce website — product catalogue, mega-menu navigation, blog and checkout. Neutral enough for any brand.',
    highlights: [
      { title: 'Your photography does the talking', body: 'Neutral type and generous space, designed to disappear behind good product shots.' },
      { title: 'A mega-menu that scales', body: 'Built for a catalogue that grows past what a simple nav can hold.' },
      { title: 'Fits any palette', body: 'Colours are tokens — change three and the whole store follows.' },
    ],
    whoThisFits:
      "This design fits a product brand built around strong photography and a catalogue that keeps growing — a boutique, a homeware line, a jewellery brand — rather than a business built around booking or enquiries. The layout stays deliberately plain, with generous space and neutral type, so product photography carries the page instead of competing with it. The mega-menu is made to hold a catalogue that outgrows a simple menu bar, which matters once a boutique moves from a handful of items to dozens of categories. Because the colours are set in one place, the same layout can carry a completely different brand palette without a rebuild, which is why this design suits more than one kind of product brand. When we build your site, we set your colours, bring in your own photos and organise your categories so shoppers can find things as the range grows. For a real example, see Elegance Embroidery, a hand-stitched boutique, on our [website examples](/website-examples) page.",
    pages: ['Home', 'Shop', 'Collections', 'Product pages', 'About', 'Contact', 'Blog'],
    whatWeBuildLine: "Rather than starting from nothing, the live preview already shows this design filled with product copy. Mark up what's off for your brand and we rebuild it around your own catalogue.",
    builtForPakistanLine: 'Hosting and support don\'t shift by location: a boutique in Gujranwala gets the same setup as one in Islamabad.',
    startWithLine: 'However big your catalogue is, we build this design around it in 7 business days, your products and photos throughout.',
    guideLeadIn: "The full guide has the pricing, inclusions and timeline, if you'd like that before going further.",
    primary: '#003366',
    accent: '#707538',
    industryHref: '/website-for-online-stores-ecommerce',
    industryLabel: 'online stores',
    cities: COMMON_CITIES,
  },
  {
    slug: 'minimalist-service-matjar',
    themeKey: 'minimalist-matjar-service',
    name: 'Minimalist Service Matjar',
    tagline: 'A clean service site for consultants, agencies and studios.',
    metaTitle: 'Service Business Website Template | Minimalist Service Matjar',
    metaDesc:
      'A ready-made website for a service business — service pages, enquiry forms, case studies and a blog. No cart, no clutter.',
    highlights: [
      { title: 'Enquiries, not checkout', body: 'No cart anywhere. Every page ends in a conversation instead of a transaction.' },
      { title: 'A page per service', body: 'Each one can rank on its own, which is how service businesses get found.' },
      { title: 'Proof built in', body: 'Case studies and testimonials as real sections, not an afterthought.' },
    ],
    whoThisFits:
      "This design fits a consultancy, agency or studio that sells expertise rather than products — a marketing agency, a law firm, a design studio — where every visit should end in a conversation rather than a purchase. When we build your site, each service gets its own page rather than a shared list, because someone searching for one specific service wants something different from someone searching for another, even from the same business. Case studies and testimonials sit as real sections rather than a single quote tucked into a footer, since a service business usually sells on trust and past results more than on price. A Lahore or Karachi consultancy, studio or professional practice that wants every page to lead toward a conversation, not a sale, is who this design is built around. We bring in your own services, your own case studies and your clients' own words. For a real example, see Chaudhry & Fitzgerald Law, a Lahore law firm with a confidential consultation form, on our [website examples](/website-examples) page.",
    pages: ['Home', 'Services', 'Case studies', 'About', 'Contact', 'Blog'],
    whatWeBuildLine: "Open the live preview and it already reads like a working consultancy site. Tell us what's different about yours and we adjust it.",
    builtForPakistanLine: "A consultancy in Peshawar and one in Karachi are hosted and supported the same way; the city on your letterhead doesn't change the setup.",
    startWithLine: 'Bring your services, your case studies and your own words, and this becomes your site in 7 business days.',
    primary: '#003366',
    accent: '#707538',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },
  {
    slug: 'coffee-matjar',
    themeKey: 'coffee',
    name: 'Coffee Matjar',
    tagline: 'A roastery storefront built around subscriptions.',
    metaTitle: 'Coffee Shop & Roastery Website Template | Coffee Matjar',
    metaDesc:
      'A ready-made coffee website — shop by roast, recurring subscriptions people can pause themselves, and a café page that brings them in.',
    highlights: [
      { title: 'Subscriptions that do not trap anyone', body: 'Skip, pause or cancel from an account. The reason people sign up is knowing they can stop.' },
      { title: 'Roast date on every bag', body: 'Freshness is the whole pitch for speciality coffee, so it is on the product, not buried in an FAQ.' },
      { title: 'The café gets a page', body: 'A roastery with a room is two businesses. Both are findable.' },
    ],
    whoThisFits:
      'This design fits a coffee roastery that sells bags to take home and subscriptions, and may also run a café — not a single café with no retail side at all. Subscriptions can be skipped, paused or cancelled from an account, because people are more willing to sign up when they know they can stop. The roast date sits directly on the product rather than buried in an FAQ, since freshness is the whole pitch for speciality coffee: a buyer wants to see it before they decide. Where a roastery also runs a café, that side of the business gets its own place in the design rather than disappearing behind the online shop, because a roastery with a café is really two businesses that both need to be found. A speciality roaster in Karachi, Lahore or Islamabad selling beans online as well as by the cup is the clearest fit. For a real example of a roastery site, see Intelligentsia on our [website examples](/website-examples) page.',
    pages: ['Home', 'Shop', 'Subscriptions', 'The café', 'Brew guides', 'About', 'Contact', 'Blog'],
    whatWeBuildLine: "Not a blank theme: the live preview already shows a coffee roastery's own copy, roast dates and all. Say what needs to change and that's what we build.",
    builtForPakistanLine: 'Roasting in Rawalpindi or Lahore makes no difference to hosting or support.',
    startWithLine: 'Your roasts, your subscription terms and your own photos go into this design, live in 7 business days.',
    guideLeadIn: 'The full guide has the pricing, inclusions and timeline, if you want that before deciding.',
    primary: '#1A1512',
    accent: '#C8A04A',
    industryHref: '/website-for-restaurants',
    industryLabel: 'restaurants and cafés',
    cities: COMMON_CITIES,
  },
  {
    slug: 'classic-matjar',
    themeKey: 'matjarx-classic-18',
    name: 'MatjarX Classic',
    tagline: 'A clean, conversion-focused site for any service business.',
    metaTitle: 'Service Business Website Template: Classic Matjar | MatjarX',
    metaDesc:
      'A clean website design for clinics, law firms, builders and other service businesses in Pakistan, built for enquiries, not a shopping cart.',
    // Owner first described Classic as a product site; the live preview
    // actually shows a service/quote design ("Get a quote" everywhere,
    // "Four steps, no mystery", FAQ on retainers and scope). Owner chose to
    // keep the service framing (15 Dec 2026) -- only the title/H1/meta were
    // mislabelled, which this H1 and the metaTitle/metaDesc above fix.
    h1: 'Classic Matjar: a ready-made service business website template',
    highlights: [
      { title: 'Built to produce enquiries', body: 'No cart anywhere. Every page ends in a quote request instead of a checkout.' },
      { title: 'Your process, written down', body: 'Four steps with what happens at each — the thing that turns a browser into a caller.' },
      { title: 'Neutral enough for any trade', body: 'A clinic, a law firm and a builder can all wear it without it looking borrowed.' },
    ],
    whoThisFits:
      'This design fits a service business of almost any kind — a clinic, a law firm, a builder, a consultancy — rather than a product retailer. Every page is built to end in a quote request instead of a checkout, since a service business doesn\'t sell off a shelf. A four-step process section lays out what happens at each stage, which helps a visitor who doesn\'t know what to expect feel ready to pick up the phone. The design stays neutral enough that very different trades can use it without it looking borrowed: a clinic, a law firm and a builder can all run on the same layout and still look like their own business. When we build your site, we write your own process into those four steps, add your services and set the quote form to ask the questions your trade needs. For a real example, see Margalla Builders, an Islamabad contractor with a project gallery and quote form, on our [website examples](/website-examples) page.',
    pages: ['Home', 'Services', 'About', 'Get a quote', 'Contact', 'Thank you', 'Blog'],
    whatWeBuildLine: "A clinic's version and a law firm's version of this design would read differently. Tell us which trade you're in and we set the wording before launch.",
    builtForPakistanLine: 'Whichever Pakistani city your business runs from, hosting and support stay identical.',
    startWithLine: "Whatever trade you're in, your services and your own words shape this design into your site, 7 business days from start to live.",
    // The old "See our page on ecommerce website" guide link pointed at an
    // ecommerce page, which never matched the service framing -- replaced
    // rather than given a new lead-in sentence (owner, 15 Dec 2026).
    guideHref: '/done-for-you-website',
    guideLinkText: 'See our done-for-you website service',
    guideNoLeadIn: true,
    primary: '#003366',
    accent: '#707538',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },

  // ── Added 2027-01-01, Jan 1 work order, Part B ─────────────────────────
  //
  // Ten themes that only ever linked to /templates?<slug>-website-template
  // get their own page. Copy is final (content_finals/41-templates-batch6-
  // FINAL-dec31.md); `themeKey`, `primary` and `accent` are guesses pending
  // owner confirmation against `themes_public` -- see the file-header note.
  {
    slug: 'finance-matjar',
    themeKey: 'finance-matjar', // confirmed live at app.matjarx.com/themes/finance-matjar, 1 Jan 2027
    name: 'Finance Matjar',
    tagline: 'A ledger-hero design for accountants, bookkeepers and financial advisors.',
    metaTitle: 'Finance Matjar: A Website Template for Accountants',
    metaDesc:
      'A premium accounting and bookkeeping website design with a 3D ledger hero and glass-card sections, built for finance professionals in Pakistan.',
    h1: 'Finance Matjar: Built for Accounting and Bookkeeping Firms',
    highlights: [
      { title: 'A ledger hero that says "finance" immediately', body: 'The homepage opens with a 3D ledger-style hero, signalling what the business does instead of a generic business-services banner.' },
      { title: 'Glass-card sections for services and credentials', body: 'Service breakdowns and firm credentials sit in clean, layered glass-card panels, a look built for a profession where trust and clarity matter more than flash.' },
      { title: 'A light/dark colour-mode toggle', body: 'Visitors can switch between a light and dark version of the site, which reads as a modern, technical practice.' },
    ],
    whoThisFits:
      'This template fits accounting firms, bookkeepers, tax consultants and financial advisory practices in cities like Karachi, Lahore and Islamabad — businesses whose clients judge them on credibility and precision before anything else. A small accounting practice in Lahore handling SME bookkeeping, or a Karachi tax consultancy serving local businesses, needs a site that looks as careful and organised as the work itself; a cluttered or dated website undercuts that impression before a client picks up the phone. When we build your site from this design, we replace the ledger hero\'s placeholder numbers with your own branding, rework the services sections around what you actually offer (bookkeeping, tax filing, audit support, payroll), and add your own team and credentials where the template shows examples.',
    pages: [],
    whatWeBuildLine: "We take Finance Matjar's layout and rebuild it around your firm's actual services, credentials and contact details — nothing stays as a placeholder.",
    builtForPakistanLine: 'Accounting and financial-advisory firms from Karachi to Peshawar are a strong fit for this design, each one customised to their own branding.',
    startWithLine: "Send us your services and credentials, and it's live in 7 business days.",
    guideLeadIn: 'Curious what this costs and how long it takes? The full guide covers pricing, what\'s included and the build timeline.',
    guideHref: '/done-for-you-website',
    guideLinkText: 'See our done-for-you website service',
    primary: '#0B1E33',
    accent: '#C9A24A',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },
  {
    slug: 'perfume-matjar',
    themeKey: 'perfume-matjar', // confirmed live at app.matjarx.com/themes/perfume-matjar, 1 Jan 2027
    name: 'Perfume Matjar',
    tagline: 'A luxury storefront in black, champagne gold and ivory, for fragrance brands.',
    metaTitle: 'Perfume Matjar: A Luxury Fragrance Website Template',
    metaDesc:
      'A luxury perfume storefront design in black, champagne gold and ivory, with 3D product hovers, built for fragrance brands in Pakistan.',
    h1: 'Perfume Matjar: Built for Luxury Fragrance Brands',
    highlights: [
      { title: 'A black, champagne-gold and ivory palette, built for fragrance', body: 'Not a generic ecommerce colour scheme — a luxury palette chosen for how perfume brands are actually marketed.' },
      { title: '3D product hovers', body: "Product cards respond to hovering with a 3D effect, letting a bottle's design and glass catch the light the way it would in a display case." },
      { title: 'Editorial serif typography', body: 'Headings and product copy use serif type associated with high-end fragrance and beauty editorial, not a standard storefront font.' },
    ],
    whoThisFits:
      'This template fits perfume and fragrance brands — from independent attar and oud houses to modern niche-fragrance labels — in cities like Karachi, Lahore and Islamabad. A Lahore-based oud and attar brand, or a new niche fragrance label launching online, needs its website to carry the same sense of craft and luxury as the product itself; a plain product-grid storefront undersells a fragrance brand in a way it wouldn\'t for a more functional product. When we build your site from this design, we load in your own bottles, notes and collection names in place of the examples, adjust the palette to your branding if it differs from the default black-gold-ivory scheme, and set up your real checkout, COD and delivery details underneath the fragrance-first presentation.',
    pages: [],
    whatWeBuildLine: "Your own fragrances, bottle photography and brand story go into Perfume Matjar's layout, with real checkout and delivery set up underneath the luxury presentation.",
    builtForPakistanLine: 'From independent oud houses to new niche-fragrance labels, this design gives a Pakistani fragrance brand the same visual weight as an international one.',
    startWithLine: "Live in 7 business days — just send your fragrance collection and we'll build the rest.",
    guideLeadIn: "Want the cost and timeline? The full guide covers what's included and how long it takes to get live.",
    guideHref: '/done-for-you-website',
    guideLinkText: 'See our done-for-you website service',
    primary: '#15110C',
    accent: '#C9A66B',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },
  {
    slug: 'boutique-matjar',
    themeKey: 'boutique-matjar', // confirmed live at app.matjarx.com/themes/boutique-matjar, 1 Jan 2027
    name: 'Boutique Matjar',
    tagline: 'A lookbook-led storefront for women\'s fashion labels.',
    metaTitle: 'Boutique Matjar: A Fashion Boutique Website Template',
    metaDesc:
      'A contemporary women\'s fashion boutique design with campaign photography and editorial lookbooks, built for clothing labels in Pakistan.',
    h1: 'Boutique Matjar: Built for Women\'s Fashion Labels',
    highlights: [
      { title: 'Full-length campaign photography', body: 'The design is built around large, full-length imagery — the way a fashion brand shoots a lookbook, not cropped product thumbnails.' },
      { title: 'Editorial lookbook layout', body: 'Collections present as a lookbook you browse through, not a plain grid, matching how boutiques present a new drop.' },
      { title: 'A storefront built for clothing specifically', body: 'Sections are built around tailoring, dresses and co-ord sets — real boutique categories, not a generic "products" structure.' },
    ],
    whoThisFits:
      'This template fits women\'s fashion boutiques and clothing labels — from made-to-order tailoring houses to ready-to-wear co-ord and dress labels — in cities like Lahore, Karachi and Islamabad, where boutiques compete on how a collection is presented online, not just the clothing itself. A Lahore tailoring boutique launching a wedding-season collection, or a Karachi label selling ready-made co-ord sets, needs a site that lets a customer browse a collection the way they\'d flip through a lookbook. When we build your site from this design, we replace the example campaign photography and lookbooks with your own collection shoots, set up your real size charts and returns policy, and configure COD and local payment checkout underneath the editorial presentation.',
    pages: [],
    whatWeBuildLine: 'Your own campaign photography, collections and sizing go into Boutique Matjar, with real COD checkout set up behind the editorial lookbook layout.',
    builtForPakistanLine: 'Tailoring houses, ready-to-wear labels and boutique brands from Lahore to Karachi are the trades this design was made for, each customised to its own collections and branding.',
    startWithLine: "Send your collection photos and sizing, and it's live in 7 business days.",
    guideLeadIn: 'Want to know what it costs and how long it takes? The full guide covers pricing, inclusions and the build timeline.',
    // The keyword map (Template_Keyword_Map_Jan1.csv) flags "boutique website
    // design" as owned by /website-for-boutiques -- keep that phrase off
    // this page, but the cross-link itself is fine under the default
    // "Read about websites for {industryLabel}" anchor, which doesn't use it.
    primary: '#3B2A2E',
    accent: '#C98DA0',
    industryHref: '/website-for-boutiques',
    industryLabel: 'boutiques and clothing labels',
    cities: COMMON_CITIES,
  },
  {
    slug: 'bedding-matjar',
    themeKey: 'bedding-matjar', // confirmed live at app.matjarx.com/themes/bedding-matjar, 1 Jan 2027
    name: 'Bedding Matjar',
    tagline: 'A cinematic storefront for premium linens and home textiles.',
    metaTitle: 'Bedding Matjar: A Home Textile Website Template',
    metaDesc:
      'A luxury bedding and home-textile storefront with cinematic motion and 3D product cards, built for linen and towel brands in Pakistan.',
    h1: 'Bedding Matjar: Built for Premium Linens and Home Textiles',
    highlights: [
      { title: 'Cinematic motion on load', body: 'The site opens with a logo preloader and cinematic movement, setting a premium tone before a visitor sees a single product.' },
      { title: '3D product cards', body: 'Bedding and linen products display as 3D cards rather than flat photos, so texture and thread detail read more clearly.' },
      { title: 'Built around home-lifestyle categories', body: 'Sections are structured for linens, towels and home textiles specifically — not a shop adapted from an apparel template.' },
    ],
    whoThisFits:
      'This template fits bedding, linen and home-textile brands — from premium cotton and percale sheet makers to towel and bath-linen businesses — in cities like Faisalabad, Lahore and Karachi, where quality and thread detail are the selling point, not just low prices. A Faisalabad linen maker selling direct to consumers, or a Lahore towel brand positioning itself above mass-market alternatives, needs a site that shows texture and quality up close, the way a showroom would. When we build your site from this design, we replace the example linens and towels with your own product photography, set up your real product categories (sheets, duvets, towels, bath linen) and configure checkout and delivery underneath the cinematic home-lifestyle presentation.',
    pages: [],
    whatWeBuildLine: 'Your own linens, towels and home-textile products go into Bedding Matjar, with checkout and delivery set up behind the cinematic 3D product presentation.',
    builtForPakistanLine: "Linen and towel brands suit this design, from Faisalabad's textile industry to retailers in Lahore and Karachi, each customised to its own product range.",
    startWithLine: '7 business days from your product photography to a live site.',
    guideLeadIn: 'Curious about cost and timeline? The full guide breaks down pricing and what\'s included.',
    guideHref: '/done-for-you-website',
    guideLinkText: 'See our done-for-you website service',
    primary: '#22302C',
    accent: '#C9B79C',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },
  {
    slug: 'industrial-matjar',
    themeKey: 'steelline-industrial', // confirmed via DB, 1 Jan 2027
    name: 'Industrial Matjar',
    tagline: 'A quote-first storefront for industrial suppliers and wholesalers.',
    metaTitle: 'Industrial Matjar: A B2B Supplier Website Template',
    metaDesc:
      'A quote-first website design for industrial suppliers and wholesalers, with no listed prices and a built-in WhatsApp quote request.',
    h1: 'Industrial Matjar: Built for Industrial Suppliers and Wholesalers',
    highlights: [
      { title: 'No prices shown, by design', body: 'The catalogue displays specs and details without a fixed price — matching how industrial supply sells, where price depends on quantity and relationship.' },
      { title: 'A Request a Quote button on every product', body: "Instead of a cart and checkout, buyers ask for a quote from the product they're viewing." },
      { title: 'A WhatsApp call-to-action, built in', body: "A direct WhatsApp button sits alongside the quote request, for buyers who'd rather just message you." },
    ],
    whoThisFits:
      'This template fits industrial suppliers, wholesalers and distributors — hardware, machinery parts, raw materials and similar B2B products — in industrial hubs like Karachi, Lahore and Faisalabad, where buyers expect to negotiate a price rather than see one listed, and where a WhatsApp message is often how a deal starts. A Karachi industrial hardware supplier, or a Faisalabad wholesaler of machinery parts, needs a site that supports that buying pattern instead of forcing a retail-style checkout onto a B2B relationship. When we build your site from this design, we replace the example catalogue with your own product range and specifications, and connect the WhatsApp button to your real business number. Quote requests arrive as an enquiry in your Client Console and on WhatsApp; a full online quote-and-order system (where a buyer submits a quote and tracks it through to an order inside the site) is available on Platinum or as a custom build.',
    pages: [],
    whatWeBuildLine: 'Your own product catalogue and specs go into Industrial Matjar, with quote requests arriving in your Client Console and on your WhatsApp number — a full online quote-and-order system is Platinum or custom.',
    builtForPakistanLine: 'This design suits industrial suppliers and wholesalers in Karachi, Lahore and Faisalabad, turning browsing into a direct enquiry or WhatsApp message.',
    startWithLine: "Give us your catalogue and specs, and it's live within 7 business days.",
    guideLeadIn: 'Want the cost and timeline? The full guide covers pricing and what\'s included, start to finish.',
    guideHref: '/done-for-you-website',
    guideLinkText: 'See our done-for-you website service',
    primary: '#0b1f3a',
    accent: '#1b3358',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },
  {
    slug: 'manufacturing-matjar',
    themeKey: 'manufacturing-matjar', // confirmed live at app.matjarx.com/themes/manufacturing-matjar, 1 Jan 2027
    name: 'Manufacturing Matjar',
    tagline: 'A factory-floor storefront for apparel factories and private-label makers.',
    metaTitle: 'Manufacturing Matjar: An Apparel Factory Website Template',
    metaDesc:
      'A factory-floor website design for garment manufacturers — capability cards, a 6-step process and quality checks, for Pakistani apparel makers.',
    h1: 'Manufacturing Matjar: Built for Apparel Factories and Private-Label Makers',
    highlights: [
      { title: 'Capability cards that show what you make', body: 'Custom garment manufacturing, textile production, private-label manufacturing, and embroidery and custom apparel each get their own card — not one vague "services" paragraph.' },
      { title: 'A six-step "Concept to Delivery" process', body: 'The homepage walks a buyer through concept, design, materials, production, quality control and delivery as a numbered process.' },
      { title: 'A factory-floor gallery and a quality-check section', body: 'A production-floor gallery sits alongside its own quality section — inline inspection, lab-tested fabrics and a final audit — built to show capability before a buyer ever visits.' },
    ],
    whoThisFits:
      'This template fits garment and apparel factories — cut-and-sew manufacturers, private-label makers, uniform and streetwear producers — in Faisalabad, Sialkot, Lahore and Karachi. A Sialkot factory making private-label activewear for an overseas brand, or a Faisalabad manufacturer handling streetwear and uniform orders, needs a site that proves production capability to a buyer who may never visit in person. This design does that with a numbered process, a quality-check section and factory-floor photography, rather than a standard product catalogue. When we build your site from this design, we replace the placeholder stats, testimonials and guide articles in the preview with your own numbers, client quotes you can confirm and your own content, and set up an enquiry route — through the Client Console and WhatsApp — for buyers asking about minimum quantities, samples and private-label terms.',
    pages: [],
    whatWeBuildLine: "Your own production capability, process steps and quality-control details go into Manufacturing Matjar, with the preview's placeholder stats and testimonials replaced by your own, where you can confirm them.",
    builtForPakistanLine: 'Any garment or apparel factory in Faisalabad, Sialkot, Lahore or Karachi that has to prove capability before a factory visit is the buyer this design was made for.',
    startWithLine: 'From your facility details to a live site: 7 business days.',
    guideLeadIn: 'Want the cost and build timeline? The full guide covers pricing and what\'s included.',
    guideHref: '/done-for-you-website',
    guideLinkText: 'See our done-for-you website service',
    primary: '#1C2321',
    accent: '#C0A062',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },
  {
    slug: 'import-export-goods-matjar',
    themeKey: 'goods-matjar', // confirmed via DB, 1 Jan 2027
    name: 'Import Export Goods Matjar',
    tagline: 'A corporate storefront for trading houses and cross-border logistics.',
    metaTitle: 'Import Export Goods Matjar: A Trading Website Template',
    metaDesc:
      'A corporate website design for import-export, trading and logistics businesses, built for international buyers and suppliers in Pakistan.',
    h1: 'Import Export Goods Matjar: Built for Cross-Border Trade',
    highlights: [
      { title: 'A corporate design, built for an international audience', body: 'The layout and typography read as credible to a buyer evaluating you from abroad, not just a local customer.' },
      { title: 'Dedicated business-service sections', body: 'Space is built in for the services a trading business actually offers — sourcing, logistics, documentation — rather than a generic "about us" page.' },
      { title: 'Product showcases built for sourcing, not retail', body: 'Products present the way a sourcing agent or wholesale buyer wants to evaluate them, not as a retail storefront.' },
    ],
    whoThisFits:
      'This template fits import-export companies, international trading businesses, sourcing agencies, wholesale suppliers and logistics providers — the businesses connecting Pakistani production (textiles, goods, raw materials) to buyers overseas, many of them in Karachi. A Karachi trading house sourcing goods for overseas buyers, or a logistics provider coordinating shipments for exporters, needs a site that reads as credible to someone who may never meet them in person and is comparing several suppliers from another country. When we build your site from this design, we replace the example content with your own trade categories, sourcing capabilities and service details, so the corporate presentation reflects what you trade or coordinate.',
    pages: [],
    whatWeBuildLine: 'Your own trade categories, sourcing services and logistics details go into Import Export Goods Matjar, built to read as credible to an overseas buyer.',
    builtForPakistanLine: "Trading houses and logistics providers, especially around Karachi's port, get a design that presents them credibly to international buyers.",
    startWithLine: 'Send your trade categories and services, and it launches in 7 business days.',
    guideLeadIn: 'Want pricing and timeline details? The full guide covers cost, what\'s included and how long it takes.',
    guideHref: '/done-for-you-website',
    guideLinkText: 'See our done-for-you website service',
    primary: '#0b4a4f',
    accent: '#072f33',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },
  {
    slug: 'b2b-clothing-matjar',
    themeKey: 'premium-matjar', // confirmed via DB, 1 Jan 2027
    name: 'B2B Clothing Matjar',
    tagline: 'A quote-chatbot storefront for apparel manufacturers and wholesalers.',
    metaTitle: 'B2B Clothing Matjar: An Apparel Manufacturer Template',
    metaDesc:
      'A B2B website design for clothing manufacturers and wholesalers, with a quote chatbot built for fabric, quantity and artwork requests.',
    h1: 'B2B Clothing Matjar: Built for Apparel Manufacturers and Wholesalers',
    highlights: [
      { title: 'A Request a Quote chatbot built for garments', body: "The chatbot asks what a clothing manufacturer needs to quote a job — product, quantity, artwork uploads, fabric and delivery details — not a generic contact form." },
      { title: '15 animated homepage sections', body: 'The homepage has far more depth than a typical storefront, giving a manufacturer room to show range, capability and process.' },
      { title: 'A navy, ivory and copper palette built for the trade', body: 'The colours and type read as a serious manufacturing operation, not a retail clothing brand.' },
    ],
    whoThisFits:
      'This template fits apparel manufacturers, wholesalers, private-label brands and custom-clothing businesses — the garment side of Pakistan\'s textile industry, around Faisalabad, Sialkot and parts of Karachi and Lahore — who take orders by quote rather than selling off the shelf. A Faisalabad garment maker handling private-label orders for overseas brands, or a Lahore wholesaler supplying retail chains, needs a way for a buyer to send a detailed quote request (fabric, quantity, artwork, delivery) without a phone call being the only option. When we build your site from this design, we connect the Request a Quote chatbot to your sales process and set up your own product range and capabilities within the existing structure. The chatbot sends quote requests to your Client Console and WhatsApp; a full online quote-and-order system, where a buyer submits and tracks an order through the site itself, is available on Platinum or as a custom build.',
    pages: [],
    whatWeBuildLine: "Your own garment range and capabilities go into B2B Clothing Matjar's chatbot, which asks about fabric, quantity and artwork and sends requests to your Client Console and WhatsApp — a full online quote-and-order system is Platinum or custom.",
    builtForPakistanLine: 'This design suits garment manufacturers and wholesalers around Faisalabad, Sialkot, Lahore and Karachi, taking detailed quote requests without needing a phone call first.',
    startWithLine: "7 business days is all it takes once we have your garment range and quote-chatbot details.",
    guideLeadIn: "Curious what it costs and how fast it's live? The full guide covers pricing and timeline.",
    guideHref: '/done-for-you-website',
    guideLinkText: 'See our done-for-you website service',
    primary: '#0e1a2b',
    accent: '#1a2b44',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },
  {
    slug: 'accessories-matjar',
    themeKey: 'accessories-matjar', // confirmed live at app.matjarx.com/themes/accessories-matjar, 1 Jan 2027
    name: 'Accessories Matjar',
    tagline: 'A category-led storefront for bag, backpack and travel-gear brands.',
    metaTitle: 'Accessories Matjar: A Bag and Travel Gear Template',
    metaDesc:
      'A bag, backpack and travel-accessories storefront with category search, best sellers and trending collections, for Pakistani retailers.',
    h1: 'Accessories Matjar: Built for Bag and Travel Gear Brands',
    highlights: [
      { title: 'A search bar with quick-pick category chips', body: 'Visitors can search or jump straight to backpacks, bottles or duffels from the homepage, instead of digging through a menu.' },
      { title: 'Shop-by-category built around bags', body: 'Handbags, backpacks, water bottles, travel gear and totes each get their own section, not one generic "products" grid.' },
      { title: 'A featured-product spotlight and a "Trending now" section', body: 'One hero product gets its own spotlight, alongside a trending rail for newer or best-selling pieces.' },
    ],
    whoThisFits:
      'This template fits bag, backpack, luggage and travel-gear sellers in cities like Karachi, Lahore and Islamabad. A Lahore backpack and travel-gear brand selling mainly through Instagram, or a Karachi handbag label wanting a proper catalogue beyond a social feed, needs a storefront built around browsing by category and spotting what\'s trending — which is how this design is structured. When we build your site from this design, we load in your own bags, backpacks and travel products in place of the examples, and set up COD and local payment checkout underneath the category-led catalogue.',
    pages: [],
    whatWeBuildLine: 'Your own bags, backpacks and travel-gear range go into Accessories Matjar, with COD and local payment checkout set up behind the category-led catalogue.',
    builtForPakistanLine: 'For bag, backpack and travel-gear brands in Karachi, Lahore and Islamabad — anyone selling carry gear rather than jewellery or general accessories.',
    startWithLine: "Hand over your product catalogue, and it's live in 7 business days.",
    guideLeadIn: 'Want to know the cost and timeline? The full guide covers pricing and what\'s included.',
    guideHref: '/done-for-you-website',
    guideLinkText: 'See our done-for-you website service',
    primary: '#2B2420',
    accent: '#C98B4A',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },
  {
    slug: 'beauty-matjar',
    themeKey: 'makeup-matjar', // confirmed live at app.matjarx.com/themes/makeup-matjar, 1 Jan 2027 (NOT "beauty-matjar" — that 404s)
    name: 'Beauty Matjar',
    tagline: 'A shade-led storefront for makeup brands.',
    metaTitle: 'Beauty Matjar: A Makeup Website Template',
    metaDesc:
      'A makeup-led storefront with shade swatches, a routine guide and curated kits, built for Pakistani beauty brands.',
    h1: 'Beauty Matjar: Built for Makeup Brands and Shade-Led Shopping',
    highlights: [
      { title: 'Shop by Lips, Eyes, Face or Palettes', body: 'The homepage is organised the way a makeup customer shops, by product category, not a single mixed grid.' },
      { title: 'A shade picker on the product spotlight', body: 'The featured-product section lets a visitor pick a shade on the page, with swatches shown alongside bestsellers.' },
      { title: 'A "Flawless in four steps" routine and curated kits', body: 'A prep–perfect–define–finish routine guide sits alongside ready-made "Complete looks" kits, matching how beauty brands bundle and teach products.' },
    ],
    whoThisFits:
      'This template fits makeup and cosmetics brands in cities like Karachi, Lahore and Islamabad. A Lahore makeup brand launching new shade collections each season, or a Karachi label building "complete look" kits around its bestsellers, needs a site built around shade-matching and routines — not a generic beauty layout. When we build your site from this design, we load in your own shades, products and kits in place of the examples, replace the sample customer-photo gallery and trust-bar claims (delivery, COD, shade exchange, beauty advisor) with your own actual policies, and set up checkout and delivery underneath the shade-led catalogue.',
    pages: [],
    whatWeBuildLine: "Your own makeup range, shades and curated kits go into Beauty Matjar, with your actual delivery, COD and exchange policies replacing the preview's sample trust-bar claims.",
    builtForPakistanLine: 'Makeup brands in Karachi, Lahore and Islamabad that sell by shade and routine are who this design serves best.',
    startWithLine: 'Beauty Matjar goes live in 7 business days, built around your own makeup and shade range.',
    guideLeadIn: 'Want the cost and build timeline? The full guide covers pricing and what\'s included.',
    guideHref: '/done-for-you-website',
    guideLinkText: 'See our done-for-you website service',
    primary: '#3A1E2B',
    accent: '#E6A6C7',
    industryHref: null,
    industryLabel: null,
    cities: COMMON_CITIES,
  },
]
export function themeLandingFor(slug: string): ThemeLanding | null {
  return THEME_LANDINGS.find((t) => t.slug === slug) ?? null
}
