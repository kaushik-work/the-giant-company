import { contact } from "./data";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://thegaintcompany.com").replace(/\/$/, "");

export const site = {
  name: "The Gaint Company",
  tagline: "Custom software, CRMs and AI automation, built in Bengaluru",
  description:
    "The Gaint Company is a Bangalore (Bengaluru) software and website development company building custom software, CRMs, SaaS products, workflow automation, AI chatbots and WhatsApp chatbots for growing businesses across India and worldwide.",
  locale: "en_IN",
  url: SITE_URL,
  keywords: [
    "website development company in bangalore",
    "software development company bangalore",
    "custom software development",
    "crm software for small business",
    "workflow automation tools",
    "ai chatbot for website",
    "whatsapp chatbot for business",
    "lead generation chatbot",
    "saas product development",
    "next.js development company",
    // spelling variants and synonyms
    "software development company bengaluru",
    "bengaluru software company",
    "bangalore software company",
    "software company in india",
    "it company in bangalore",
    "web development company bangalore",
    "web design company bengaluru",
    "app development company bangalore",
    "mobile app developers bangalore",
    "custom software developers india",
    "software developers near me",
    "crm development company",
    "chatbot development company india",
    "business automation software",
    "process automation company",
    "the giant company",
    "giant company bangalore",
    "gaint company",
    "the gaint company bangalore",
    "thegaintcompany",
    // common misspellings
    "softwere development company",
    "software developement company",
    "website developement bangalore",
    "banglore software company",
    "bengalore software company",
    "bangalure web development",
    "chatbot developement",
    "mobile aap development",
  ],

};

export const faqs = [
  {
    q: "What does The Gaint Company build?",
    a: "We build custom software, CRMs, SaaS products, business websites, workflow automation and AI chatbots. Our own products include CampusGo (placement management) and Moonlight (an AI trip planner).",
  },
  {
    q: "Is The Gaint Company the same as The Giant Company?",
    a: "Yes. People often search for us as The Giant Company or Gaint Company. We are one IT and software company in Bangalore (Bengaluru), India, building websites, mobile apps, CRMs, chatbots and business automation.",
  },
  {
    q: "Where are you based and who do you work with?",
    a: `We are based in Rajajinagar, Bengaluru and work with businesses across India in travel, education, real estate, export-import and more.`,
  },
  {
    q: "Can you automate our quotes, emails and payments?",
    a: "Yes. In the Trripah CRM we automated quote-request emails to partners, AI parsing of supplier quotes, shareable client itineraries and Razorpay payment collection. We can build similar workflows for your business.",
  },
  {
    q: "Do you build AI chatbots?",
    a: "Yes. Moonlight, Trripah's AI trip planner, is built on Claude with a custom persona, destination knowledge and automatic lead capture into a CRM. We build chatbots for sales, support and planning use cases.",
  },
  {
    q: "Do you offer SEO and AI search (GEO) services?",
    a: "Yes. We do technical SEO, content strategy, local SEO and AI search optimization so your business is found on Google and cited by tools like ChatGPT, Perplexity and Google AI Overviews. We start with a free SEO and AI-search audit and do not guarantee rankings.",
  },
  {
    q: "What is the difference between SEO, GEO and AEO?",
    a: "SEO earns rankings and clicks in search results. AEO (answer engine optimization) shapes content so it can be used as a direct answer or featured snippet. GEO (generative engine optimization) makes content clear and trustworthy enough for AI tools to cite. They share the same foundations: useful content, clean technical set-up and a clear brand identity.",
  },
  {
    q: "How long does a project take?",
    a: "A business website typically takes 2 to 4 weeks. CRMs, SaaS products and AI systems are built in iterative sprints with demos, usually starting with a usable first version in 6 to 10 weeks.",
  },
  {
    q: "How do we get started?",
    a: `Call or WhatsApp us on ${contact.phone}, or send the enquiry form. We reply within one business day.`,
  },
];

/** Default social image for pages that override openGraph (Next drops the file-based image otherwise). */
export const OG_IMAGES = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "The Gaint Company — Software that automates your business" }];

/** Page title with the brand suffix only when the whole thing stays within 60 characters. */
export function brandTitle(t: string, max = 60) {
  const full = `${t} | The Gaint Company`;
  if (full.length <= max) return full;
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

/** Trim a meta description to ~158 characters on a sentence or word boundary so Google doesn't cut it mid-thought. */
export function fitDesc(text: string, max = 158) {
  const s = text.replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const dot = cut.lastIndexOf(". ");
  if (dot > 90) return cut.slice(0, dot + 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,:;—-]+$/, "") + "…";
}
