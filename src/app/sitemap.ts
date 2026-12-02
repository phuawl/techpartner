import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { services, serviceHref } from "@/content/services";
import { getAllArticles } from "@/lib/insights";
import { launchProgramme } from "@/content/launch-programme";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/technology-focus", priority: 0.8 },
    { path: "/asia-pacific-markets", priority: 0.8 },
    { path: "/why-us", priority: 0.7 },
    { path: "/resources", priority: 0.7 },
    { path: "/insights", priority: 0.7 },
    { path: "/about", priority: 0.7 },
    { path: "/partners", priority: 0.5 },
    { path: "/contact", priority: 0.8 },
    { path: "/privacy", priority: 0.2 },
  ];

  return [
    ...staticPages.map((p) => ({ url: absoluteUrl(p.path), priority: p.priority })),
    { url: absoluteUrl(launchProgramme.href), priority: 0.9 },
    ...services.map((s) => ({ url: absoluteUrl(serviceHref(s.slug)), priority: s.flagship ? 0.9 : 0.8 })),
    ...getAllArticles().map((a) => ({
      url: absoluteUrl(`/insights/${a.slug}`),
      lastModified: a.updated ?? a.date,
      priority: 0.6,
    })),
  ];
}
