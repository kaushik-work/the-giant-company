import type { Metadata } from "next";
import Link from "next/link";
import Skin from "@/components/Skin";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { Crumbs } from "@/components/SeoBlocks";
import ProjectCard from "@/components/ProjectCard";
import { contact } from "@/lib/data";
import { projects } from "@/lib/projects";
import { SITE_URL, ogImages, fitDesc } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "About The Gaint Company: Software by Trripah Enterprises" },
  description: fitDesc("The Gaint Company is the software company of Trripah Enterprises in Bengaluru, building websites, CRMs, Flutter apps and AI and WhatsApp chatbots. See who we are and what we build."),
  alternates: { canonical: "/about" },
  openGraph: { images: ogImages("/about"), type: "website", url: "/about", title: "About The Gaint Company", description: "A Bengaluru software studio for websites, CRMs, mobile apps and chatbots." },
  twitter: { card: "summary_large_image", title: "About The Gaint Company", description: "A Bengaluru software studio for websites, CRMs, mobile apps and chatbots." },
};

const facts = [
  { k: "What we do", v: "Custom websites, CRMs, Flutter mobile apps, AI chatbots and WhatsApp bots" },
  { k: "Based in", v: "Rajajinagar, Bengaluru, Karnataka, India" },
  { k: "Parent company", v: `${contact.legalName} (GSTIN ${contact.gstin})` },
  { k: "Works with", v: "Travel, education, real estate and trade businesses across India" },
  { k: "Reply time", v: "Within one business day" },
];

const principles = [
  { t: "Automation first", d: "We build software that removes repeat work: lead capture, follow-ups, quotes and reporting run without someone retyping data." },
  { t: "Plain-English delivery", d: "You get demos along the way and clear scope, cost and timeline before we start. No jargon needed to follow the project." },
  { t: "Built, not templated", d: "Our own products, like the Moonlight AI trip planner and the Trripah app, run on the same stack we use for client work." },
  { t: "AI-assisted, human-reviewed", d: "We use AI tools to move faster and review everything that ships, so you get speed without fragile code." },
];

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About The Gaint Company",
    url: `${SITE_URL}/about`,
    mainEntity: { "@id": `${SITE_URL}/#organization` },
    about: { "@type": "Organization", name: "The Gaint Company", parentOrganization: { "@type": "Organization", name: contact.legalName } },
  };
  return (
    <>
      <JsonLd data={schema} />
      <Header />
      <Skin />
      <main>
        <section className="page-hero">
          <div className="container head-center">
            <Crumbs items={[{ name: "About", href: "/about" }]} />
            <h1 className="page-title">About The Gaint Company</h1>
            <p className="section-sub">
              We are a Bengaluru software studio that builds websites, CRMs, mobile apps and AI chatbots for businesses that want less manual work and more leads.
            </p>
          </div>
        </section>

        <section className="section pt0">
          <div className="container narrow">
            <h2>Who we are</h2>
            <p className="prose">
              The Gaint Company is the software company of {contact.legalName}, based in Rajajinagar, Bengaluru. {contact.legalName} also runs the Trripah travel brand, and we are the team that builds its technology and takes on software projects for other businesses. We help travel, education, real estate and trade businesses replace spreadsheets
              and missed follow-ups with software that works every day: a website that brings in enquiries, a CRM that routes them, a WhatsApp bot that answers instantly and a mobile app when customers need one.
            </p>
            <p className="prose">
              Because we build and run our own products, our client work stays practical. Moonlight is our AI trip-planner chatbot, and Trripah is our travel app on Android and iOS.
            </p>
            <dl className="checklist" style={{ listStyle: "none", padding: 0 }}>
              {facts.map((f) => (
                <div key={f.k} style={{ marginBottom: 12 }}><dt><b>{f.k}</b></dt><dd style={{ margin: 0 }}>{f.v}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <h2>How we work</h2>
            <div className="grid grid-3 mt">
              {principles.map((p) => <article className="card" key={p.t}><h3>{p.t}</h3><p>{p.d}</p></article>)}
            </div>
            <p className="mt"><Link className="link-arrow" href="/process">See our four-step process</Link></p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>What we have shipped</h2>
            <div className="bento mt">
              {projects.slice(0, 3).map((p) => <ProjectCard key={p.slug} p={p} span={2} />)}
            </div>
            <p className="mt"><Link className="link-arrow" href="/projects">All projects and case studies</Link></p>
          </div>
        </section>

        <section className="section alt">
          <div className="container narrow">
            <h2>Contact</h2>
            <p className="prose">{contact.address}</p>
            <p className="prose">Phone and WhatsApp: <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a></p>
            <div className="hero-cta">
              <Link className="btn" href="/contact">Start a project</Link>
              <a className="btn btn-ghost" href={contact.mapUrl} target="_blank" rel="noopener">Find us on the map</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
