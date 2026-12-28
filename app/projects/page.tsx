import { ogImages } from "@/lib/site";
import type { Metadata } from "next";
import Skin from "@/components/Skin";
import Header from "@/components/Header";
import ProjectsGrid from "@/components/ProjectsGrid";
import Link from "next/link";
import { Crumbs } from "@/components/SeoBlocks";
import { projects } from "@/lib/projects";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Projects — The Gaint Company",
  description: "Websites, CRMs, AI products and SaaS platforms built by The Gaint Company for travel, education, real estate and trade businesses.",
  alternates: { canonical: "/projects" },
  openGraph: { images: ogImages("/projects"), url: "/projects" },
};

export default async function ProjectsPage() {
  const studies = (await getAllPosts()).filter((p) => p.tags.includes("Case study"));
  return (
    <>
      <Header />
      <Skin />
      <main className="section pj-page">
        <div className="container">
          <Crumbs items={[{ name: "Projects", href: "/projects" }]} />
          <div className="pj-head">
            <h1 className="page-title">Projects we&apos;ve shipped</h1>
            <p className="section-sub">AI chatbots, CRMs, SaaS products and business websites for travel, education, real estate and trade.</p>
          </div>
          <ProjectsGrid projects={projects} />
          {studies.length > 0 && (
            <section className="cs-band" aria-labelledby="cs-h">
              <h2 id="cs-h">Case studies</h2>
              <p className="section-sub">The problem, what we built and the decisions behind it, in plain English.</p>
              <ul className="cs-list">
                {studies.map((c) => (
                  <li key={c.slug}><Link href={`/blog/${c.slug}`}><b>{c.title}</b><span>{c.description}</span></Link></li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
