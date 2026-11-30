# Asia Technology Partners — corporate website

The corporate website for **Asia Technology Partners** (company name subject to final approval; change `siteConfig.name` in `src/config/site.ts`), a Singapore-based, founder-led enterprise technology sales organisation for international infrastructure, security, data and AI software companies entering or growing across Asia-Pacific. Initial operational focus is Singapore and Southeast Asia.

> Headline: *Build your Asia-Pacific revenue engine. Before building your regional office.*
> Tagline: *Your technology. Southeast Asia. New growth.*

**Before going live, work through [`docs/LAUNCH_CHECKLIST.md`](docs/LAUNCH_CHECKLIST.md)** — it lists the remaining blockers, the founder facts that need confirming and the credentials required.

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

---

## Project structure

```
content/insights/          Markdown articles (front matter + body)
docs/LAUNCH_CHECKLIST.md   Launch blockers, claims to confirm, credentials needed
public/geo/                Generated map SVGs (dark hero base, light markets map)
scripts/generate-sea-map.mjs  Builds map assets from Natural Earth data
src/
  app/                     Routes (App Router)
    page.tsx               Home
    services/              Overview, the 90-day launch programme and one folder per core service
    technology-focus/  asia-pacific-markets/  why-us/  about/  partners/
    insights/              Index + [slug] article pages
    contact/  privacy/
    api/contact/route.ts   Contact form endpoint
    sitemap.ts  robots.ts  opengraph-image.tsx  icon.svg  apple-icon.tsx
  config/site.ts           Company details, founder profile, contact & integrations
  content/                 All page copy as typed data
    navigation.ts  services.ts  launch-programme.ts  technology.ts  markets.ts
    company.ts  founder.ts  insight-topics.ts
  components/
    layout/                Header (dropdown + mobile menu), footer, logo, analytics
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
| Company name, tagline, positioning, location | `src/config/site.ts` |
| Founder profile: education, A*STAR, previous employers (roles and periods optional), verified achievements | `src/content/founder.ts` |
| Founder name, photo, LinkedIn | environment variables (see below) or `src/content/founder.ts` |
| APAC Market Launch Programme (90-day phases, deliverables, milestones, FAQs) | `src/content/launch-programme.ts` |
| Insights topics (Asia-Pacific Technology Intelligence taxonomy) | `src/content/insight-topics.ts` |
| Navigation and primary CTA | `src/content/navigation.ts` |
| Service pages (scope, deliverables, phases, FAQs) | `src/content/services.ts` |
| Technology categories | `src/content/technology.ts` |
| Market tiers, regional commercial model, market profiles and prioritisation criteria | `src/content/markets.ts` (keep tiers in sync with `scripts/generate-apac-map.mjs`) |
| Journeys, the four advantages, boutique comparison, process, operating model, general FAQs, partner page | `src/content/company.ts` |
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

`topic` must match an id in `src/content/insight-topics.ts`; the Insights page shows each topic as "published" or "in development". `type` can be `article` (default), `report` or `brief`, and a report or brief can link a download with `resource: /downloads/file.pdf` (put the file in `public/downloads/`). This prepares the section for research reports without adding a backend.

Articles are rendered at build time with `marked`, get their own Open Graph image, `Article` structured data and a sitemap entry automatically. `order` controls listing order (lower first); `draft: true` hides an article.

**Editorial guardrails** used throughout the initial content — please keep them:

- No invented statistics, testimonials, client names, partnerships, awards or office locations.
- The founder's prior experience is described as individual experience, not the company's track record.
- Technology categories are areas of *focus*, not products represented or services implemented.
- Markets are *target markets*, not locations with offices or staff.
- Commercial outcomes are never guaranteed; deliverables and reporting are.

---

## Configuration

All configuration is via environment variables — see [`.env.example`](.env.example) for the full annotated list. Everything is optional; unset values are simply not displayed.

`NEXT_PUBLIC_*` variables are embedded at **build time**, so rebuild after changing them. Server variables (form delivery) are read at runtime by the API route.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for canonical tags, sitemap, Open Graph and JSON-LD. **Set to the custom domain in production.** If unset, the Vercel production hostname is used and the whole site is `noindex` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` keeps the site `noindex` even when `NEXT_PUBLIC_SITE_URL` is set (staging domains) |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `_PHONE`, `NEXT_PUBLIC_LINKEDIN_URL` | Public contact channels (footer, contact page, privacy page, structured data) |
| `NEXT_PUBLIC_FOUNDER_NAME`, `_ROLE`, `_PHOTO`, `_LINKEDIN_URL` | Founder section. With no photo, a credentials panel is shown instead |
| `NEXT_PUBLIC_LEGAL_NAME`, `NEXT_PUBLIC_UEN` | Footer legal line, once the company is registered |
| `NEXT_PUBLIC_SCHEDULING_URL`, `_LABEL` | Calendly / Cal.com / HubSpot Meetings link |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Email delivery for the contact form |
| `CONTACT_WEBHOOK_URL`, `CONTACT_WEBHOOK_SECRET` | Webhook delivery for CRM / automation |
| `CONTACT_DELIVERY_VERIFIED` | `true` once a real test enquiry has been received; removes the pre-launch notice |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` + provider settings | Plausible or GA4 |

### Founder photo

Place a portrait (around 800×960) at `public/images/founder.jpg` and set `NEXT_PUBLIC_FOUNDER_PHOTO=/images/founder.jpg`.

### Contact form delivery

`POST /api/contact` validates the submission with the same rules as the browser form (`src/lib/contact.ts`), then sends it through every configured channel (`src/lib/contact-delivery.ts`):

- **Email** via the [Resend](https://resend.com) HTTP API — set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (on a domain verified with Resend). The visitor's address is set as `reply_to`.
- **Webhook** — set `CONTACT_WEBHOOK_URL` to receive a JSON `POST` (`{ type, source, submittedAt, data, labels }`). Use it to create CRM records via HubSpot, Pipedrive or Salesforce workflows, or through Zapier, Make or n8n. If `CONTACT_WEBHOOK_SECRET` is set it is sent as `X-Webhook-Secret` so the receiver can verify the request.

The form asks for four things — name, work email, company and a short message. Website, job title, enquirer type, regional presence and technology category sit in a collapsed "Add context (optional)" panel.

Behaviour:

- **Nothing configured:** the API returns `503 not_configured`; the form shows an amber "Development mode — your enquiry was not sent" message (and the public contact email, if set). A notice above the form says the same before submission.
- **Delivered through at least one channel:** `200` and a success message. Success is **never** shown unless delivery was confirmed.
- **Configured but not yet verified:** messages are sent, and a "Pre-launch" notice asks visitors to use another channel if they do not hear back. Send a real test enquiry, confirm it arrives, then set `CONTACT_DELIVERY_VERIFIED=true` and redeploy.
- **All channels failed:** `502`, and the visitor is told the enquiry was not sent. Failures are logged without the enquiry contents.

Built-in protections: JSON-only requests, same-origin check, 20 KB size limit, a hidden honeypot field, a time-to-fill check (submissions under 2.5 seconds are rejected), option allow-lists, length limits and a best-effort in-memory rate limit (5 submissions / 10 minutes / IP). On serverless or multi-instance hosting the in-memory limiter is per instance; add a shared limiter (CDN/WAF rule or KV store) if spam becomes an issue.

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
- **Logo:** `src/components/layout/logo.tsx` — a Singapore hub (teal) connected to five regional nodes in an expanding fan. This is an **initial concept**, not a cleared trademark; have it reviewed before registering or using it widely.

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

To connect a custom domain on Vercel:

1. Settings → Domains → add the apex domain (e.g. `example.com`) and `www.example.com`; choose which one redirects to the other.
2. Create the DNS records Vercel shows (an `A` record for the apex, a `CNAME` for `www`) at your DNS provider and wait for verification.
3. Settings → Environment Variables → set `NEXT_PUBLIC_SITE_URL=https://example.com` (matching the primary domain) for Production.
4. Redeploy so canonical URLs, the sitemap and social previews use the new domain and indexing is enabled.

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

The architecture is intended to grow into a broader regional technology business without a redesign:

| Future module | Suggested approach |
| --- | --- |
| Technology vendor pages / authorised partner pages | `src/content/vendors.ts` + `src/app/vendors/[slug]/page.tsx`; add a "Vendors" item to `mainNav` |
| Enterprise technology solutions / discovery | `src/app/solutions/` grouped by the existing technology category IDs |
| Regional partner directory | Extend `partnerTypes` into a data file and add `src/app/partners/directory/` |
| Case studies, market reports, webinars and events | New Markdown collections alongside `content/insights/`, reusing the loader pattern in `src/lib/insights.ts` |
| Newsletter | A `NewsletterSignup` section plus `src/app/api/newsletter/route.ts`, gated by `NEXT_PUBLIC_NEWSLETTER_ENABLED` |
| Customer and partner portals, proprietary products | Separate route groups (for example `src/app/(portal)/`) with their own layouts and authentication |

Navigation items support one level of children, so new sections can be added to `src/content/navigation.ts` as dropdowns. Keep new capabilities off the public site until they are genuinely offered.
