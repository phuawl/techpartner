import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/** Third-party origins are only allowed when the matching integration is configured. */
function analyticsOrigins() {
  const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER;
  if (provider === "plausible") {
    const src = process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_SRC || "https://plausible.io/js/script.js";
    const origin = new URL(src).origin;
    return { script: [origin], connect: [origin], img: [] as string[] };
  }
  if (provider === "ga4") {
    return {
      script: ["https://www.googletagmanager.com"],
      connect: ["https://*.google-analytics.com", "https://*.analytics.google.com", "https://www.googletagmanager.com"],
      img: ["https://*.google-analytics.com", "https://www.googletagmanager.com"],
    };
  }
  return { script: [] as string[], connect: [] as string[], img: [] as string[] };
}

function contentSecurityPolicy() {
  const a = analyticsOrigins();
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    // 'unsafe-inline' is required for Next.js inline bootstrap scripts on statically generated pages.
    "script-src": ["'self'", "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : []), ...a.script],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:", ...a.img],
    "font-src": ["'self'", "data:"],
    "connect-src": ["'self'", ...a.connect, ...(isDev ? ["ws:"] : [])],
    "frame-ancestors": ["'none'"],
    "form-action": ["'self'"],
    "base-uri": ["'self'"],
    "object-src": ["'none'"],
  };
  const policy = Object.entries(directives)
    .map(([k, v]) => `${k} ${v.join(" ")}`)
    .join("; ");
  const isHttpsSite = (process.env.NEXT_PUBLIC_SITE_URL ?? "").startsWith("https://");
  return !isDev && isHttpsSite ? `${policy}; upgrade-insecure-requests` : policy;
}

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy() },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  /** Permanent redirects from the previous ASEAN-branded URLs. */
  async redirects() {
    return [
      { source: "/asean-markets", destination: "/asia-pacific-markets", permanent: true },
      { source: "/services/asean-market-validation", destination: "/services/asia-pacific-market-validation", permanent: true },
      { source: "/services/fractional-asean-sales-leadership", destination: "/services/fractional-apac-sales-leadership", permanent: true },
      { source: "/services/asean-channel-development", destination: "/services/asia-pacific-channel-development", permanent: true },
      { source: "/services/asean-market-launch-programme", destination: "/services/apac-market-launch-programme", permanent: true },
      { source: "/insights/when-to-enter-southeast-asia", destination: "/insights/when-to-enter-asia-pacific", permanent: true },
      { source: "/insights/asean-sales-director-vs-fractional-sales-partner", destination: "/insights/apac-sales-director-vs-fractional-sales-partner", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
