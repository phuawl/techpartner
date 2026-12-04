/**
 * Central company and site configuration.
 *
 * Company details, contact channels and integration switches live here or in
 * environment variables (see `.env.example`). Leadership details live in
 * `src/content/leadership.ts`. Values that are `null` are never rendered, so
 * nothing is shown as a placeholder.
 */

export function env(name: string): string | null {
  const value = process.env[name];
  return value && value.trim().length > 0 ? value.trim() : null;
}

function stripTrailingSlash(url: string) {
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

/** The primary public website. */
const PRIMARY_URL = "https://crestrelay.asia";

/**
 * Canonical origin: NEXT_PUBLIC_SITE_URL when set, otherwise the primary
 * domain, so canonical links, the sitemap and social metadata never point at a
 * deployment or local hostname.
 */
function resolveSiteUrl(): { url: string; explicit: boolean } {
  const explicit = env("NEXT_PUBLIC_SITE_URL");
  if (explicit) return { url: stripTrailingSlash(explicit), explicit: true };
  return { url: PRIMARY_URL, explicit: false };
}

const site = resolveSiteUrl();

/**
 * Search indexing is only allowed once NEXT_PUBLIC_SITE_URL has been set
 * explicitly and NEXT_PUBLIC_ALLOW_INDEXING is not "false". Unconfigured
 * deployments (including previews) are kept out of search results.
 */
export const indexingAllowed = site.explicit && env("NEXT_PUBLIC_ALLOW_INDEXING") !== "false";

export const siteConfig = {
  /**
   * Brand name, written exactly "CrestRelay". The logo artwork is generated
   * separately: see `brand/README.md`.
   */
  name: "CrestRelay",
  /** Corporate descriptor, shown with the logo and in page titles. */
  descriptor: "Enterprise Technology Commercialisation",
  /** Brand tagline, used in the footer, final call to action and social images. */
  tagline: "Your technology. Asia-Pacific. New growth.",
  /** Primary positioning line, used in metadata and structured data. */
  positioning: "Specialist enterprise technology commercialisation and revenue growth across Asia-Pacific.",
  description:
    "CrestRelay is a Singapore-based specialist in enterprise technology commercialisation and revenue growth, supporting innovative technology vendors with market validation, enterprise sales and channel development across Asia-Pacific.",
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
