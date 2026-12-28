import type { Metadata } from "next";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import PriceBlock from "@/components/PriceBlock";
import QuickEnquiry from "@/components/QuickEnquiry";
import { Crumbs, FaqBlock, LinkChips } from "@/components/SeoBlocks";
import { inr, offerSchema, prices } from "@/lib/pricing";
import { ogImages, SITE_URL } from "@/lib/site";

const title = "Website, CRM and Automation Cost in Bangalore";
const description = `Website development cost in Bangalore from ${inr(15000)}, custom CRM from ${inr(300000)} and workflow automation from ${inr(37500)}. See what is included.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { images: ogImages("/pricing"), url: "/pricing", title, description },
};

const faqs = [
  { q: "How much does a website cost in Bangalore?", a: `Our basic business websites start at ${inr(15000)} and custom business websites at ${inr(35000)}, plus GST. Pages, design, content and integrations move the price.` },
  { q: "How much does a custom CRM cost?", a: `Our custom CRM projects start at ${inr(300000)} plus GST. Users, modules, integrations and data migration change it. A ready-made CRM is often cheaper for a small team, and we will say so.` },
  { q: "How much does workflow automation cost?", a: `Automating one process starts at ${inr(37500)} plus GST. WhatsApp automation setup starts at ${inr(25000)}, with Meta's message charges billed separately.` },
  { q: "What costs continue after launch?", a: "Domain, hosting, email, message charges, payment gateway fees and maintenance. We list every recurring item in the written quote." },
  { q: "Is the first review free?", a: "Yes. A 30-minute review of your website or process is free and carries no obligation." },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: title, url: `${SITE_URL}/pricing`, provider: { "@id": `${SITE_URL}/#organization` }, areaServed: { "@type": "City", name: "Bengaluru" }, offers: offerSchema(prices) }} />
      <Header />
      <main>
        <section className="page-hero">
          <div className="container narrow head-center">
            <Crumbs items={[{ name: "Pricing", href: "/pricing" }]} />
            <h1 className="page-title">Website, CRM and automation cost in Bangalore</h1>
            <p className="section-sub">Websites start at {inr(15000)}, single workflow automation at {inr(37500)} and custom CRMs at {inr(300000)}, plus GST. Here is what each price covers.</p>
          </div>
        </section>
        <PriceBlock items={prices} heading="What each price covers" />
        <section className="section alt">
          <div className="container narrow">
            <h2 className="head-center">What changes the price</h2>
            <ul className="svc-list">
              <li>Number of pages, services and areas</li>
              <li>Custom design against a simple layout</li>
              <li>Integrations such as payments, WhatsApp and accounting</li>
              <li>Logins, roles, reports and data migration</li>
              <li>Who writes the content and takes photos</li>
            </ul>
            <h2 className="head-center mt">Where we work</h2>
            <p className="section-sub">Our office is in Rajajinagar. We work with businesses across Bangalore, including Malleshwaram, Indiranagar, Koramangala, HSR Layout, Jayanagar and Whitefield, and remotely across India.</p>
          </div>
        </section>
        <QuickEnquiry source="/pricing" need="A price estimate" />
        <FaqBlock items={faqs} />
        <LinkChips heading="Related" links={[{ label: "CRM development", href: "/services/crm-development" }, { label: "Web development", href: "/services/web-development" }, { label: "Workflow automation", href: "/services/workflow-automation" }, { label: "Website and CRM cost guide", href: "/blog/website-and-crm-cost-for-service-business-bangalore" }]} />
      </main>
    </>
  );
}
