// The outer wrapper every page-level *Content.tsx component opens with.
// 26 files had this as the same 180-odd characters, typed out by hand each
// time -- a page root that needs its own position: relative (for an
// AmbientOrbs/decorative child, or a sticky header to anchor against)
// gets this, verbatim, nowhere to drift.
export const PAGE_ROOT: React.CSSProperties = {
  position: 'relative',
  fontFamily: 'var(--font-open-sans), "Open Sans", Arial, sans-serif',
  background: 'var(--cream)',
  color: 'var(--ink-2)',
  overflowX: 'clip',
}

// Named container widths. Pages had 8+ near-identical maxWidth values
// (820/860/900/1160/1260/1300/1360/1400) picked ad hoc per section; most of
// that spread is legitimate (a prose/FAQ column needs to stay narrower than
// a pricing grid or comparison table), so this isn't collapsed to one number.
// It's a fixed vocabulary to pick from instead of inventing a new one.
export const CONTAINER_WIDE = 1400 // full-width sections: hero, pricing grid, feature grid
export const CONTAINER_MED = 1260 // comparison tables, multi-column feature rows
export const CONTAINER_NARROW = 900 // intro/lead paragraphs, narrow multi-item rows
export const CONTAINER_PROSE = 820 // single-column prose/FAQ copy

// Section vertical padding. Originally invented from a 4/8px scale (48/80)
// without checking what the codebase actually does; an audit of every
// *Content.tsx/*Sections.tsx file found the real, already-dominant values
// are 76px (40+ top-level page sections) and 66px (60+ instances inside the
// reusable *DetailSections.tsx block components) -- so this documents that
// convention instead of imposing a new one. Nothing was forced onto either
// value; a handful of true few-px drift was snapped to whichever of these
// a file's own repeated sections already used.
export const SECTION_Y = {
  default: '76px 24px 0', // top-level page sections (PlanContent, FeaturesContent, IndustryContent, ...)
  component: '66px 24px 0', // reusable block components (*DetailSections.tsx)
} as const
