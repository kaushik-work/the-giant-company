# SEO / GEO / AEO audit: thegaintcompany.com

**Date:** 4 Dec 2026 · **Scope:** full crawl of all 237 URLs in the live sitemap (home, 17 services, 33 city pages, 84 blog posts, 55 blog index/tag pages, 12 industries, 9 solutions, 9 projects, 6 comparisons, 4 SEO pages, contact, FAQ, process, legal) plus robots.txt, llms.txt, llms-full.txt, redirects, headers and schema.
**Not in scope / not measurable from a crawl:** Core Web Vitals field data, backlinks, indexation status and rankings. Use PageSpeed Insights and Search Console for those.
**Note:** the live site at crawl time predates the case-study commit, so the new case studies were not part of this crawl.

## Scores

| Dimension | Score | Status |
|---|---|---|
| SEO | 7 / 10 | On track |
| GEO | 6 / 10 | Needs work |
| AEO | 7 / 10 | On track |

## What is working well

- Every one of the 237 pages has a unique title, a meta description, a self-canonical, exactly one H1 and no accidental `noindex`. No duplicate titles or descriptions.
- Sitemap lists every page with `lastmod`. HTTPS with HSTS. All pages respond in under 1.5 s.
- AI crawlers are explicitly allowed in robots.txt (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, anthropic-ai, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, Bingbot).
- `llms.txt` (35 KB) and `llms-full.txt` (381 KB) exist, and every blog post is available as Markdown at `/blog/<slug>.md`.
- FAQPage schema on 157 pages, Article schema on all 84 posts, BreadcrumbList on 229 pages, Organization / ProfessionalService with logo, address and geo on every page.
- Answer-first intros and question-style headings across the blog, now keyword-aligned.

## Findings and status

| # | Finding | Evidence | Dim | Status |
|---|---|---|---|---|
| 1 | **Canonical host mismatch.** All 237 canonicals, every sitemap URL and the robots `Host`/`Sitemap` lines use `https://thegaintcompany.com`, but that host 308-redirects to `https://www.thegaintcompany.com`. Canonicals point at a URL that redirects back to the page. | `curl -I` on apex returns 308 to www | SEO | **Needs you** (Vercel dashboard, see below) |
| 2 | 87 pages had no `og:image` (city pages, services, industries, solutions, compare, projects, SEO pages, contact, Moonlight). | Page-level `openGraph` overrides dropped the file-based image | SEO | **Fixed** |
| 3 | 70 meta descriptions over 165 characters (city, service, industry pages) so Google truncates them. | Crawl | SEO | **Fixed** (trimmed on sentence boundary to about 158) |
| 4 | Service page titles up to 100 characters because the brand suffix was appended to a long `seoTitle`. | e.g. mobile app page rendered 101 characters | SEO | **Fixed** (11 titles shortened, brand suffix dropped on service and city pages) |
| 5 | 54 blog tag pages with 100-word descriptions and an average of about 366 words, most near-duplicates of the blog index. | Crawl | SEO | **Fixed** (tags with fewer than 3 posts are `noindex,follow` and left out of the sitemap, descriptions rewritten) |
| 6 | Article schema had no `image`. | Schema dump | GEO / SEO | **Fixed** |
| 7 | **No About or Team page.** `/about`, `/team`, `/about-us` all 404. Article author is the Organization, not a named person. | Crawl | GEO | **Needs you** (facts required) |
| 8 | Organization `sameAs` lists only campusgoindia.com. No LinkedIn, GitHub, Google Business Profile or similar. | Home JSON-LD | GEO | **Needs you** (URLs required) |
| 9 | Case studies and project pages have no outcome numbers or client quotes, which AI engines prefer to cite. | Content review | GEO | **Needs you** (real results required) |
| 10 | 63 pages under 400 words, mostly tag pages, industry and solution hubs and compare pages. | Crawl | SEO | Partly addressed by #5. Hubs: add content over time |
| 11 | No HowTo or Speakable schema. Voice and snippet formats beyond FAQ are unused. | Schema dump | AEO | Open, low priority |
| 12 | The same Organization graph with an OfferCatalog is emitted on every page, including blog posts. Harmless but heavy. | Schema dump | SEO | Open, low priority |

## Needs you: how to fix #1 (highest priority)

Pick one host and make everything agree.

- **Recommended:** in Vercel go to Project, Settings, Domains and make **`thegaintcompany.com` the primary domain**, with `www` redirecting to it. Every canonical, sitemap URL, `llms.txt` link and schema URL already uses the apex, so no code changes are needed.
- **Alternative:** keep `www` as primary and set the environment variable `NEXT_PUBLIC_SITE_URL=https://www.thegaintcompany.com` in Vercel, then redeploy.

After either, re-check that `curl -I` on the non-primary host returns a single 308 to the primary, and resubmit the sitemap in Search Console.

## Priority recommendations

| Priority | Item | Effort | Impact |
|---|---|---|---|
| Critical | Fix canonical host (#1) | 5 min, dashboard | High |
| High | About page with named founders and a short bio each, plus Person schema and named blog authors (#7) | 1-2 h once facts exist | High for GEO / E-E-A-T |
| High | Add real results and quotes to each case study (#9) | 1 h once facts exist | High |
| High | Complete Organization `sameAs` with every real profile (#8) | 10 min | Medium |
| Medium | Request indexing in Search Console for the renamed blog URLs, the 4 case studies and the two Bengaluru city pages | 15 min | Medium |
| Medium | Add 150-300 words of unique intro to the industry, solution and compare hubs (#10) | 2-3 h | Medium |
| Quick win | Run PageSpeed Insights on home, the app service page and one blog post, and record Core Web Vitals | 10 min | Diagnostic |
| Low | HowTo schema on process-style posts; Speakable on definition paragraphs (#11) | 1-2 h | Low |

## Fixes already made in code

Commit `a798997`: shared `OG_IMAGES` and `fitDesc` helpers; `og:image` added to all page types; description trimming; 11 shorter service titles; noindex and sitemap rules for thin tag pages; Article `image`; shorter blog index title.
Earlier in the same effort: keyword-led titles, descriptions, intros and headings on all blog posts; 12 keyword-first slugs with 301 redirects; breadcrumbs; extra FAQs for app and chatbot services; Bengaluru city pages for those two services; four case studies.
