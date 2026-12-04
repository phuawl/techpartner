# CrestRelay — corporate website

The corporate website for **CrestRelay** — *Enterprise Technology Commercialisation* — at <https://crestrelay.asia/>. CrestRelay is a Singapore-based specialist in enterprise technology commercialisation and revenue growth, for technology vendors entering or growing across Asia-Pacific. Initial operational focus is Singapore and Southeast Asia.

> Headline: *From complex technology to enterprise adoption across Asia-Pacific.*
> Tagline: *Your technology. Asia-Pacific. New growth.*

Brand assets, logo rules and the email signature are in [`brand/`](brand/README.md).

**Before going live, work through [`docs/LAUNCH_CHECKLIST.md`](docs/LAUNCH_CHECKLIST.md)** — it lists the remaining blockers, the leadership facts that need confirming and the credentials required.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4** and **Lucide** icons. Every page is statically prerendered; the only server code is the contact-form API route.

---

## Quick start

Requires **Node.js 20.9 or later** (developed on Node 26).

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Open <http://localhost:3000>. With no environment variables set, the site runs fully and the contact form works in **development mode**: it validates input and tells the visitor clearly that nothing was sent.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (static prerendering) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | TypeScript, no emit |
| `npm run check` | Lint, typecheck and build in sequence — run before deploying |
| `npm run generate:map` | Regenerate the Southeast Asia map assets (see [Maps](#maps)) |
| `npm run generate:brand` | Regenerate logos, favicons and social images (see [`brand/README.md`](brand/README.md)) |

---

## Project structure

```
brand/                     Brand guidelines, logo masters, concepts, email signature
content/insights/          Markdown articles (front matter + body)
docs/LAUNCH_CHECKLIST.md   Launch blockers, claims to confirm, credentials needed
public/brand/              Served brand images (email logo, app icons)
public/geo/                Generated map SVGs (dark hero base, light markets map)
scripts/generate-sea-map.mjs  Builds map assets from Natural Earth data
scripts/generate-brand.mjs    Builds every brand asset from one definition
src/
  app/                     Routes (App Router)
    page.tsx               Home
    services/              Overview, the 90-day launch programme and one folder per core service
    technology-focus/  asia-pacific-markets/  why-us/  about/  partners/
    insights/              Index + [slug] article pages
    contact/  privacy/
    api/contact/route.ts   Contact form endpoint
    sitemap.ts  robots.ts  manifest.ts  opengraph-image.tsx
    favicon.ico  icon.svg  apple-icon.png
  config/site.ts           Company details, contact & integrations
  content/                 All page copy as typed data
    navigation.ts  services.ts  launch-programme.ts  technology.ts  markets.ts
    company.ts  leadership.ts  evidence.ts  insight-topics.ts
  components/
    layout/                Header (dropdown + mobile menu), footer, logo, analytics
    brand/                 Generated logo geometry
    sections/              Reusable page sections (hero, services, FAQ, CTA, …)
    pages/service-page.tsx Shared template for the three service pages
    geo/                   Hero network map, markets map, generated coordinates
    forms/contact-form.tsx Accessible client-side form
    ui/                    Primitives (Container, Section, buttons, icons)
    seo/json-ld.tsx        Structured data renderer
  lib/                     Metadata, structured data, insights loader,
                           contact schema/options/delivery, analytics helper
```

---

## Editing content

Almost all copy lives in typed data files, so most edits do not touch components.

| To change… | Edit |
| --- | --- |
| Brand name, descriptor, tagline, positioning, location | `src/config/site.ts` |
| Logo, favicons, social images | `scripts/generate-brand.mjs`, then `npm run generate:brand` |
| Leadership experience: education, A*STAR, previous employers (roles and periods optional), verified achievements; future team members and country representatives | `src/content/leadership.ts` |
| Credibility assets: downloadable research reports, case studies, engagement reports, sample market opportunity assessments, channel assessments, commercial opportunity plans, execution dashboards (empty until genuine) | `src/content/evidence.ts`; reusable components in `src/components/credibility/` |
| Leadership name, title, LinkedIn | environment variables (see below) or `src/content/leadership.ts` |
| APAC Market Launch Programme (90-day phases, deliverables, milestones, FAQs) | `src/content/launch-programme.ts` |
| Insights research areas (Asia-Pacific Enterprise Technology Intelligence taxonomy) | `src/content/insight-topics.ts` |
| Sample Deliverables page (`/resources`): purpose, structure and value of the four resources | `src/content/resources.ts`; publish samples through `src/content/evidence.ts` |
| Navigation and primary CTA | `src/content/navigation.ts` |
| Service pages (scope, deliverables, phases, FAQs) | `src/content/services.ts` |
| Technology categories | `src/content/technology.ts` |
| Market tiers, regional commercial model, market profiles and prioritisation criteria | `src/content/markets.ts` (keep tiers in sync with `scripts/generate-apac-map.mjs`) |
| Journeys, specialisation section, Why Us differentiators, ideal vendors, process, operating model, general FAQs, partner types | `src/content/company.ts` |
| Privacy policy | `src/app/privacy/page.tsx` (update `LAST_UPDATED`) |

### Insights articles

Add a Markdown file to `content/insights/`. The file name becomes the URL slug.

```md
---
title: Article title
description: One or two sentences for search results and social cards.
excerpt: Optional shorter teaser for cards (defaults to description).
date: 2026-11-24
updated: 2026-12-10
category: Market entry
tags: [Asia-Pacific market entry, Go-to-market]
topic: commercialisation
type: article
order: 4
draft: false
---

Article body in GitHub-flavoured Markdown (headings, lists, tables, blockquotes).
```

`topic` must match an id in `src/content/insight-topics.ts` (an unknown id fails the build); the Insights page lists articles under each research area and marks empty areas "Planned". `type` can be `article` (default), `market-intelligence`, `research-report`, `country-analysis` or `brief`, and any of them can link a download with `resource: /downloads/file.pdf` (put the file in `public/downloads/`); the article page then shows a download button. Planned areas have no pages of their own, so nothing empty is published. This prepares the section for research without adding a backend.

Articles are rendered at build time with `marked`, get their own Open Graph image, `Article` structured data and a sitemap entry automatically. `order` controls listing order (lower first); `draft: true` hides an article.

**Editorial guardrails** used throughout the initial content — please keep them:

- No invented statistics, testimonials, client names, partnerships, awards or office locations.
- Leadership experience is described as individual experience, not the company's operating history or track record. The company is the primary identity; leadership appears on the About page only, and no photograph is required.
- Technology categories are areas of *focus*, not products represented or services implemented.
- Markets are *target markets*, not locations with offices or staff.
- Commercial outcomes are never guaranteed; deliverables and reporting are.

---

## Configuration

All configuration is via environment variables — see [`.env.example`](.env.example) for the full annotated list. Everything is optional; unset values are simply not displayed.

`NEXT_PUBLIC_*` variables are embedded at **build time**, so rebuild after changing them. Server variables (form delivery) are read at runtime by the API route.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for canonical tags, sitemap, Open Graph and JSON-LD. If unset, `https://crestrelay.asia` is used and the whole site is `noindex`. **Set it to `https://crestrelay.asia` in production to allow indexing** |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` keeps the site `noindex` even when `NEXT_PUBLIC_SITE_URL` is set (staging domains) |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `_PHONE`, `NEXT_PUBLIC_LINKEDIN_URL` | Public contact channels (footer, contact page, privacy page, structured data) |
| `NEXT_PUBLIC_LEADERSHIP_NAME`, `_TITLE`, `_LINKEDIN_URL` | Optional details in the About page leadership section |
| `NEXT_PUBLIC_LEGAL_NAME`, `NEXT_PUBLIC_UEN` | Footer legal line, once the company is registered |
| `NEXT_PUBLIC_SCHEDULING_URL`, `_LABEL` | Calendly / Cal.com / HubSpot Meetings link |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Email delivery for the contact form |
| `CONTACT_WEBHOOK_URL`, `CONTACT_WEBHOOK_SECRET` | Webhook delivery for CRM / automation |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` + provider settings | Plausible or GA4 |

### Contact form delivery

`POST /api/contact` validates the submission with the same rules as the browser form (`src/lib/contact.ts`), then sends it through every configured channel (`src/lib/contact-delivery.ts`):

- **Email** via the [Resend](https://resend.com) HTTP API — set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (on a domain verified with Resend). The notification is branded HTML with a plain-text alternative (`src/lib/contact-email.ts`), subject `[CrestRelay] New Website Enquiry — {Company}`, with every submitted field, a reference and the time in Singapore time. The visitor's address is set as `reply_to`.
- **Webhook** — set `CONTACT_WEBHOOK_URL` to receive a JSON `POST` (`{ type, source, reference, submittedAt, data, labels }`). Use it to create CRM records via HubSpot, Pipedrive or Salesforce workflows, or through Zapier, Make or n8n. If `CONTACT_WEBHOOK_SECRET` is set it is sent as `X-Webhook-Secret` so the receiver can verify the request.

The form asks for four things — name, work email, company and a short message. Website, job title, enquirer type, regional presence and technology category sit in a collapsed "Add context (optional)" panel.

Behaviour:

- **Nothing configured:** the API returns `503 not_configured` and nothing is sent. A local development server shows a "Development mode" notice; a production build says online enquiries are temporarily unavailable.
- **Configured:** no notice is shown. A confirmation with the reference appears only after the email provider accepts the message (if only a webhook is configured, after the webhook accepts it).
- **Delivery failed:** `502`, and the visitor is told the enquiry was not sent. Their entries stay in the form. Failures are logged with the reference and error code, without the enquiry contents.

Built-in protections: JSON-only requests, same-origin check, size limit, a hidden honeypot field, a time-to-fill check (submissions under 2.5 seconds are rejected), option allow-lists, length limits, removal of hidden control characters, strict email validation, HTML escaping, and a best-effort in-memory rate limit (5 submissions / 10 minutes / IP). Retrying one submission does not send it twice: it carries the same id, which becomes the provider's idempotency key (honoured by Resend for 24 hours). On serverless or multi-instance hosting the rate limiter is per instance; add a shared limiter (for example a Vercel Firewall rule) if spam becomes an issue.

To use a different email provider, replace `sendEmail` in `src/lib/contact-delivery.ts` — the rest of the flow is provider-agnostic.

### Analytics

Nothing loads by default. Set `NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible` with `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` (cookie-free; recommended), or `ga4` with `NEXT_PUBLIC_GA4_MEASUREMENT_ID`. The Content Security Policy adds the provider's origins automatically, and the privacy policy text adapts to the configured provider. `trackEvent()` in `src/lib/analytics.ts` is provider-agnostic; the contact form already sends a `contact_submitted` event. If you enable GA4, review consent requirements for your audiences.

### Newsletter

`NEXT_PUBLIC_NEWSLETTER_ENABLED` is reserved in `src/config/site.ts` for a future subscription module; no newsletter UI is rendered yet.

---

## Design system

- **Palette** (Tailwind tokens in `src/app/globals.css`): `midnight #0B192B`, `navy #152B42`, `teal #38BEB6`, `canvas #F6F8FA`, `ink #142332`, `ink-muted #596B7C`. `teal-ink #0F766E` is a darker teal used for text and focus rings on light backgrounds so they meet WCAG AA contrast; bright teal is reserved for dark sections and accents.
- **Typography:** Manrope (headings and body) with IBM Plex Mono for small technical labels, self-hosted through `next/font`.
- **Motifs:** fine grid backgrounds, a hub-and-spoke network map, diamond list markers, 6 px radii, 1 px borders. Dark hero and conversion sections alternate with light content sections.
- **Motion:** a short staggered entrance in heroes, route animations on the hero map and subtle hover states. All motion is disabled under `prefers-reduced-motion`.
- **Logo:** the CrestRelay "rising relay" mark and wordmark, drawn by `src/components/layout/logo.tsx` from generated geometry. Rationale, colours, spacing and minimum sizes are in [`brand/README.md`](brand/README.md). The mark has not been through a trademark search.

### Maps

The maps are drawn from [Natural Earth](https://www.naturalearthdata.com/) 1:50m boundaries (public domain) via the `world-atlas` package. `npm run generate:map` projects them (Mercator), simplifies them, and writes:

- `public/geo/sea-base-dark.svg` — the hero base map
- `public/geo/sea-markets-light.svg` — the light markets map
- `src/components/geo/sea-map-data.ts` — projected coordinates for the inline markers and labels

The geo libraries are dev dependencies only; no map code ships to the browser. Re-run the script only if you change the countries, bounds or styling in it.

---

## Accessibility, performance and SEO

- Semantic landmarks, one `h1` per page, ordered headings, skip link, visible focus rings (colour adapts to dark sections), breadcrumbs with `aria-current`.
- Desktop dropdown uses the disclosure pattern (click, hover, Escape, outside click). The mobile menu traps focus, locks scroll and returns focus on close.
- FAQs use native `<details>/<summary>`, so they work without JavaScript.
- Form: labelled fields, required-field indication, inline errors linked with `aria-describedby`, an error summary that receives focus, and live status messages.
- All pages are statically prerendered. Article pages stream their body behind `<Suspense>` so client navigation stays instant; article links prefetch their content.
- Per-page titles, descriptions, canonical URLs, Open Graph/Twitter cards and generated social images; `sitemap.xml`, `robots.txt`; JSON-LD for `ProfessionalService`, `WebSite`, `Service`, `Article`, `FAQPage` and `BreadcrumbList`.
- Security headers (CSP, HSTS, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) are set in `next.config.ts`. The CSP allows `'unsafe-inline'` scripts because statically generated Next.js pages rely on inline bootstrap scripts; moving to nonces would require dynamic rendering.

Run a Lighthouse audit against a production build (`npm run build && npm start`) rather than the dev server.

---

## Deployment

The site needs a Node.js runtime for the single API route; everything else is static.

**Vercel (simplest):** import the repository and deploy. Preview and unconfigured deployments are automatically `noindex`.

The primary domain is `crestrelay.asia`. In Vercel:

1. Settings → Domains: keep `crestrelay.asia` as the primary domain; add `www.crestrelay.asia` as a redirect to it.
2. At the DNS provider, create the records Vercel shows for any domain not yet verified.
3. Settings → Environment Variables: set `NEXT_PUBLIC_SITE_URL=https://crestrelay.asia` for Production when the site is ready to be indexed.
4. Redeploy.

**Any Node host (Render, Railway, Fly.io, a VM):**

```bash
npm ci && npm run build && npm start
```

`npm start` listens on port 3000 (override with `PORT` or `-p`). Put it behind HTTPS.

**Netlify / AWS Amplify / Cloudflare:** use the platform's Next.js adapter, which supports App Router route handlers.

A static export (`output: "export"`) is **not** used, because the contact form needs a server endpoint. If you ever need a purely static host, point the form at an external form service and remove `src/app/api`.

Before going live, complete [`docs/LAUNCH_CHECKLIST.md`](docs/LAUNCH_CHECKLIST.md) and run `npm run check`.

---

## Extending the site

The site is built around the company, not any individual, so it can grow without rebranding. Each of these is a content change or a new route; none requires changing the brand or navigation model.

| Future need | How to add it |
| --- | --- |
| Case studies, engagement reports and samples | Add entries to `src/content/evidence.ts`. Case studies and engagement reports need `clientApproved: true`; samples must set `illustrative: true` and always display "Illustrative sample — not client data". Items appear on Insights; sample kinds also appear on the launch programme page and in the matching slot on `/resources`, which shows "Sample forthcoming" until then. `PipelineDashboard` in `src/components/credibility/evidence.tsx` renders sample or approved pipeline data. Add `download: { path: "/evidence/report.pdf", format: "PDF" }` for a downloadable file and put it in `public/evidence/`; the build fails if the file is missing, so a dead link can never ship. Never invent client data |
| Employees | Append real people to `team` in `src/content/leadership.ts`; they appear on the About page |
| Country-level representatives | Append to `regionalRepresentatives` in `src/content/leadership.ts`; add a market page under `src/app/asia-pacific-markets/` if warranted |
| Technology partnerships and vendor pages | `src/content/vendors.ts` + `src/app/vendors/[slug]/page.tsx`; add a "Technology partners" item to `mainNav`. Publish only once agreements exist |
| Distribution and authorised reselling | A `/distribution` section with its own layout and a navigation entry; move "Technology partnerships and distribution" from the About page "Ambition" column to "What we do today" only when offered |
| Solutions and technical advisory | `src/app/solutions/` grouped by the existing technology category IDs |
| Proprietary software and market intelligence products | Separate route group (for example `src/app/(products)/`) with its own layout; reuse the Insights topic taxonomy |
| Newsletter, webinars and events | `NewsletterSignup` section plus `src/app/api/newsletter/route.ts`, gated by `NEXT_PUBLIC_NEWSLETTER_ENABLED` |
| Customer and partner portals | Separate route groups with their own layouts and authentication |

Navigation items support one level of children, so new sections can be added to `src/content/navigation.ts` as dropdowns. Keep new capabilities off the public site, or in the "Ambition — not currently offered" list, until they are genuinely offered.
