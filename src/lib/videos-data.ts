import { BUSINESS_PHONE_DISPLAY } from '@/lib/contact-details'
// Data for the Videos page — rebuilt (Dec 2026) around 14 real, confirmed
// YouTube uploads (channel @MatjarXPakistan), matched to cards by topic.
// Every card here has a real video; there is no more "coming soon"
// placeholder state because nothing on this list is unmatched. The three
// videos still to come (Real Estate audit, "How to Create a Website in
// 2026", "Launch to Platinum") are added the same way once their links
// are sent — this file doesn't reserve empty slots for them.

export const HERO = {
  eyebrow: 'Videos',
  headline: 'Learn Why Small Businesses Choose MatjarX',
  subhead: 'Short videos on getting your business online: what a good website needs, what it costs, and real client websites.',
}

export const INTRO = 'Video is the best way to understand MatjarX. Watch our library of educational and inspirational videos to see how we help small businesses solve "the website problem" and grow their online presence.'

/** Shown once, under "About MatjarX" — not repeated inside any one card. */
export const PROOF_LINE = 'Our team has 7+ years of experience and has built 70,000+ websites, first under our US brand and now in Pakistan.'

export type Video = {
  number: number
  title: string
  length: string
  body: string
  items?: string[]
  extra?: string
  url: string
  /** ISO 8601 upload date, e.g. "2026-11-17" — from YouTube Studio. */
  uploadDate: string
  /** ISO 8601 duration, e.g. "PT43S" — from YouTube Studio. */
  duration: string
}

export type VideoSection = { title: string; videos: Video[] }

export const VIDEO_SECTIONS: VideoSection[] = [
  {
    title: 'Getting online',
    videos: [
      { number: 1, title: 'Why Small Businesses Struggle to Get Online (and the Easy Fix)', length: '0:43',
        body: 'Why getting a website feels hard: too many DIY builder options, high agency quotes, and freelancers who disappear halfway. And a simpler route that gets your business live in 7 business days, with a team behind it.',
        url: 'https://www.youtube.com/watch?v=seovXEdOWuA', uploadDate: '2026-11-17', duration: 'PT43S' },
      { number: 8, title: 'Stop Building Your Own Website: Get Your Time Back for Customers', length: '0:39',
        body: 'Building your own website can take weeks of evenings. See how our team takes the design, build and launch off your plate, so your time goes back to your customers.',
        url: 'https://www.youtube.com/watch?v=hkkbGJL4pgU', uploadDate: '2026-11-14', duration: 'PT39S' },
      { number: 6, title: 'DIY Website Myths Debunked: Is Building Your Own Site Worth It?', length: '0:52',
        body: 'Five common myths about building your own website, tested against what really happens, from "it\'s easy" to "SEO is automatic".',
        url: 'https://www.youtube.com/watch?v=CCX0aZNalK8', uploadDate: '2026-11-15', duration: 'PT52S' },
      { number: 5, title: "4 Website Builder Problems Business Owners Don't Expect (and Fixes)", length: '0:49',
        body: "Four website builder problems that catch business owners out: hidden fees, weak SEO defaults, limited support and template limits. What to check before you commit.",
        url: 'https://www.youtube.com/watch?v=TN7uw0kKkPk', uploadDate: '2026-11-15', duration: 'PT49S' },
      { number: 19, title: 'How to Create a Website in 2026 (Strategy That will bring Organic Sales)', length: '3:20',
        body: 'A step-by-step strategy for creating a website in 2026 that brings organic sales, not just visits — planning, structure and the SEO groundwork, covered before you build.',
        url: 'https://www.youtube.com/watch?v=5cqWvnwR5h8', uploadDate: '2026-03-20', duration: 'PT3M20S' },
    ],
  },
  {
    title: 'What a good website needs',
    videos: [
      { number: 2, title: 'Why Your Website Needs Great Content: Copy That Converts Visitors', length: '0:44',
        body: "A beautiful website with weak words still doesn't sell. See a weak headline next to a stronger one, and the basics of copy that turns visitors into customers.",
        url: 'https://www.youtube.com/watch?v=D0KSrPqOXk0', uploadDate: '2026-11-17', duration: 'PT44S' },
      { number: 3, title: "Website Do's and Don'ts: Rules for a Better Business Website", length: '0:39',
        body: "Quick do's and don'ts for a business website: a clear message, real photos, mobile-first and fast pages, and no autoplay, clutter or broken links.",
        url: 'https://www.youtube.com/watch?v=jMwyOaCsqck', uploadDate: '2026-11-16', duration: 'PT39S' },
      { number: 4, title: '7 Features Every Good Business Website Needs to Succeed Online', length: '0:47',
        body: 'Seven features every business website needs, from professional design and mobile-friendly pages to fast loading, clear navigation, strong calls to action and trust signals.',
        url: 'https://www.youtube.com/watch?v=ApKi9JvFqoY', uploadDate: '2026-11-16', duration: 'PT47S' },
      { number: 16, title: 'Beautiful Website, Hidden SEO Problems | Real Estate Developer Website Audit', length: '6:16',
        body: 'A real website audit for a real estate developer: a good-looking site with SEO problems holding it back from ranking. The kind of issues our Complete Website Audit finds and fixes.',
        url: 'https://www.youtube.com/watch?v=K5vC95XCXKY', uploadDate: '2026-11-28', duration: 'PT6M16S' },
    ],
  },
  {
    title: 'Costs and plans',
    videos: [
      { number: 9, title: 'Website Cost Comparison: DIY vs Agency vs MatjarX in Pakistan', length: '0:41',
        body: "What a website really costs in Pakistan, line by line: DIY builders, agencies, and MatjarX's one-time setup fee plus a monthly plan, with your site live in 7 business days.",
        url: 'https://www.youtube.com/watch?v=cL9ty3ekYTI', uploadDate: '2026-11-13', duration: 'PT41S' },
      { number: 12, title: 'Website Cost in Pakistan: Rs. 100,000 Budget with Boost', length: '0:52',
        body: 'How far does a Rs. 100,000 website budget go? On Boost, Rs. 22,500 setup plus Rs. 15,600 a month comes to Rs. 84,900 for four months.',
        url: 'https://www.youtube.com/watch?v=t8wMt6ejzyg', uploadDate: '2026-11-03', duration: 'PT52S' },
      { number: 14, title: 'Boost Website Plan Pakistan: Price, Features and 7-Day Delivery', length: '0:58',
        body: 'The Boost plan: a professionally designed, mobile-friendly, SEO-ready website for your industry, live in 7 business days. Rs. 22,500 one-time setup, then Rs. 15,600 a month, with no long-term contract.',
        url: 'https://www.youtube.com/watch?v=jqI67fKiaH4', uploadDate: '2026-11-02', duration: 'PT58S' },
      // Review on 1 Jan 2027: confirm Rs. 140,000 / Rs. 55,000 figures are
      // still current before this card's description goes stale.
      { number: 13, title: 'Custom Website Offer Pakistan: Platinum Rs. 140,000 One-Time', length: '1:02',
        body: 'The Platinum plan for a custom website with custom features: Rs. 140,000 one-time setup, then Rs. 55,000 a month for ongoing SEO, social media and more.',
        url: 'https://www.youtube.com/watch?v=J1qPMlqRKhY', uploadDate: '2026-11-03', duration: 'PT1M2S' },
    ],
  },
  {
    title: 'About MatjarX',
    videos: [
      { number: 10, title: 'Why Choose MatjarX? Websites Built for Pakistani Businesses', length: '0:45',
        body: 'DIY builders, agencies and freelancers compared with MatjarX: one clear monthly price, a site designed for your industry, live in 7 business days, and a team you can reach on WhatsApp, phone or email.',
        url: 'https://www.youtube.com/watch?v=yX39Mx3SwvA', uploadDate: '2026-11-13', duration: 'PT45S' },
      { number: 7, title: 'Our Websites Are Great: Real Client Websites Built by MatjarX', length: '0:20',
        body: 'Real websites we built for real businesses, shown on desktop and phone, across different industries.',
        url: 'https://www.youtube.com/watch?v=EP-PDnKx35Q', uploadDate: '2026-11-14', duration: 'PT20S' },
      { number: 15, title: 'Website Design Company in Karachi, Pakistan | MatjarX', length: '0:47',
        body: 'Website design for Karachi businesses, from our office in Zamzama, Clifton. Get your business website live in 7 business days.',
        url: 'https://www.youtube.com/watch?v=VIpnQdjREfY', uploadDate: '2026-11-02', duration: 'PT47S' },
      { number: 17, title: 'From Launch to Platinum E-Commerce – MatjarX Website Examples 2026', length: '0:16',
        body: 'A quick look at real MatjarX websites across our plans, from Launch to a full Platinum e-commerce build.',
        url: 'https://www.youtube.com/watch?v=VIubpfriAfM', uploadDate: '2026-01-31', duration: 'PT16S' },
      { number: 18, title: 'How MatjarX Builds Complete Small Business Websites in Just 7 Days', length: '0:22',
        body: 'See how our team plans, designs and launches a complete small business website. Most sites go live in 7 business days.',
        url: 'https://www.youtube.com/watch?v=R4mYkOGUypY', uploadDate: '2026-07-29', duration: 'PT22S' },
    ],
  },
]

export const CATEGORIES_BY_PURPOSE = [
  { title: 'Getting online', videos: ['Why Small Businesses Struggle to Get Online (and the Easy Fix)', 'Stop Building Your Own Website: Get Your Time Back for Customers', 'DIY Website Myths Debunked: Is Building Your Own Site Worth It?', "4 Website Builder Problems Business Owners Don't Expect (and Fixes)", 'How to Create a Website in 2026 (Strategy That will bring Organic Sales)'] },
  { title: 'What a good website needs', videos: ['Why Your Website Needs Great Content: Copy That Converts Visitors', "Website Do's and Don'ts: Rules for a Better Business Website", '7 Features Every Good Business Website Needs to Succeed Online', 'Beautiful Website, Hidden SEO Problems | Real Estate Developer Website Audit'] },
  { title: 'Costs and plans', videos: ['Website Cost Comparison: DIY vs Agency vs MatjarX in Pakistan', 'Website Cost in Pakistan: Rs. 100,000 Budget with Boost', 'Boost Website Plan Pakistan: Price, Features and 7-Day Delivery', 'Custom Website Offer Pakistan: Platinum Rs. 140,000 One-Time'] },
  { title: 'About MatjarX', videos: ['Why Choose MatjarX? Websites Built for Pakistani Businesses', 'Our Websites Are Great: Real Client Websites Built by MatjarX', 'Website Design Company in Karachi, Pakistan | MatjarX', 'From Launch to Platinum E-Commerce – MatjarX Website Examples 2026'] },
]

export const VIDEO_FAQS: [string, string][] = [
  ['Where can I watch these videos?', 'Right here on this page, or on our YouTube channel, @MatjarXPakistan.'],
  ['Which video should I watch first?', 'Start with "Why Choose MatjarX? Websites Built for Pakistani Businesses". Then watch the ones that fit you: getting online, what a good website needs, or costs and plans.'],
  ['Do you have a cost comparison video?', 'Yes. "Website Cost Comparison: DIY vs Agency vs MatjarX in Pakistan" compares the three usual ways to get a website, line by line.'],
  ["What if I don't have time to watch videos?", "That's fine. Our pricing page and blog cover the same topics in writing, or message us on WhatsApp, 24/7, and we'll answer your question directly."],
  ['How often do you add new videos?', 'We add new videos regularly. Subscribe to our YouTube channel, @MatjarXPakistan, to see them first.'],
]

/**
 * Only kept if a group still has 2+ videos after the rebuild — "Then
 * Explore" and "Understand the Problem" dropped below that and were cut
 * rather than shipped as a group of one.
 */
export const RESOURCES_BY_AUDIENCE = [
  { title: 'For Businesses Considering MatjarX', groups: [
    { label: 'Start Here', videos: ['Why Choose MatjarX? Websites Built for Pakistani Businesses', 'Website Cost Comparison: DIY vs Agency vs MatjarX in Pakistan'] },
  ] },
  { title: 'For People Researching Website Solutions', groups: [
    { label: 'Understand the Problem', videos: ['Why Small Businesses Struggle to Get Online (and the Easy Fix)', 'DIY Website Myths Debunked: Is Building Your Own Site Worth It?', "4 Website Builder Problems Business Owners Don't Expect (and Fixes)"] },
  ] },
  { title: 'For Business Owners Ready to Launch', groups: [
    { label: 'Understand Our Plans', videos: ['Website Cost in Pakistan: Rs. 100,000 Budget with Boost', 'Boost Website Plan Pakistan: Price, Features and 7-Day Delivery', 'Custom Website Offer Pakistan: Platinum Rs. 140,000 One-Time'] },
    { label: 'What to Expect', videos: ["7 Features Every Good Business Website Needs to Succeed Online", "Website Do's and Don'ts: Rules for a Better Business Website"] },
  ] },
]

const ALL_VIDEOS = VIDEO_SECTIONS.flatMap((s) => s.videos)

/**
 * A single video, by its `number`, for pages outside /videos that embed
 * just one (city pages, plan pages, the price-guide blog post). Pulling
 * from the same VIDEO_SECTIONS data /videos renders means the embed and
 * its VideoObject schema can't drift from the /videos card for the same
 * video.
 */
export function getVideoByNumber(number: number): Video {
  const video = ALL_VIDEOS.find((v) => v.number === number)
  if (!video) throw new Error(`videos-data.ts: no video with number ${number}`)
  return video
}

export const CHANNELS = { whatsapp: `${BUSINESS_PHONE_DISPLAY}`, email: 'office@matjarx.com' }
