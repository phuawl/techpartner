import { absoluteUrl, siteConfig } from "@/config/site";
import type { Faq } from "@/content/services";

const orgId = `${siteConfig.url}/#organization`;

export function organizationSchema() {
  const sameAs = [siteConfig.contact.linkedin].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": orgId,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/brand/icon-512.png"),
    image: absoluteUrl("/opengraph-image"),
    description: siteConfig.description,
    slogan: siteConfig.positioning,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressCountry: siteConfig.location.countryCode,
    },
    areaServed: ["Singapore", "Malaysia", "Indonesia", "Thailand", "Vietnam", "Philippines"].map((name) => ({
      "@type": "Country",
      name,
    })),
    knowsAbout: [
      "Enterprise technology commercialisation in Asia-Pacific",
      "Enterprise technology market validation",
      "Enterprise software sales",
      "Fractional sales leadership",
      "Channel partner development",
      "Artificial intelligence and automation software",
      "Cybersecurity and digital trust software",
      "Cloud infrastructure and IT operations software",
      "Data and enterprise application software",
      "Industrial and engineering software",
    ],
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": orgId },
    inLanguage: "en",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    serviceType: name,
    provider: { "@id": orgId },
    areaServed: { "@type": "Place", name: "Asia-Pacific" },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleSchema({
  title,
  description,
  path,
  datePublished,
  dateModified,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: { "@id": orgId },
    publisher: { "@id": orgId },
    image: absoluteUrl(`${path}/opengraph-image`),
    inLanguage: "en",
  };
}
