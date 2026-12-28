import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { CtaBand, FaqBlock, LinkChips, Proof, SeoHero, Tiles } from "@/components/SeoBlocks";
import { cityFaqs, cityPagesFor, contactHref, getCity, getIndustry, hasCityPage, hasIndustryPage, useCase } from "@/lib/seo";
import { allServices, getService } from "@/lib/services";
import PriceBlock from "@/components/PriceBlock";
import QuickEnquiry from "@/components/QuickEnquiry";
import { pricesFor } from "@/lib/pricing";
import { SITE_URL, ogImages, fitDesc } from "@/lib/site";

export function generateStaticParams() {
  return allServices.flatMap((s) => cityPagesFor(s.slug).map((c) => ({ slug: s.slug, city: c.slug })));
}

export const dynamicParams = false;

type P = { params: Promise<{ slug: string; city: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug, city } = await params;
  const s = getService(slug), c = getCity(city);
  if (!s || !c || !hasCityPage(s.slug, c.slug)) return {};
  const path = `/services/${s.slug}/${c.slug}`;
  const base = `${s.title} in ${c.name}${c.slug === "bengaluru" ? " (Bangalore)" : ""}`;
  const title = base.length < 30 ? `${base} | The Gaint Company` : base;
  const description = `${s.title} for ${c.name} businesses. ${s.text} Built by a Bengaluru studio working with clients across India and worldwide.`;
  return { title: { absolute: title }, description: fitDesc(description), alternates: { canonical: path }, openGraph: { images: ogImages(path), url: path, title: `${title} | The Gaint Company`, description } };
}

export default async function ServiceCityPage({ params }: P) {
  const { slug, city } = await params;
  const s = getService(slug), c = getCity(city);
  if (!s || !c || !hasCityPage(s.slug, c.slug)) notFound();
  const path = `/services/${s.slug}/${c.slug}`;
  const cta = contactHref(s.slug, path);
  const sectors = c.sectors.map((id) => getIndustry(id)!);
  const proof = [...new Set([...s.related, ...sectors.flatMap((i) => i.proof)])];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${s.title} in ${c.name}`,
    description: s.intro,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "City", name: c.name },
  };

  return (
    <>
      <JsonLd data={schema} />
      <Header />
      <main>
        <SeoHero
          crumbs={[{ name: "Services", href: "/services" }, { name: s.title, href: `/services/${s.slug}` }, { name: c.name, href: path }]}
          title={<>{s.title} for <em>{c.name}</em> businesses</>}
          sub={`${c.blurb} ${s.intro}`}
          cta={cta}
        />

        <section className="section pt0">
          <div className="container head-center">
            <h2>What it looks like in {c.name}</h2>
            <p className="section-sub">Three kinds of business we expect to meet in {c.name}, and what {s.title.toLowerCase()} does for each.</p>
            <div className="mt">
              <Tiles span={2} items={sectors.map((i) => ({ title: i.name, text: useCase(s, i), href: hasIndustryPage(i.slug, s.slug) ? `/industries/${i.slug}/${s.slug}` : undefined }))} />
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container head-center">
            <h2>What you get</h2>
            <div className="mt"><Tiles items={s.points} /></div>
            <ul className="chips center-chips">{s.stack.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>

        <section className="section">
          <div className="container head-center">
            <h2>How we work with {c.name} teams</h2>
            <div className="mt">
              <Tiles span={2} items={[
                { title: "Remote, with real calls", text: `We are in Bengaluru and work with clients across India and worldwide. Workshops, demos and reviews happen on video, and we are happy to meet if you are in Bengaluru.` },
                { title: "Written scope first", text: "You get a proposal with scope, timeline and cost before any build starts, so there are no surprises." },
                { title: "Demos every sprint", text: "A working demo at the end of each short sprint and a shared board to see progress at any time." },
              ]} />
            </div>
          </div>
        </section>

        <PriceBlock items={pricesFor(s.slug)} />
        <Proof slugs={proof} heading="Work that applies" />
        <QuickEnquiry source={path} need={`${s.title} in ${c.name}`} />
        <FaqBlock items={cityFaqs(s, c)} />

        {cityPagesFor(s.slug).length > 1 && (
          <LinkChips heading={`${s.title} in other cities`} links={cityPagesFor(s.slug).filter((x) => x.slug !== c.slug).map((x) => ({ label: x.name, href: `/services/${s.slug}/${x.slug}` }))} />
        )}
        <LinkChips heading={`More services for ${c.name} businesses`} links={allServices.filter((x) => x.slug !== s.slug && x.slug !== "seo-services").slice(0, 8).map((x) => ({ label: x.title, href: hasCityPage(x.slug, c.slug) ? `/services/${x.slug}/${c.slug}` : `/services/${x.slug}` }))} />
        <CtaBand href={cta} title={`Planning ${s.title.toLowerCase()} in ${c.name}?`} />
      </main>
    </>
  );
}
