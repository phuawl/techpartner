import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

/**
 * Set NEXT_PUBLIC_ALLOW_INDEXING=false on preview or staging deployments to
 * keep them out of search results.
 */
export default function robots(): MetadataRoute.Robots {
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";
  return {
    rules: allow ? { userAgent: "*", allow: "/", disallow: "/api/" } : { userAgent: "*", disallow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
