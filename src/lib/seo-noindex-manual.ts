// Hand-maintained noindex additions, kept separate from
// seo-noindex-list.ts because that file is regenerated from the SEO spec
// sheet (scripts/seo/gen-noindex.py) and would silently drop anything
// added here by hand on the next run. Add the same path to the sheet
// when you get a chance, so this entry can eventually move there; until
// then it lives here, merged into the same NOINDEX_PATHS set in
// seo-indexing.ts.
//
// Each entry names why it's noindexed and when, per Dev Handoff v2 1.3.

export const MANUAL_NOINDEX_PATHS: readonly string[] = [
  // Negative claims about named Pakistani firms (Dev Handoff v2, 1.3, 7 Dec 2026).
  '/alternatives/matjarx-vs-navicosoft',
  '/alternatives/matjarx-vs-global-dezigns',
  '/alternatives/matjarx-vs-dominant-marketers',

  // Tier-2 cities: near-identical text, doorway risk. Re-index one by one
  // once each has its own unique local section (Dev Handoff v2, 1.3, 7 Dec 2026).
  // Sargodha, Bahawalpur, Sukkur, Mardan and Sahiwal moved out of this list
  // on 15 Dec: each now has its own "business districts" section and FAQs
  // (Part 4, tier-2 city pilot), so they're indexable again.
  '/website-design-abbottabad',
  '/website-design-burewala',
  '/website-design-chiniot',
  '/website-design-dera-ghazi-khan',
  '/website-design-gujrat',
  '/website-design-jacobabad',
  '/website-design-jhang',
  '/website-design-kamoke',
  '/website-design-larkana',
  '/website-design-nawabshah',
  '/website-design-okara',
  '/website-design-rahim-yar-khan',
  '/website-design-sadiqabad',
  '/website-design-sheikhupura',
  '/website-design-wah-cantonment',
]
