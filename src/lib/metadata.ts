import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";

/**
 * Builds consistent per-page metadata: unique title and description,
 * canonical URL and Open Graph / Twitter cards.
 */
export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  absoluteTitle = false,
  hasOwnImage = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  /** Use the title as-is instead of applying the site title template. */
  absoluteTitle?: boolean;
  /** Set when the route has its own opengraph-image file, so the default is not added. */
  hasOwnImage?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  // Default social image. Routes with their own opengraph-image file override it.
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.name };
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      ...(hasOwnImage ? {} : { images: [image] }),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(hasOwnImage ? {} : { images: [image.url] }),
    },
  };
}
