/**
 * Central company and site configuration.
 *
 * Company details, contact channels and integration switches live here or in
 * environment variables (see `.env.example`). The founder profile lives in
 * `src/content/founder.ts`. Values that are `null` are never rendered, so
 * nothing is shown as a placeholder.
 */

export function env(name: string): string | null {
  const value = process.env[name];
  return value && value.trim().length > 0 ? value.trim() : null;
}

function stripTrailingSlash(url: string) {
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

/**
 * Canonical origin. Order of preference:
 *  1. NEXT_PUBLIC_SITE_URL (set this for the custom domain)
 *  2. Vercel's production hostname, exposed automatically at build time
 *  3. Vercel's deployment hostname (previews)
 *  4. localhost for local development
 */
function resolveSiteUrl(): { url: string; explicit: boolean } {
  const explicit = env("NEXT_PUBLIC_SITE_URL");
  if (explicit) return { url: stripTrailingSlash(explicit), explicit: true };
  const vercelProduction = env("VERCEL_PROJECT_PRODUCTION_URL");
  if (vercelProduction) return { url: `https://${vercelProduction}`, explicit: false };
  const vercelDeployment = env("VERCEL_URL");
  if (vercelDeployment) return { url: `https://${vercelDeployment}`, explicit: false };
  return { url: "http://localhost:3000", explicit: false };
}

const site = resolveSiteUrl();

/**
 * Search indexing is only allowed once a canonical URL has been set explicitly
 * and NEXT_PUBLIC_ALLOW_INDEXING is not "false". Unconfigured deployments
 * (such as *.vercel.app previews) are kept out of search results.
 */
export const indexingAllowed = site.explicit && env("NEXT_PUBLIC_ALLOW_INDEXING") !== "false";

export const siteConfig = {
  /**
   * Company name — subject to final approval. Change it here (and the short
   * name) and it updates across the site, metadata, structured data and
   * social images. The logo sets the first word in bold.
   */
  name: "Asia Technology Partners",
  shortName: "Asia Tech Partners",
  /** Brand tagline, used in the footer, final call to action and social images. */
  tagline: "Your technology. Asia-Pacific. New growth.",
  /** Primary positioning line, used in metadata and structured data. */
  positioning:
    "A Singapore-based, specialist enterprise technology sales organisation for international infrastructure software vendors expanding across Asia-Pacific.",
  description:
    "Asia Technology Partners is a Singapore-based, founder-led enterprise technology commercialisation partner. We help global cybersecurity, cloud infrastructure, DevOps and AI software companies enter new markets, win enterprise customers and build sales channels across Asia-Pacific, starting with Southeast Asia.",
  url: site.url,
  locale: "en_SG",

  location: {
    city: "Singapore",
    country: "Singapore",
    countryCode: "SG",
    /** Shown in the footer and contact page. No street address is published. */
    display: "Based in Singapore",
  },

  /** Public contact channels. Any value left null is simply not displayed. */
  contact: {
    email: env("NEXT_PUBLIC_CONTACT_EMAIL"),
    phone: env("NEXT_PUBLIC_CONTACT_PHONE"),
    linkedin: env("NEXT_PUBLIC_LINKEDIN_URL"),
    /** Used in "What happens next" copy on the contact page. */
    responseTime: env("NEXT_PUBLIC_RESPONSE_TIME") ?? "within two business days",
  },

  /** Optional legal details for the footer. Do not fill these in until registered. */
  legal: {
    registeredName: env("NEXT_PUBLIC_LEGAL_NAME"),
    registrationNumber: env("NEXT_PUBLIC_UEN"),
  },
} as const;

/**
 * Third-party integrations. All are disabled unless their environment
 * variables are present, so the site runs with zero external services.
 */
export const integrations = {
  scheduling: {
    /** e.g. a Calendly, Cal.com or HubSpot Meetings booking page URL. */
    url: env("NEXT_PUBLIC_SCHEDULING_URL"),
    label: env("NEXT_PUBLIC_SCHEDULING_LABEL") ?? "Choose a time in the calendar",
  },
  analytics: {
    /** "plausible" | "ga4" | null */
    provider: env("NEXT_PUBLIC_ANALYTICS_PROVIDER") as "plausible" | "ga4" | null,
    plausibleDomain: env("NEXT_PUBLIC_PLAUSIBLE_DOMAIN"),
    plausibleScriptSrc: env("NEXT_PUBLIC_PLAUSIBLE_SCRIPT_SRC") ?? "https://plausible.io/js/script.js",
    ga4MeasurementId: env("NEXT_PUBLIC_GA4_MEASUREMENT_ID"),
  },
  newsletter: {
    /** Reserved for a future subscription module; nothing renders yet. */
    enabled: env("NEXT_PUBLIC_NEWSLETTER_ENABLED") === "true",
  },
} as const;

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
