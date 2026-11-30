import type { IconName } from "@/components/ui/icon";

/**
 * Technology focus: five pillars of COMMERCIAL focus.
 *
 * These describe the kinds of enterprise technology we are positioned to
 * commercialise in Asia-Pacific. They are not vendor relationships, authorised
 * product portfolios or implementation, engineering, hardware distribution or
 * managed-service offerings. Do not add a pillar or subcategory implying any
 * of those.
 */
export type TechnologyPillar = {
  id: string;
  name: string;
  icon: IconName;
  summary: string;
  /** Subcategories shown on the Technology Focus page (first few on the homepage). */
  areas: string[];
  buyers: string;
  howWeHelp: string;
};

export const technologyPositioning = {
  statement:
    "Commercially proven, differentiated enterprise technology: sophisticated products, technical buyers and complex, multi-stakeholder sales cycles.",
  criteria: [
    "A commercially proven product with reference customers in its home market",
    "Genuinely differentiated technology, not a commodity",
    "Technical and business buyers involved in considered evaluations",
    "A sales cycle complex enough to need dedicated enterprise selling",
  ],
  scope:
    "These are areas of commercial focus. They do not describe vendor relationships or authorised product portfolios, and we do not provide technical implementation, engineering services, hardware distribution or managed services. Our role is market validation, commercial representation, enterprise sales execution, demand generation and channel development.",
};

export const technologyPillars: TechnologyPillar[] = [
  {
    id: "ai-automation",
    name: "Artificial Intelligence & Automation",
    icon: "brain",
    summary:
      "Software that puts AI into production and automates enterprise work — from the platforms that serve and govern models to the applications that use them.",
    areas: [
      "AI infrastructure and LLMOps",
      "Inference optimisation and GPU orchestration",
      "AI agents and agentic workflows",
      "Enterprise AI applications",
      "Intelligent document processing",
      "Enterprise search and knowledge management",
      "Business process automation",
      "AI governance",
    ],
    buyers:
      "Platform and ML engineering teams, CIOs, heads of data and business-process owners at banks, telecommunications providers, digital-native companies and large enterprises moving AI from pilots into production.",
    howWeHelp:
      "Regional AI buyers are moving from experimentation to production and asking harder questions about cost, accuracy, governance and data residency. We help vendors find teams with real production use cases and budgets, separate funded initiatives from exploratory interest, and position against hyperscaler-native alternatives.",
  },
  {
    id: "cybersecurity-digital-trust",
    name: "Cybersecurity & Digital Trust",
    icon: "shield",
    summary:
      "Security and trust for modern applications, cloud environments, identities, data and operational technology — increasingly including AI systems.",
    areas: [
      "Cloud security",
      "DevSecOps",
      "Application and API security",
      "Identity security",
      "AI security",
      "Data protection",
      "Software supply chain security",
      "OT cybersecurity",
    ],
    buyers:
      "CISOs, security architects, DevSecOps leads and OT security owners in financial services, government and government-linked organisations, telecommunications, healthcare, energy and manufacturing — often with regulatory obligations shaping their priorities.",
    howWeHelp:
      "Security purchasing in the region is frequently shaped by regulators, auditors and incumbent partners. We help vendors understand the drivers relevant to their category in each market, reach security leaders with credible technical conversations, and build the partner relationships many security buyers expect.",
  },
  {
    id: "cloud-it-operations",
    name: "Cloud Infrastructure & IT Operations",
    icon: "container",
    summary:
      "The platforms and tooling that run, monitor, secure, cost-manage and recover modern IT estates — from Kubernetes to endpoint and service management.",
    areas: [
      "Cloud-native infrastructure",
      "Kubernetes and container technologies",
      "DevOps and platform engineering",
      "Observability and reliability",
      "Cloud and AI cost optimisation",
      "Endpoint management",
      "IT service and asset management",
      "AIOps and IT automation",
      "Backup and disaster recovery",
    ],
    buyers:
      "Infrastructure, platform, SRE and IT operations leaders, CTOs and FinOps owners at enterprises modernising their applications — including organisations that keep workloads on-premises or in-country for regulatory or cost reasons.",
    howWeHelp:
      "Many regional enterprises run a mix of public cloud, private cloud and on-premises infrastructure, so operations tooling decisions are rarely simple. We help vendors find where complexity, cost or reliability pressure is acute, engage the platform and operations teams who own the problem, and express value in terms both engineering and finance accept.",
  },
  {
    id: "data-enterprise-applications",
    name: "Data & Enterprise Applications",
    icon: "database",
    summary:
      "Differentiated software for data, content, customer engagement and revenue — sold to business and technology stakeholders together.",
    areas: [
      "Data infrastructure and analytics",
      "Data streaming and observability",
      "Data governance",
      "Enterprise SaaS",
      "Enterprise content management",
      "Digital experience platforms",
      "Customer experience software",
      "Sales and revenue intelligence",
      "Specialised vertical enterprise applications",
    ],
    buyers:
      "Chief data officers, data platform teams, enterprise architects, and heads of marketing, customer experience, sales operations and business lines in financial services, telecommunications, retail, logistics and the public sector.",
    howWeHelp:
      "These purchases involve many stakeholders and long-lived platform decisions. We help vendors identify modernisation initiatives early, map the architects and business sponsors involved, and position the product in the context of each organisation's existing data and application estate.",
  },
  {
    id: "industrial-engineering",
    name: "Industrial & Engineering Technology",
    icon: "factory",
    summary:
      "Software for engineering, industrial operations and energy — from simulation and digital twins to asset performance and manufacturing optimisation.",
    areas: [
      "Industrial AI",
      "Digital twins",
      "Engineering simulation software",
      "Asset performance management",
      "Predictive maintenance",
      "Industrial IoT",
      "Manufacturing optimisation",
      "Energy management software",
    ],
    buyers:
      "Engineering, operations, reliability and plant leaders, and the CIOs and CTOs of manufacturers, energy and utilities companies, process industries and engineering-led organisations.",
    howWeHelp:
      "Industrial software is sold into engineering and operations teams with specialised requirements and long evaluation cycles, often alongside local integrators. We help vendors identify target accounts, engage engineering and operations stakeholders, and work with the partners buyers expect for local delivery.",
  },
];

export function technologyHref(id: string) {
  return `/technology-focus#${id}`;
}
