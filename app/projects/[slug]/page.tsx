import type { Metadata } from "next";
import Skin from "@/components/Skin";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import { Crumbs } from "@/components/SeoBlocks";
import ProjectCard from "@/components/ProjectCard";
import { AppBanner, PhoneStrip } from "@/components/AppShowcase";
import { getProject, projects } from "@/lib/projects";
import { caseStudyFor } from "@/lib/case-studies";
import { SITE_URL, ogImages, fitDesc, brandTitle } from "@/lib/site";

export function generateStaticParams() {
  return projects.filter((p) => p.slug !== "moonlight-ai").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const url = `/projects/${p.slug}`;
  return {
    title: { absolute: brandTitle(`${p.name}: ${p.industry} case study`) },
    description: fitDesc(`${p.tagline} ${p.summary}`),
    alternates: { canonical: url },
    openGraph: { images: ogImages(url), type: "article", url, title: `${p.name} | The Gaint Company`, description: p.tagline },
    twitter: { card: "summary_large_image", title: p.name, description: p.tagline },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: p.name,
        description: p.overview,
        url: `${SITE_URL}/projects/${p.slug}`,
        genre: p.industry,
        keywords: p.stack.join(", "),
        creator: { "@id": `${SITE_URL}/#organization` },
        ...(p.url ? { sameAs: p.url } : {}),
      },
    ],
  };
  return (
    <>
      <JsonLd data={schema} />
      <Header />
      <Skin />
      <main>
        <section className="hero project-hero">
          <div className="container">
            <Crumbs items={[{ name: "Projects", href: "/projects" }, { name: p.name, href: `/projects/${p.slug}` }]} />
            <h1 className="page-title">{p.name}</h1>
            <p className="lead">{p.tagline}</p>
            <div className="hero-cta">
              {p.url && <a className="btn" href={p.url} target="_blank" rel="noopener">Visit {p.url.replace("https://", "")} ↗</a>}
              {caseStudyFor(p.slug) && <Link className="btn btn-ghost" href={`/blog/${caseStudyFor(p.slug)}`}>Read the case study</Link>}
              <Link className="btn btn-ghost" href="/contact">Build something similar</Link>
            </div>
            {p.slug === "trripah-mobile-app" ? (
              <AppBanner />
            ) : (
              <div className={`project-banner${!p.logo || p.logoDark ? " project-banner-dark" : ""}`}>
                {p.logo ? <img src={p.logo} alt={`${p.name} logo`} /> : <div className="pcard-icon big"><Icon name={p.icon ?? "code"} size={56} /></div>}
              </div>
            )}
          </div>
        </section>

        {p.slug === "trripah-mobile-app" && (
          <section className="section app-gallery-sec">
            <div className="container">
              <h2>Inside the app</h2>
              <p className="lead-c">From first-launch onboarding to destination discovery, every screen is built in Flutter and runs on live data.</p>
              <PhoneStrip />
            </div>
          </section>
        )}

        {p.screens && (
          <section className="section app-gallery-sec">
            <div className="container">
              <h2>Screenshots</h2>
              <div className="shot-grid">
                {p.screens.filter((s) => !s.mobile).map((s) => (
                  <figure key={s.src}>
                    <img src={s.src} alt={s.alt} width={1280} height={800} loading="lazy" />
                    <figcaption>{s.caption}</figcaption>
                  </figure>
                ))}
              </div>
              <PhoneStrip screens={p.screens.filter((s) => s.mobile).map((s) => ({ src: s.src, alt: s.alt, label: s.caption }))} />
            </div>
          </section>
        )}

        <section className="section">
          <div className="container narrow">
            <h2>Overview</h2>
            <p className="prose">{p.overview}</p>
            <h2 className="mt">What we built</h2>
            <ul className="checklist">{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <h2>{p.slug === "trripah-crm" ? "Automations & features" : "Highlights"}</h2>
            <div className="grid grid-3 mt">
              {p.features.map((f) => (
                <article className="card" key={f.title}><h3>{f.title}</h3><p>{f.text}</p></article>
              ))}
            </div>
            <h2 className="mt">Tech stack</h2>
            <ul className="chips">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>More projects</h2>
            <div className="bento mt">
              {others.map((o) => <ProjectCard key={o.slug} p={o} span={2} />)}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
