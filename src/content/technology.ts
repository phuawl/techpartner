import type { IconName } from "@/components/ui/icon";

/**
 * Areas of technology focus. These describe the categories we specialise in —
 * they are not products we currently represent or services we implement.
 */
export type TechnologyCategory = {
  id: string;
  name: string;
  icon: IconName;
  summary: string;
  areas: string[];
  buyers: string;
  howWeHelp: string;
};

export const technologyCategories: TechnologyCategory[] = [
  {
    id: "ai-infrastructure",
    name: "AI Infrastructure & LLMOps",
    icon: "brain",
    summary:
      "The platforms enterprises need to run AI in production: serving, optimising, governing and observing models at scale.",
    areas: [
      "AI infrastructure software",
      "Inference optimisation",
      "Model gateways",
      "GPU orchestration",
      "AI observability",
      "LLM evaluation and monitoring",
      "Enterprise AI deployment",
    ],
    buyers:
      "Platform and ML engineering teams at banks, telecommunications providers, digital-native companies and large enterprises moving generative AI from pilots into production, as well as GPU cloud and data centre operators.",
    howWeHelp:
      "Regional AI buyers are moving from experimentation to production and asking harder questions about cost, latency, data residency and governance. We help vendors find the teams with real production workloads, separate budgeted initiatives from exploratory interest, and position the product against hyperscaler-native alternatives.",
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity & DevSecOps",
    icon: "shield",
    summary:
      "Security for modern applications, cloud environments, identities and the software supply chain — increasingly including AI systems.",
    areas: [
      "Cloud security",
      "Application security",
      "Software supply chain security",
      "API security",
      "Identity security",
      "AI security",
    ],
    buyers:
      "CISOs, security architects and DevSecOps leads in financial services, government and government-linked organisations, telecommunications, healthcare and digital platforms — often with regulatory obligations shaping their priorities.",
    howWeHelp:
      "Security purchasing in the region is frequently shaped by regulators, auditors and incumbent partners. We help vendors understand the drivers relevant to their category in each market, reach security leaders with credible technical conversations, and build the partner relationships many security buyers expect.",
  },
  {
    id: "cloud-native",
    name: "Cloud-Native Infrastructure",
    icon: "container",
    summary:
      "Kubernetes, containers and the automation layer that runs modern applications across public, private and hybrid cloud.",
    areas: [
      "Kubernetes",
      "Container infrastructure",
      "Cloud automation",
      "Infrastructure management",
      "Hybrid and private cloud",
    ],
    buyers:
      "Infrastructure, platform and cloud engineering leaders at enterprises modernising their applications — including organisations that keep workloads on-premises or in-country for regulatory or cost reasons.",
    howWeHelp:
      "Many regional enterprises run a mix of public cloud, private cloud and on-premises infrastructure. We help vendors find where hybrid and multi-cluster complexity creates genuine demand, and engage the platform teams who own the problem.",
  },
  {
    id: "devops-platform-engineering",
    name: "DevOps & Platform Engineering",
    icon: "workflow",
    summary:
      "Tooling that helps engineering organisations ship software faster and more safely, from delivery pipelines to internal developer platforms.",
    areas: [
      "CI/CD",
      "Infrastructure as code",
      "Developer productivity",
      "Internal developer platforms",
      "Software delivery automation",
    ],
    buyers:
      "Heads of engineering, platform teams and CTOs at digital-native companies, banks building in-house engineering capability, and the regional technology hubs of multinational companies.",
    howWeHelp:
      "Developer tooling often enters through engineers and expands through platform teams before procurement is involved. We help vendors combine bottom-up adoption signals with structured enterprise selling, so regional usage turns into commercial agreements.",
  },
  {
    id: "observability",
    name: "Observability & Reliability",
    icon: "activity",
    summary:
      "Visibility into complex distributed systems — metrics, logs and traces, and the pipelines that move telemetry data.",
    areas: [
      "Application performance monitoring",
      "OpenTelemetry",
      "Distributed tracing",
      "Infrastructure monitoring",
      "Site reliability engineering",
      "Telemetry pipeline management",
    ],
    buyers:
      "SRE, operations and platform leaders at banks, e-commerce and super-app platforms, telecommunications providers and enterprises running critical digital services.",
    howWeHelp:
      "Observability decisions increasingly turn on telemetry cost, OpenTelemetry adoption and consolidation of existing tools. We help vendors find organisations where these pressures are acute, articulate migration value against incumbents, and coordinate technical evaluations that prove it.",
  },
  {
    id: "data-infrastructure",
    name: "Data Infrastructure",
    icon: "database",
    summary: "The infrastructure for moving, storing, processing and trusting enterprise data in real time.",
    areas: [
      "Data streaming",
      "Real-time analytics",
      "Data observability",
      "Database technologies",
      "Enterprise data platforms",
    ],
    buyers:
      "Chief data officers, data platform teams and enterprise architects in financial services, telecommunications, logistics, retail and the public sector.",
    howWeHelp:
      "Data platform decisions are long-lived and involve many stakeholders. We help vendors identify modernisation and real-time initiatives early, map the architects and business sponsors involved, and position the product in the context of each organisation's existing data estate.",
  },
  {
    id: "cost-optimisation",
    name: "Cloud & AI Cost Optimisation",
    icon: "gauge",
    summary: "Visibility and control over the growing cost of cloud, Kubernetes and AI infrastructure.",
    areas: [
      "FinOps",
      "Kubernetes resource optimisation",
      "Cloud cost management",
      "AI infrastructure cost optimisation",
    ],
    buyers:
      "CFOs, FinOps practitioners, cloud centres of excellence and engineering leaders at organisations with significant and growing cloud and AI spend.",
    howWeHelp:
      "Cost optimisation has a clear business case, but the buyers sit across finance and engineering. We help vendors bring both sides into the conversation, quantify value in terms each stakeholder accepts, and identify the cloud consultancies and managed service providers who influence these decisions.",
  },
];

export function technologyHref(id: string) {
  return `/technology-focus#${id}`;
}
