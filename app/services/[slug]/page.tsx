import type { Metadata } from "next";
import Skin from "@/components/Skin";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import ProjectCard from "@/components/ProjectCard";
import { FaqBlock } from "@/components/SeoBlocks";
import { PhoneStrip } from "@/components/AppShowcase";
import { getAllPosts } from "@/lib/blog";
import { Crumbs } from "@/components/SeoBlocks";
import { allServices, getService } from "@/lib/services";
import { getProject } from "@/lib/projects";
import PriceBlock from "@/components/PriceBlock";
import QuickEnquiry from "@/components/QuickEnquiry";
import { offerSchema, pricesFor } from "@/lib/pricing";
import { SITE_URL, ogImages, fitDesc } from "@/lib/site";
import { cityPagesFor, contactHref, getIndustry, hasCityPage, hasIndustryHub } from "@/lib/seo";
import { CtaBand } from "@/components/SeoBlocks";

export function generateStaticParams() {
  return allServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: { absolute: s.seoTitle ?? `${s.title} in Bengaluru | The Gaint Company` }, // seoTitle is written to fit ~60 chars, so skip the brand suffix
    description: fitDesc(`${s.text} ${s.intro}`),
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { images: ogImages(`/services/${s.slug}`), url: `/services/${s.slug}`, title: `${s.title} | The Gaint Company`, description: s.text },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = s.related.map(getProject).filter((p): p is NonNullable<typeof p> => !!p);
  const others = allServices.filter((x) => x.slug !== s.slug);
  const cta = contactHref(s.slug, `/services/${s.slug}`);
  const process = s.process ?? [
    { title: "Discover", text: "A call to understand your process, users and goals, and what success looks like." },
    { title: "Scope in writing", text: "A written scope, timeline and cost before any build begins, so there are no surprises." },
    { title: "Design", text: "Prototypes, data model and architecture you can react to early." },
    { title: "Build in short sprints", text: "Each sprint ends in a working demo, with a shared board to see progress at any time." },
    { title: "Launch and support", text: "Release, monitoring and support, with documentation so you are never locked in." },
  ];
  const guideClusters: Record<string, string[]> = {
    "whatsapp-chatbot-development": ["WhatsApp", "AI chatbots"],
    "ai-intelligent-automation": ["AI chatbots"],
    "ai-agent-development": ["AI chatbots", "AI coding"],
    "crm-development": ["CRM"],
    "web-development": ["Website development"],
    "website-redesign": ["Website development"],
    "website-maintenance": ["Website development"],
    "workflow-automation": ["Workflow automation"],
    "seo-services": ["Search Console"],
    "custom-software-development": ["Software development"],
    "mvp-development": ["Software development", "No-code"],
  };
  const allPosts = await getAllPosts();
  const isApp = s.slug === "mobile-app-development";
  const guides = allPosts
    .filter((x) => x.service === s.slug || (guideClusters[s.slug] ?? []).includes(x.cluster) || (isApp && /flutter|mobile app/i.test(`${x.title} ${x.tags.join(" ")}`)))
    .sort((x, y) => Number(y.service === s.slug) - Number(x.service === s.slug) || Number(y.pillar) - Number(x.pillar) || y.date.localeCompare(x.date))
    .slice(0, 6);
  const industries = (s.industries ?? []).map((i) => getIndustry(i)).filter((i): i is NonNullable<typeof i> => !!i);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.title,
        description: s.intro,
        url: `${SITE_URL}/services/${s.slug}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "India" },
        ...(pricesFor(s.slug).length ? { offers: offerSchema(pricesFor(s.slug)) } : {}),
        ...(s.slug === "mobile-app-development" ? { serviceType: ["Mobile app development", "Flutter app development", "Android app development", "iOS app development"], areaServed: [{ "@type": "City", name: "Bengaluru" }, { "@type": "Country", name: "India" }] } : {}),
        ...(s.slug === "whatsapp-chatbot-development" || s.slug === "ai-intelligent-automation" ? { serviceType: ["Chatbot development", "WhatsApp chatbot development", "AI chatbot development", "WhatsApp Business API integration"], areaServed: [{ "@type": "City", name: "Bengaluru" }, { "@type": "Country", name: "India" }] } : {}),
        ...(s.slug === "seo-services" ? { serviceType: ["Search engine optimization", "Generative engine optimization", "Answer engine optimization", "Technical SEO", "Local SEO"] } : {}),
        ...(s.points.length ? { hasOfferCatalog: { "@type": "OfferCatalog", name: s.title, itemListElement: s.points.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title, description: x.text } })) } } : {}),
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <Header />
      <Skin />
      <main>
        <section className="page-hero">
          <div className="container narrow head-center">
            <Crumbs items={[{ name: "Services", href: "/services" }, { name: s.title, href: `/services/${s.slug}` }]} />
            <div className="icon-chip hero-chip"><Icon name={s.icon} size={30} /></div>
            <h1 className="page-title">{s.title}</h1>
            <p className="section-sub">{s.intro}</p>
            <div className="hero-cta center-cta">
              <Link className="btn btn-red" href={cta} rel="nofollow">Discuss your project</Link>
              {s.slug === "seo-services" ? <Link className="link-arrow" href="/seo">See SEO packages</Link> : <Link className="link-arrow" href="/projects">See our work</Link>}
            </div>
          </div>
        </section>

        {s.slug === "mobile-app-development" && (
          <section className="section pt0 app-gallery-sec">
            <div className="container">
              <h2>Apps we&apos;ve built</h2>
              <p className="lead-c">Screens from Trripah, our Flutter travel app, running on live data.</p>
              <PhoneStrip />
            </div>
          </section>
        )}

        {s.body && (
          <section className="section pt0">
            <div className="container narrow">
              <div className="prose">{s.body.map((para) => <p key={para.slice(0, 30)}>{para}</p>)}</div>
            </div>
          </section>
        )}

        <section className="section pt0">
          <div className="container head-center">
            <h2>What we build</h2>
            <div className="bento compact mt">
              {s.points.map((p, i) => (
                <article className="tile" style={{ "--span": 3 } as React.CSSProperties} key={p.title}>
                  <span className="num">0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
            <ul className="chips center-chips">{s.stack.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>

        {s.deliverables && (
          <section className="section alt">
            <div className="container narrow">
              <h2 className="head-center">What you get</h2>
              <ul className="svc-list">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          </section>
        )}

        <section className="section">
          <div className="container head-center">
            <h2>How we <em>work</em></h2>
            <div className="mt"><ol className="svc-steps">{process.map((st, i) => <li key={st.title}><span>{i + 1}</span><div><h3>{st.title}</h3><p>{st.text}</p></div></li>)}</ol></div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="section alt">
            <div className="container head-center">
              <h2>Where we&apos;ve <em>done it</em></h2>
              <div className="bento mt">
                {related.map((p) => <ProjectCard key={p.slug} p={p} span={related.length === 1 ? 6 : related.length === 2 ? 3 : 2} />)}
              </div>
            </div>
          </section>
        )}

        {industries.length > 0 && (
          <section className="section pt0">
            <div className="container head-center">
              <h2>Industries we build for</h2>
              <ul className="chips center-chips">
                {industries.map((i) => <li key={i.slug}>{hasIndustryHub(i.slug) ? <Link href={`/industries/${i.slug}`}>{i.name}</Link> : i.name}</li>)}
              </ul>
            </div>
          </section>
        )}

        <PriceBlock items={pricesFor(s.slug)} />

        {s.costFactors && (
          <section className="section alt">
            <div className="container narrow">
              <h2 className="head-center">What affects the cost</h2>
              <p className="section-sub head-center-sub">These are the things that move the price. We agree scope and cost in writing before any build starts.</p>
              <ul className="svc-list">{s.costFactors.map((d) => <li key={d}>{d}</li>)}</ul>
              <div className="hero-cta center-cta mt"><Link className="btn btn-red" href={cta} rel="nofollow">Get a scoped estimate</Link></div>
            </div>
          </section>
        )}

        {guides.length > 0 && (
          <section className="section pt0">
            <div className="container narrow">
              <h2 className="head-center">Guides on {s.title.toLowerCase()}</h2>
              <ul className="svc-list">
                {guides.map((g) => <li key={g.slug}><Link href={`/blog/${g.slug}`}><b>{g.title}</b></Link> <span style={{ opacity: .75 }}>{g.description}</span></li>)}
              </ul>
              <div className="hero-cta center-cta mt"><Link className="link-arrow" href="/blog">All guides</Link></div>
            </div>
          </section>
        )}

        <QuickEnquiry source={`/services/${s.slug}`} need={s.title} />

        {s.faqs && <FaqBlock items={s.faqs} />}

        {hasCityPage(s.slug) && (
        <section className="section pt0">
          <div className="container head-center">
            <h2>{cityPagesFor(s.slug).length > 1 ? `${s.title} across India` : `${s.title} in ${cityPagesFor(s.slug)[0].name}`}</h2>
            <p className="section-sub">Built in Bengaluru, delivered remotely to clients across India and worldwide.</p>
            <ul className="chips center-chips">
              {cityPagesFor(s.slug).map((c) => <li key={c.slug}><Link href={`/services/${s.slug}/${c.slug}`}>{c.name}</Link></li>)}
            </ul>
          </div>
        </section>
        )}

        <section className="section pt0">
          <div className="container head-center">
            <h2>More services</h2>
            <ul className="chips center-chips">
              {others.map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`}>{o.title}</Link></li>)}
            </ul>
          </div>
        </section>

        <CtaBand href={cta} />
      </main>
    </>
  );
}
