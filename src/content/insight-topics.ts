/**
 * Asia-Pacific Technology Intelligence — the editorial taxonomy for Insights.
 *
 * Articles reference a topic with `topic: <id>` in their front matter. Topics
 * with no published content are shown as "in development", never with
 * invented content. Future content types (reports, briefs, downloadable
 * resources) use the same topics; see README → Insights.
 */
export type InsightTopic = { id: string; name: string; description: string };

export const insightTopics: InsightTopic[] = [
  {
    id: "commercialisation",
    name: "Enterprise software commercialisation",
    description: "Market entry, regional sales leadership and building a revenue engine in a new territory.",
  },
  {
    id: "partner-ecosystem",
    name: "Regional technology partner ecosystem",
    description: "How distributors, resellers, system integrators and service providers shape buying in the region.",
  },
  {
    id: "buying-behaviour",
    name: "Enterprise technology buying behaviour",
    description: "How regional enterprises evaluate, procure and adopt enterprise technology.",
  },
  {
    id: "ai-automation",
    name: "AI and automation",
    description: "Moving AI from pilots to production: platforms, applications, governance, cost and data residency.",
  },
  {
    id: "cybersecurity-digital-trust",
    name: "Cybersecurity and digital trust",
    description: "Security priorities, regulatory drivers and partner models across the region.",
  },
  {
    id: "cloud-it-operations",
    name: "Cloud infrastructure and IT operations",
    description: "Cloud-native, platform engineering, observability and IT operations adoption in regional enterprises.",
  },
  {
    id: "data-enterprise-applications",
    name: "Data and enterprise applications",
    description: "Data platforms, content, customer experience and revenue software in regional enterprises.",
  },
  {
    id: "industrial-engineering",
    name: "Industrial and engineering technology",
    description: "Industrial, engineering and energy software adoption across Asia-Pacific.",
  },
  {
    id: "country-intelligence",
    name: "Country-level market intelligence",
    description: "Commercial perspectives on individual Asia-Pacific markets, starting with Southeast Asia.",
  },
];

export function getTopic(id: string | undefined) {
  return insightTopics.find((t) => t.id === id);
}
