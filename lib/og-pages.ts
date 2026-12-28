// Every page that has a generated share image: path, headline and label.
import { allServices } from "./services";
import { disciplines } from "./seo-disciplines";
import { projects } from "./projects";
import { cityPagesFor, comparisons, industries, industryHubs, industryPairs, problems } from "./seo";
import { getService } from "./services";

export type OgPage = { path: string; title: string; label: string };

const page = (path: string, title: string, label: string): OgPage => ({ path, title, label });
const industryName = (slug: string) => industries.find((i) => i.slug === slug)?.name ?? slug;

export const ogPages = (): OgPage[] => [
  page("/", "Software that automates your business", "Bengaluru"),
  page("/pricing", "Website, CRM and automation cost in Bangalore", "Pricing"),
  page("/services", "Software, CRM, website and automation services", "Services"),
  page("/projects", "Projects we have shipped", "Our work"),
  page("/blog", "Guides on software, CRM and websites", "Blog"),
  page("/faq", "Questions, answered", "FAQ"),
  page("/process", "How we build", "Process"),
  page("/about", "A Bengaluru software studio", "About"),
  page("/contact", "Start a project with us", "Contact"),
  page("/moonlight", "Moonlight, an AI trip planner", "Product"),
  page("/seo", "SEO, AEO and GEO packages", "SEO"),
  page("/solutions", "Problems we fix with software", "Solutions"),
  page("/compare", "Compare your options", "Compare"),
  page("/industries", "Software by industry", "Industries"),
  page("/locations", "Where we work", "Locations"),
  page("/privacy-policy", "Privacy policy", "Legal"),
  page("/terms-and-conditions", "Terms and conditions", "Legal"),
  ...allServices.map((s) => page(`/services/${s.slug}`, s.title, "Service")),
  ...allServices.flatMap((s) => cityPagesFor(s.slug).map((c) => page(`/services/${s.slug}/${c.slug}`, `${s.title} in ${c.name}`, "Service"))),
  ...problems.map((p) => page(`/solutions/${p.slug}`, p.h1, "Solution")),
  ...comparisons.map((c) => page(`/compare/${c.slug}`, c.title, "Compare")),
  ...disciplines.map((d) => page(`/seo/${d.slug}`, d.title, "SEO")),
  ...projects.map((p) => page(`/projects/${p.slug}`, `${p.name}: ${p.industry}`, "Case study")),
  ...industryHubs.map((i) => page(`/industries/${i}`, `Software for ${industryName(i)}`, "Industry")),
  ...industryPairs.map((p) => page(`/industries/${p.industry}/${p.service}`, `${getService(p.service)?.title ?? p.service} for ${industryName(p.industry)}`, "Industry")),
];
