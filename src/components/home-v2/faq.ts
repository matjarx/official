// The homepage FAQ, as structured data (FAQPage). Same questions and
// answers as the visible FAQ section (Z13 in V2Markup.tsx): keep the two
// in step, since Google expects the schema to match what is on the page.
import type { SchemaFaq } from '@/components/FaqSchema'

export const HOME_FAQ: SchemaFaq[] = [
  {
    "question": "How does it actually work?",
    "answer": "Pick a plan and check out. You fill in a short questionnaire about your business, our team builds the whole site in seven days, then we launch it with you on a live call and show you how to edit it yourself."
  },
  {
    "question": "Which plan is right for me?",
    "answer": "Launch gets you online with a professional site, business email and hosting; your domain is registered in your own name. Boost adds advanced SEO and promoting your products on Facebook and Instagram. Growth is the one most businesses settle on — it adds a dedicated team, monthly 1-on-1 marketing sessions and 3 blog posts written for you every month. Platinum is a fully custom build for serious e-commerce. Every plan includes unlimited changes for the first 30 days after launch; after that, Boost, Growth and Platinum include unlimited edits by our team, while on Launch you edit the site yourself with our easy editor."
  },
  {
    "question": "Can I edit the website myself afterwards?",
    "answer": "Yes. Every site comes with our own editor — change photos, text, prices and products from any device, no technical skill needed. Every plan includes unlimited changes for the first 30 days after launch. After that, Boost, Growth and Platinum include unlimited edits by our team; on Launch, you edit the site yourself with our easy editor."
  },
  {
    "question": "Are hosting, domain and email included?",
    "answer": "Hosting, business email (1 inbox on Launch, 5 on Boost, unlimited on Growth and Platinum) and an SSL certificate are included in every plan. Your domain is registered in your name, in your own account. You pay the registrar directly (a .pk domain is Rs. 2,100 a year, billed every 2 years) and we set it up, or we connect a domain you already own."
  },
  {
    "question": "What if I don't like the website?",
    "answer": "You review and approve the design before it goes live, and we make adjustments then. After launch you can edit it yourself. Every plan includes unlimited changes for the first 30 days after launch. After that, Boost, Growth and Platinum include unlimited edits by our team; on Launch, you edit the site yourself with our easy editor. The setup fee itself isn't refundable once work has started, but there's no long-term contract: cancel your plan at any time with 30 days' notice."
  },
  {
    "question": "Do you work with businesses outside Pakistan?",
    "answer": "Yes — we serve clients across the Gulf as well. Pricing is quoted in AED for UAE, Saudi and Qatar businesses, and your concierge works your time zone."
  }
]
