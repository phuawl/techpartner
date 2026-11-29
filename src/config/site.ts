/**
 * Central company and site configuration.
 *
 * Everything a non-developer is likely to change — company details, founder
 * profile, contact channels and integration switches — lives here or in
 * environment variables (see `.env.example`). Values that are `null` are not
 * rendered anywhere on the site, so nothing is ever shown as a placeholder.
 */

function env(name: string): string | null {
  const value = process.env[name];
  return value && value.trim().length > 0 ? value.trim() : null;
}

function stripTrailingSlash(url: string) {
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

export const siteConfig = {
  name: "ASEAN Technology Partners",
  shortName: "ASEAN Tech Partners",
  /** Primary positioning line, used in the footer, metadata and structured data. */
  positioning: "Your outsourced ASEAN revenue organisation for enterprise technology.",
  description:
    "ASEAN Technology Partners is a Singapore-based commercial expansion partner for international enterprise technology companies. We help vendors enter Southeast Asia, build enterprise pipeline, close regional business and develop channel partners.",
  /** Canonical origin used for metadata, sitemap and structured data. */
  url: stripTrailingSlash(env("NEXT_PUBLIC_SITE_URL") ?? "http://localhost:3000"),
  locale: "en_SG",
  foundingLocation: "Singapore",

  location: {
    city: "Singapore",
    country: "Singapore",
    countryCode: "SG",
    /** Shown in the footer and contact page. No street address is published. */
    display: "Headquartered in Singapore",
  },

  /**
   * Founder profile. Leave `name` as null to render the founder section
   * without a personal name. Set `photo` to a path under /public (for example
   * "/images/founder.jpg") to show a professional photograph.
   */
  founder: {
    name: env("NEXT_PUBLIC_FOUNDER_NAME"),
    role: env("NEXT_PUBLIC_FOUNDER_ROLE") ?? "Founder",
    photo: env("NEXT_PUBLIC_FOUNDER_PHOTO"),
    linkedin: env("NEXT_PUBLIC_FOUNDER_LINKEDIN_URL"),
    credentials: [
      {
        label: "Education",
        value: "Electrical Engineering degree, National University of Singapore",
      },
      { label: "Engineering", value: "Former software engineer" },
      {
        label: "Commercial",
        value: "Approximately 14 years in enterprise technology sales",
      },
      {
        label: "Domains",
        value: "Enterprise software, industrial software, open-source technology and cloud infrastructure",
      },
    ],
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
    label: env("NEXT_PUBLIC_SCHEDULING_LABEL") ?? "Choose a time",
  },
  analytics: {
    /** "plausible" | "ga4" | null */
    provider: env("NEXT_PUBLIC_ANALYTICS_PROVIDER") as "plausible" | "ga4" | null,
    plausibleDomain: env("NEXT_PUBLIC_PLAUSIBLE_DOMAIN"),
    plausibleScriptSrc: env("NEXT_PUBLIC_PLAUSIBLE_SCRIPT_SRC") ?? "https://plausible.io/js/script.js",
    ga4MeasurementId: env("NEXT_PUBLIC_GA4_MEASUREMENT_ID"),
  },
  newsletter: {
    enabled: env("NEXT_PUBLIC_NEWSLETTER_ENABLED") === "true",
  },
} as const;

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
