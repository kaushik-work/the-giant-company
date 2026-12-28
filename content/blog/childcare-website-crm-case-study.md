---
slug: childcare-website-crm-case-study
title: Childcare Website and CRM: Little Heaven Case Study
description: How we built littleheaven.in, a childcare website with 1,100+ pages, and a custom CRM that records where every enquiry came from, for a Bengaluru company.
keyword: childcare website
tags: Case study, Website, CRM
cluster: Website development
service: web-development
related: crm-for-childcare-and-home-care-businesses, export-website-rfq-case-study, custom-crm-vs-off-the-shelf-decision, how-to-choose-website-development-company-bangalore
pillar: false
date: 2026-12-29
updated: 2026-12-29
---
This case study covers the childcare website and CRM we built for Little Heaven, a parenthood company in Bengaluru that brings baby care, mother care and expert consultations to the home. The website has more than 1,100 pages in its sitemaps, and every booking form is saved to a custom CRM before the parent continues to WhatsApp.

## The problem

Parents looking for care at home compare services, prices and who covers their neighbourhood. The business also offers far more than one service, so a single "nanny agency" page would hide most of what it does. And enquiries that live only in a WhatsApp inbox are hard to follow up or count.

## The website

![Little Heaven home page with its three care groups](/projects/little-heaven/web-home.webp)

- **Three care groups** (Baby Care, Mom Care, Baby & Mom Care), with each service living on exactly one page.
- **Published prices** on packages and services.
- **Local pages** for Bengaluru areas, age-stage pages and a journal.
- **Unique title and meta description** on every package, service and guide page.
- **Sitemaps split by type**, so each group of pages can be checked separately in Search Console.

## The CRM

![CRM leads screen with sample data](/projects/little-heaven/crm-leads.webp)

The team sees each enquiry with its plan, area, start date and notes, and moves it from new to contacted, qualified, booked or lost. Reports break leads down by status, area and source, with CSV export. Plans and prices are edited in the same place and appear on the website. Screenshots here use sample data, not real parents.

## Key decisions

**Save the lead before opening WhatsApp.** WhatsApp is where parents want to talk, but the record should not depend on the message being sent.

**Count visits ourselves.** A small first-party tracker records page views in the CRM and labels them as search, social, AI assistant or direct, so the team can see which pages produce enquiries.

**Do not index everything at once.** Area and service combinations are opened to search for a chosen set of services and neighbourhoods first, because hundreds of near-identical pages can do more harm than good.

## Tech stack

Next.js 15, React, TypeScript, Tailwind CSS, MongoDB and Vercel.

## What a local service business can take from this

1. Give each service one clear page with a price.
2. Store every enquiry somewhere you can count it.
3. Record the source with the lead, so you know what is working.
4. Compare the trade-offs in [custom CRM vs off-the-shelf](/blog/custom-crm-vs-off-the-shelf-decision) before you build.

See the [Little Heaven project page](/projects/little-heaven), or our [web development](/services/web-development) and [CRM development](/services/crm-development) services.

## FAQ

### What should a childcare website include?

Each service with its own page, clear prices or starting prices, the areas you cover, how booking works and a short enquiry form.

### Do I need a CRM for a home-care business?

If enquiries arrive from more than one place or more than one person follows them up, a shared record stops leads being missed.

### Can you track leads that come from AI assistants?

Yes, when the assistant passes a referrer or a campaign tag. Visits without either are counted as direct.
