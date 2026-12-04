import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { Crumbs, CtaBand } from "@/components/SeoBlocks";
import BlogCard from "@/components/BlogCard";
import { brandTitle } from "@/lib/site";
import { getAllPosts, getAllTags, tagSlug } from "@/lib/blog";
import { accentFor } from "@/lib/blog-theme";

export async function generateStaticParams() {
  return (await getAllTags()).map((t) => ({ tag: t.slug }));
}
type P = { params: Promise<{ tag: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { tag } = await params;
  const t = (await getAllTags()).find((x) => x.slug === tag);
  if (!t) return {};
  return {
    title: { absolute: brandTitle(`${t.label}: guides and articles`) },
    description: `${t.count} practical ${t.count === 1 ? "guide" : "guides"} on ${t.label.toLowerCase()} from The Gaint Company: plain-English advice for growing businesses in India, with real examples.`,
    alternates: { canonical: `/blog/tag/${tag}` },
    // Thin topic pages stay out of the index until they have enough posts to be useful.
    robots: t.count < 3 ? { index: false, follow: true } : undefined,
  };
}

export default async function TagPage({ params }: P) {
  const { tag } = await params;
  const info = (await getAllTags()).find((x) => x.slug === tag);
  if (!info) notFound();
  const posts = (await getAllPosts()).filter((p) => p.tags.some((t) => tagSlug(t) === tag));
  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="container narrow head-center">
            <Crumbs items={[{ name: "Blog", href: "/blog" }, { name: info.label, href: `/blog/tag/${tag}` }]} />
            <h1 className="page-title">{info.label}</h1>
            <p className="section-sub">{posts.length} {posts.length === 1 ? "article" : "articles"} on this topic.</p>
          </div>
        </section>
        <section className="section pt0">
          <div className="container">
            <div className="bl-grid">
              {posts.map((p) => <BlogCard key={p.slug} p={{ ...p, accent: accentFor(p.cluster) }} />)}
            </div>
          </div>
        </section>
        <CtaBand href={`/contact?from=${encodeURIComponent(`/blog/tag/${tag}`)}`} />
      </main>
    </>
  );
}
