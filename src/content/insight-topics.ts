/**
 * Asia-Pacific Enterprise Technology Intelligence: the editorial taxonomy for
 * Insights.
 *
 * Articles reference a topic with `topic: <id>` in their front matter; an
 * unknown id fails the build. Areas with no published content are shown only as
 * "planned" research areas, never with invented content. Future content types
 * (reports, briefs, downloadable resources) use the same areas; see README →
 * Insights.
 */
export type InsightGroup = "technology" | "market";

export const insightGroups: { id: InsightGroup; name: string }[] = [
  { id: "market", name: "Markets and routes to revenue" },
  { id: "technology", name: "Technology areas" },
];

export type InsightTopic = { id: string; group: InsightGroup; name: string; description: string };

export const insightTopics: InsightTopic[] = [
  {
    id: "commercialisation",
    group: "market",
    name: "Market Entry & Commercialisation",
    description: "Market entry, regional sales leadership and building revenue in a new territory.",
  },
  {
    id: "enterprise-procurement",
    group: "market",
    name: "Enterprise Technology Procurement",
    description: "How regional enterprises evaluate, approve and procure complex technology.",
  },
  {
    id: "regional-demand",
    group: "market",
    name: "Regional Technology Demand",
    description: "Where demand is forming, by market and sector, and what evidence supports it.",
  },
  {
    id: "channel-distribution",
    group: "market",
    name: "Channel & Distribution Strategy",
    description: "How distributors, resellers, system integrators and service providers shape enterprise revenue.",
  },
  {
    id: "ai-automation",
    group: "technology",
    name: "Artificial Intelligence & Automation",
    description: "Moving AI from pilots to production: use cases, governance, cost and data residency.",
  },
  {
    id: "cybersecurity-digital-trust",
    group: "technology",
    name: "Cybersecurity & Digital Trust",
    description: "Security priorities, regulatory drivers and routes to market across the region.",
  },
  {
    id: "cloud-it-operations",
    group: "technology",
    name: "Cloud Infrastructure & IT Operations",
    description: "Cloud-native, platform engineering, observability and IT operations adoption.",
  },
  {
    id: "data-enterprise-applications",
    group: "technology",
    name: "Data & Enterprise Applications",
    description: "Data platforms, content, customer experience and revenue software.",
  },
  {
    id: "industrial-engineering",
    group: "technology",
    name: "Industrial & Engineering Technology",
    description: "Industrial, engineering and energy software adoption.",
  },
];

export function getTopic(id: string | undefined) {
  return insightTopics.find((t) => t.id === id);
}
