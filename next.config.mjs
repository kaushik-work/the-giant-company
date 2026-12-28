import { readFileSync } from "node:fs";

const allow = JSON.parse(readFileSync(new URL("./lib/seo-allow.json", import.meta.url), "utf8"));

/** @type {import("next").NextConfig} */
const nextConfig = {
  async redirects() {
    const r = [{ source: "/projects/moonlight-ai", destination: "/moonlight", permanent: true }];
    // Blog posts renamed so the URL carries the target keyword (keep old links and rankings alive).
    const renamed = {"ai-chatbot-lead-capture-without-annoying-visitors": "ai-chatbot-for-lead-generation-without-annoying-visitors", "ai-coding-dos-and-donts": "ai-coding-best-practices", "can-ai-build-my-whole-app": "build-app-with-ai", "chatbot-leads-to-crm-handoff": "chatbot-lead-capture-to-crm", "how-fast-reply-to-a-lead": "lead-response-time", "how-we-built-moonlight-ai-trip-planner": "moonlight-ai-trip-planner-chatbot", "migrate-no-code-prototype-to-custom-code": "no-code-to-code-migration", "rescuing-an-ai-built-mvp": "fix-ai-generated-app", "reviewing-ai-written-code-checklist": "review-ai-generated-code", "route-whatsapp-enquiries-to-salesperson": "whatsapp-lead-routing", "website-migration-without-losing-rankings": "website-migration-seo", "when-no-code-stops-working": "no-code-limitations"};
    for (const [from, to] of Object.entries(renamed)) {
      r.push({ source: `/blog/${from}.md`, destination: `/blog/${to}.md`, permanent: true });
      r.push({ source: `/blog/${from}`, destination: `/blog/${to}`, permanent: true });
      r.push({ source: `/blog-cover/${from}`, destination: `/blog-cover/${to}`, permanent: true });
      // Sub-resources of the old URL (e.g. /opengraph-image) that Google still has in its index.
      r.push({ source: `/blog/${from}/:path+`, destination: `/blog/${to}/:path+`, permanent: true });
    }
    // Old favicon path that Google still requests; the file-based icon is served at /icon.png.
    r.push({ source: "/icon", destination: "/icon.png", permanent: true });
    // Pages we no longer publish (no search demand) go to the closest strong page.
    for (const s of allow.allServices) {
      if (!allow.cityServices.includes(s)) r.push({ source: `/services/${s}/:city`, destination: `/services/${s}`, permanent: true });
    }
    for (const s of allow.cityServices) r.push({ source: `/services/${s}/visakhapatnam`, destination: `/services/${s}`, permanent: true });
    const hubs = new Set(allow.industryPairs.map((p) => p.industry));
    for (const i of allow.allIndustries) {
      for (const s of allow.allServices) {
        if (!allow.industryPairs.some((p) => p.industry === i && p.service === s)) {
          r.push({ source: `/industries/${i}/${s}`, destination: hubs.has(i) ? `/industries/${i}` : `/services/${s}`, permanent: true });
        }
      }
      if (!hubs.has(i)) r.push({ source: `/industries/${i}`, destination: "/industries", permanent: true });
    }
    return r;
  },
  async headers() {
    // Generated images are resources, not pages. Google discovers them via og:image and lists them in the
    // Page indexing report as "crawled - currently not indexed", so mark them noindex on purpose.
    // (Markdown copies at /blog/<slug>.md already send this header from their route.)
    const noindex = [{ key: "X-Robots-Tag", value: "noindex" }];
    return [
      { source: "/blog-cover/:path*", headers: noindex },
      { source: "/opengraph-image", headers: noindex },
      { source: "/og/:path*", headers: noindex },
      { source: "/:path*/opengraph-image", headers: noindex },
    ];
  },
  async rewrites() {
    // Markdown copy of every blog post at /blog/<slug>.md, for AI tools.
    return [{ source: "/blog/:slug.md", destination: "/md/blog/:slug" }];
  },
};
export default nextConfig;
