// Indicative starting prices, set from the median of advertised Indian and Bengaluru agency starting prices (Dec 2026).
// Change a number here and the pricing page, service pages and schema all follow.
export type Price = { id: string; name: string; from: number; service: string; need: string; includes: string[]; excludes: string[] };

export const prices: Price[] = [
  { id: "basic-website", name: "Basic business website", from: 15000, service: "web-development", need: "Website",
    includes: ["Up to 5 pages, mobile first", "Enquiry form and WhatsApp button", "Titles, descriptions and sitemap"],
    excludes: ["Domain and hosting", "Copywriting and photography"] },
  { id: "custom-website", name: "Custom business website", from: 35000, service: "web-development", need: "Website",
    includes: ["Custom design", "Service and area pages", "Structured data and speed tuning"],
    excludes: ["Domain and hosting", "Photography", "CRM or payments"] },
  { id: "online-store", name: "Online store", from: 37500, service: "web-development", need: "Website",
    includes: ["Product catalogue and cart", "Payment gateway", "Order management"],
    excludes: ["Gateway transaction fees", "Product data entry at scale"] },
  { id: "workflow-automation", name: "Workflow automation (one process)", from: 37500, service: "workflow-automation", need: "Automation",
    includes: ["One process mapped and automated", "Alerts and a simple log", "Handover notes"],
    excludes: ["Third-party subscriptions", "Additional processes"] },
  { id: "whatsapp-automation", name: "WhatsApp automation setup", from: 25000, service: "whatsapp-chatbot-development", need: "AI chatbot",
    includes: ["Business API setup", "Auto-replies and lead capture", "Hand-off to your team"],
    excludes: ["Meta message charges", "Provider subscription"] },
  { id: "custom-crm", name: "Custom CRM", from: 300000, service: "crm-development", need: "CRM",
    includes: ["Lead pipeline and follow-ups", "Roles, reports and CSV export", "Website enquiry capture"],
    excludes: ["Hosting and message charges", "Native mobile apps"] },
];

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const priceNote = "Indicative starting prices, plus GST. Your final price is fixed in writing after we understand the scope.";
export const pricesFor = (service: string) => prices.filter((p) => p.service === service);
export const offerSchema = (list: Price[]) => list.map((p) => ({ "@type": "Offer", name: p.name, priceSpecification: { "@type": "PriceSpecification", minPrice: p.from, priceCurrency: "INR" } }));
