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
    description: "How regional enterprises evaluate, procure and adopt infrastructure software.",
  },
  {
    id: "ai-infrastructure",
    name: "Asia-Pacific AI infrastructure market",
    description: "Moving AI from pilots to production: platforms, cost, governance and data residency.",
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity software market",
    description: "Security priorities, regulatory drivers and partner models across the region.",
  },
  {
    id: "cloud-native-devops",
    name: "Cloud-native and DevOps adoption",
    description: "Kubernetes, platform engineering and software delivery practices in regional enterprises.",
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
