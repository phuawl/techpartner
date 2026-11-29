import type { MetadataRoute } from "next";
import { absoluteUrl, indexingAllowed } from "@/config/site";

/**
 * Crawling is allowed only when NEXT_PUBLIC_SITE_URL is set explicitly and
 * NEXT_PUBLIC_ALLOW_INDEXING is not "false" (see src/config/site.ts).
 */
export default function robots(): MetadataRoute.Robots {
  const allow = indexingAllowed;
  return {
    rules: allow ? { userAgent: "*", allow: "/", disallow: "/api/" } : { userAgent: "*", disallow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
