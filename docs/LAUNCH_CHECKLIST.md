# Launch checklist

Status of the site against launch requirements, and the facts and credentials that still need to come from the leadership. Update this file as items are resolved.

## 1. Blockers — must be done before public launch

| # | Item | Where | Status |
| --- | --- | --- | --- |
| 1 | **Set the canonical domain.** Add `NEXT_PUBLIC_SITE_URL=https://<your-domain>` in Vercel (Production), then redeploy. Until this is set, the site is automatically `noindex` and canonical URLs fall back to the Vercel hostname. | Vercel → Settings → Environment Variables | Not set (live site currently publishes `http://localhost:3000` canonicals — fixed in code, needs redeploy) |
| 2 | **Connect the custom domain** and make it the primary domain; redirect `www` ↔ apex as preferred. | Vercel → Settings → Domains; DNS provider | Not done |
| 3 | **Configure contact delivery** (Resend and/or webhook), send a real test enquiry, confirm receipt, then set `CONTACT_DELIVERY_VERIFIED=true` and redeploy. The visible "Development mode" / "Pre-launch" notice disappears only after this. | Vercel env vars | Not configured |
| 4 | **Add a public contact email** (`NEXT_PUBLIC_CONTACT_EMAIL`) on the company domain, and the company LinkedIn page if one exists. Without an email, visitors have no fallback if the form fails. | Vercel env vars | Not set |
| 5 | **Review the privacy policy** against actual data handling (email provider, CRM, analytics) and confirm who acts as data protection contact. Update `LAST_UPDATED`. | `src/app/privacy/page.tsx` | Template text — needs review |
| 6 | **Confirm the leadership facts below** (section 3). | `src/content/leadership.ts` | Awaiting confirmation |
| 7 | **Approve the company name.** The site uses "Asia Technology Partners" provisionally. Check availability (ACRA name search, domain, trademark) before launch; the name changes in one place (`siteConfig.name`). Old ASEAN-branded URLs (pages and the two earlier article URLs) redirect permanently to the new ones. | `src/config/site.ts` | Pending approval |

## 2. Recommended before launch

- **Leadership name and LinkedIn** (optional) — `NEXT_PUBLIC_LEADERSHIP_NAME`, `NEXT_PUBLIC_LEADERSHIP_TITLE`, `NEXT_PUBLIC_LEADERSHIP_LINKEDIN_URL`. The About page shows a complete leadership section without them; no photograph is needed.
- **Scheduling link** — `NEXT_PUBLIC_SCHEDULING_URL` (Calendly, Cal.com or HubSpot Meetings). Adds "pick a time" buttons to the contact page.
- **Analytics** — `NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible` plus domain (cookie-free; no consent banner needed in most cases).
- **Logo** — the mark is an initial concept. Have it checked before trademark registration or print use.
- **Social preview check** — after the domain is live, paste URLs into LinkedIn's Post Inspector to refresh cached previews.

## 3. Claims that need the leadership's confirmation

The site states only what was supplied in the briefs. Please confirm each, or tell us what to change.

| Claim | Where it appears | Notes |
| --- | --- | --- |
| Electrical Engineering degree, National University of Singapore | About | Wording avoids naming the degree level |
| Former software engineer at A*STAR | About | |
| Approximately 14 years in enterprise technology sales | About (leadership section) only | Stated as leadership background, explicitly not the company's operating history |
| Previous employers: AspenTech, Autonomy, CallidusCloud, Oracle, Sitecore, SUSE | About | Shown alphabetically as text only, with a disclaimer that they are not clients or partners. Add roles and periods in `founder.ts` to turn the list into a dated timeline |
| Career order: education → A*STAR → enterprise sales | Not shown as a timeline | Assumed from the brief; confirm if a dated timeline is added |
| Experience of "long, multi-stakeholder cycles with technical evaluations and formal procurement" | About | General description of enterprise sales at these vendors; confirm it is accurate |
| New positioning: "specialist enterprise technology commercialisation and revenue growth"; headline "From complex technology to enterprise adoption across Asia-Pacific" | Home, metadata, social images | The site avoids calling the business a registered company in its self-description |
| Seven differentiators with stated methods and deliverables | Why Us, Home (four of them) | Confirm each method and deliverable is something you will actually do and produce |
| Four resources on `/resources`, each marked "Sample forthcoming" | Sample Deliverables | Confirm the structures; add samples only when they genuinely exist (labelled illustrative if not client work) |
| Programme deliverables now include readiness assessment, use-case prioritisation, demand validation, partner portfolio alignment and investment recommendations | Launch Programme | Confirm they are achievable within 90 days at your capacity |
| Technology focus: five pillars (AI and automation; cybersecurity and digital trust; cloud infrastructure and IT operations; data and enterprise applications; industrial and engineering technology) | Home, Technology Focus, About, Why Us | Presented as areas of commercial focus only, with an explicit statement that no vendor relationships, authorised portfolios, implementation, engineering, hardware or managed services are offered. Confirm you are comfortable commercialising across all five |
| Geographic coverage: initial focus Singapore, Malaysia, Indonesia, Thailand, Vietnam, Philippines; selective Australia, New Zealand, India, Hong Kong, Taiwan; Japan and South Korea as potential partner-led markets | Home, Markets, FAQs, hero map | Described as target markets only; the site states no offices, staff, relationships or implementation partners outside Singapore. Confirm that the leadership is willing to take selective opportunities in the five selective markets |
| "Singapore-based" / "Based in Singapore" | Hero, footer, contact, structured data | The site deliberately does **not** claim registration, a registered office or a UEN. Add `NEXT_PUBLIC_LEGAL_NAME` and `NEXT_PUBLIC_UEN` only after incorporation |
| "We do not represent directly competing products at the same time" | Why Us, service FAQs, advantages | Business policy statement — confirm you will operate this way |
| "We reply within two business days" | Contact page | Configurable via `NEXT_PUBLIC_RESPONSE_TIME` |
| Engagement structures (fixed-scope project, monthly retainer, optional performance-linked component, minimum initial term) | Service pages, FAQs | No prices are published; confirm the structures |
| Indicative phase timings (e.g. validation in ~8 weeks, 90-day launch programme) | Service pages, Launch Programme | Labelled as indicative/illustrative |

Claims that are **not** made anywhere on the site: client names, testimonials, case studies (none are published, and the Sample Deliverables page marks samples as forthcoming), employees or management teams beyond the leadership described, revenue or pipeline figures, partner or distribution agreements, offices outside Singapore, staff beyond the founder, awards or accreditations.

## 3b. Credibility assets

`src/content/evidence.ts` is empty by design. Add genuine research reports, approved case studies or clearly labelled samples when they exist; no section appears until then. Downloads go in `public/evidence/` and the build fails if a linked file is missing. The same check applies to Insights articles with a `resource:` download.

## 3c. Checks after the specialist repositioning (2 December 2026)

- Lint, TypeScript and production build pass.
- Crawl of all 18 sitemap pages on the development server: no broken links or anchors; one `h1` per page, titles ≤ 70 and descriptions ≤ 165 characters.
- No horizontal overflow at 375 px on the pages sampled (home, services, channel development, launch programme, why us, resources, insights, partners, about); the desktop navigation, now including Resources, fits on one line at 1280 px.
- Contact form submitted locally in development mode: it states that the message was not sent.
- Lighthouse was not re-run for this change; the figures below predate it.

## 4. Verified in the pre-launch QA review (30 November 2026)

- Lint, TypeScript and a production build pass; all pages are statically prerendered except `/api/contact`.
- Crawl of all 17 sitemap pages: no broken links or anchors. Old ASEAN-branded URLs (five pages, two articles) redirect permanently; the sitemap lists only current URLs.
- Metadata with a production-style site URL: unique titles and descriptions on every page (titles ≤ 70 characters, descriptions ≤ 165), correct canonical URLs, Open Graph and Twitter tags, valid JSON-LD, robots and sitemap pointing at the configured domain.
- Layouts at 375, 768 and 1440 px: no horizontal overflow on any page; the desktop navigation fits on one line.
- Lighthouse on all 17 pages (mobile): accessibility 100, best practices 100, SEO 100, performance 94–98. Article pages show a layout shift of 0.09 (inside the 0.1 "good" threshold).
- Contact: validation, error summary focus, honeypot, time-to-fill check, same-origin check and rate limit (429 after five submissions in ten minutes) all behave; a valid submission reaches the webhook with its secret header; the scheduling button and contact email appear only when configured; the "Development mode" / "Pre-launch" notice shows until delivery is verified.
- Security headers (CSP, HSTS, frame, referrer, permissions) present; pages cannot be framed.
- Content review: removed repeated and defensive wording, claims that implied a customer history ("many vendors…", "in our experience"), and any statement about staff or offices that cannot be verified. Privacy policy no longer implies a data protection officer or CRM, discloses the scheduling provider when configured, and shows the legal entity once `NEXT_PUBLIC_LEGAL_NAME` is set.

Not testable locally: real email delivery through Resend, the real booking link, and production DNS.

## 5. Credentials and values needed from you

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production domain, e.g. `https://asiatechpartners.com` |
| `RESEND_API_KEY` | Resend API key (Sending access) |
| `CONTACT_FROM_EMAIL` | Sender on a Resend-verified domain, e.g. `Website <website@yourdomain.com>` |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries |
| `CONTACT_WEBHOOK_URL` / `CONTACT_WEBHOOK_SECRET` | Optional CRM or automation webhook |
| `CONTACT_DELIVERY_VERIFIED` | Set to `true` only after a successful end-to-end test |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL` | Public contact channels |
| `NEXT_PUBLIC_LEADERSHIP_NAME`, `NEXT_PUBLIC_LEADERSHIP_TITLE`, `NEXT_PUBLIC_LEADERSHIP_LINKEDIN_URL` | Optional About page details |
| `NEXT_PUBLIC_SCHEDULING_URL` | Booking link |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER`, `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Analytics |
