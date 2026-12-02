import type { IconName } from "@/components/ui/icon";
import type { Faq, ServiceSlug } from "./services";

export const mission =
  "Help innovative global enterprise technology companies establish and accelerate sustainable revenue growth across Asia-Pacific, starting from Singapore and Southeast Asia.";

export const vision =
  "Become a leading Asia-Pacific enterprise technology commercialisation, distribution and solutions company that connects innovative global technologies with the region's enterprises — growing deliberately, one market and one capability at a time.";

export const journeys: {
  step: string;
  title: string;
  description: string;
  service: ServiceSlug;
  cta: string;
  icon: IconName;
}[] = [
  {
    step: "01",
    title: "Enter Asia-Pacific",
    description: "Validate demand and decide where and how to commercialise first.",
    service: "asia-pacific-market-validation",
    cta: "Market Validation",
    icon: "compass",
  },
  {
    step: "02",
    title: "Build your pipeline",
    description: "Identify and engage relevant enterprise customers.",
    service: "fractional-apac-sales-leadership",
    cta: "Fractional Sales Leadership",
    icon: "crosshair",
  },
  {
    step: "03",
    title: "Accelerate your revenue",
    description: "Strengthen regional sales coverage and progress opportunities.",
    service: "fractional-apac-sales-leadership",
    cta: "Fractional Sales Leadership",
    icon: "trending",
  },
  {
    step: "04",
    title: "Develop your channel",
    description: "Identify, recruit and activate commercial partners.",
    service: "asia-pacific-channel-development",
    cta: "Channel Development",
    icon: "network",
  },
];

export const processStages: {
  number: string;
  name: string;
  description: string;
  deliverables: string[];
}[] = [
  {
    number: "01",
    name: "Discover",
    description: "Understand the product, business objectives and existing market traction.",
    deliverables: ["Commercial discovery summary", "Agreed objectives and success measures"],
  },
  {
    number: "02",
    name: "Validate",
    description: "Assess target customers, market conditions and competitive positioning.",
    deliverables: ["Regional ICP and segmentation", "Competitive and channel landscape", "Buyer feedback summary"],
  },
  {
    number: "03",
    name: "Develop",
    description: "Build a focused go-to-market strategy and target pipeline.",
    deliverables: ["Regional go-to-market plan", "Prioritised target-account list", "Regionally adapted messaging"],
  },
  {
    number: "04",
    name: "Execute",
    description: "Engage customers, manage opportunities and develop channels.",
    deliverables: ["Weekly pipeline and activity reports", "Opportunities managed in your CRM", "Partner recruitment and joint account plans"],
  },
  {
    number: "05",
    name: "Scale",
    description: "Review results and expand into additional opportunities and markets.",
    deliverables: ["Quarterly business reviews", "Expansion and hiring recommendations"],
  },
];

/** Why enterprise technology needs specialist commercialisation. Homepage, after "Who we serve". */
export const specialisation: {
  title: string;
  intro: string;
  capabilities: { icon: IconName; title: string; description: string }[];
  scope: string;
} = {
  title: "Complex technology requires more than conventional lead generation.",
  intro:
    "Commercialising enterprise technology means understanding the environment it has to fit, the business outcome it is bought for, the alternatives it competes with and the way a complex purchase is actually decided.",
  capabilities: [
    {
      icon: "cpu",
      title: "Technical Commercial Understanding",
      description: "Understanding product capabilities, technical use cases and enterprise adoption requirements.",
    },
    {
      icon: "workflow",
      title: "Complex Buying Processes",
      description: "Engaging technical evaluators, business stakeholders and economic decision-makers.",
    },
    {
      icon: "telescope",
      title: "Demand-Led Market Development",
      description: "Identifying genuine enterprise problems and validating commercial demand before scaling effort.",
    },
    {
      icon: "target",
      title: "Full-Cycle Commercial Execution",
      description: "Progressing opportunities from discovery and qualification through evaluation and negotiation.",
    },
  ],
  scope:
    "Our role is commercial. Engineering implementation, systems integration and technical support remain with each vendor or its appointed technical partners.",
};

/** Who the company is positioned to serve. Used on the homepage and Services page. */
export const idealVendors = {
  profile: [
    "Commercially proven, differentiated enterprise software or technology, with reference customers in your home market",
    "Sophisticated products sold to technical and business buyers through complex, multi-stakeholder sales cycles",
    "Headquartered in the United States, Europe, Israel, Australia or elsewhere",
    "Ambition to grow in Asia-Pacific, with solutions engineering available to support evaluations",
  ],
  entering: {
    title: "Entering Asia-Pacific",
    body: "No regional presence yet. Validate the opportunity, choose a first market and build initial pipeline.",
    href: "/services/apac-market-launch-programme",
    cta: "APAC Market Launch Programme",
  },
  present: {
    title: "Already present in Asia-Pacific",
    body: "A regional team, a distributor or a few customers — but a need for more coverage, demand or reach.",
    needs: [
      { label: "Additional sales coverage", href: "/services/fractional-apac-sales-leadership" },
      { label: "Customer demand generation", href: "/services/fractional-apac-sales-leadership" },
      { label: "Channel development", href: "/services/asia-pacific-channel-development" },
      { label: "Geographic expansion", href: "/services/asia-pacific-market-validation" },
    ],
  },
};

export const processNote =
  "We commit to clear activity, transparent reporting and agreed deliverables. Commercial outcomes also depend on product–market fit, pricing, competition and buyer timing — and we report on all four.";

/**
 * How the company differentiates: a method and tangible deliverables for each
 * area. All seven appear on the Why Us page; those marked `home` also appear
 * on the homepage, complementing the specialisation section.
 */
export const differentiators: {
  icon: IconName;
  home: boolean;
  title: string;
  summary: string;
  method: string[];
  deliverables: string[];
}[] = [
  {
    icon: "layers",
    home: true,
    title: "Specialist enterprise technology commercialisation",
    summary:
      "A focus on technically complex enterprise technology across five related areas, rather than market entry for any product in any sector.",
    method: [
      "Review product, buyers and sales complexity for fit before engaging",
      "Map use cases and buying centres for each target market",
      "Represent no directly competing products at the same time",
    ],
    deliverables: [
      "Product and market readiness assessment",
      "Prioritised enterprise use cases",
    ],
  },
  {
    icon: "cpu",
    home: false,
    title: "Technical and commercial understanding",
    summary:
      "Conversations with architects, platform teams and security leaders start from the technical environment, and reach executives as a business case.",
    method: [
      "Learn capabilities, integration points and deployment constraints during onboarding",
      "Test technical fit alongside commercial viability",
      "Translate capability into business value for executives and procurement",
    ],
    deliverables: [
      "Enterprise use-case analysis",
      "A technical and commercial qualification record for each opportunity",
    ],
  },
  {
    icon: "target",
    home: false,
    title: "Complex enterprise sales execution",
    summary:
      "Opportunities are owned from discovery through evaluation and negotiation, not handed back after the first meeting.",
    method: [
      "Qualify with MEDDICC, BANT or your own methodology",
      "Build a stakeholder map and mutual action plan for each opportunity",
      "Coordinate vendor-led demonstrations and proofs of concept against agreed success criteria",
      "Negotiate within your pricing and approval framework",
    ],
    deliverables: [
      "Opportunities, stages and next steps in your CRM",
      "Pipeline reviews and forecasts",
    ],
  },
  {
    icon: "crosshair",
    home: false,
    title: "Direct demand generation",
    summary:
      "Demand is developed directly with target accounts around specific enterprise problems, so it does not depend on a partner finding it first.",
    method: [
      "Segment and prioritise target accounts",
      "Open conversations around a defined problem and use case",
      "Test whether demand is real before scaling effort",
    ],
    deliverables: [
      "Named target-account list with rationale",
      "Demand validation evidence and buyer feedback",
    ],
  },
  {
    icon: "network",
    home: true,
    title: "Productive channel development",
    summary:
      "Partners are assessed, aligned, activated and managed against joint pipeline and revenue, rather than counted by signed agreements.",
    method: [
      "Assess partner portfolio, capability and conflicts",
      "Confirm commercial alignment before recruitment",
      "Activate partners on named accounts and shared opportunities",
    ],
    deliverables: [
      "Partner portfolio and capability assessments",
      "Joint account plans and a joint pipeline tracker",
      "Quarterly partner performance reviews",
    ],
  },
  {
    icon: "briefcase",
    home: true,
    title: "Structured execution and accountability",
    summary:
      "A defined commercial process, agreed measures and a clear point of contact for your sales leadership.",
    method: [
      "Run the five stages: discover, validate, develop, execute, scale",
      "Agree objectives, measures and ownership at the outset",
      "Hold review points where you decide what happens next",
    ],
    deliverables: [
      "Agreed objectives and activity plan",
      "Weekly activity and pipeline reports",
      "Quarterly business reviews",
    ],
  },
  {
    icon: "gauge",
    home: true,
    title: "Evidence-led decision-making",
    summary:
      "Investment recommendations rest on what buyers and partners actually say and do, with the limits of that evidence stated.",
    method: [
      "Separate evidence-based conclusions from informed estimates",
      "Report leading indicators, buyer feedback and loss reasons",
      "Recommend whether to expand, continue, adjust or stop",
    ],
    deliverables: [
      "Market validation report with a clear recommendation",
      "Evidence-based regional investment recommendations",
    ],
  },
];

export const operatingModel = {
  nodes: {
    vendor: {
      title: "International technology vendor",
      detail: "Product, pricing, technical validation, implementation and support",
    },
    atp: {
      title: "Asia Technology Partners",
      detail: "Regional strategy, demand generation, opportunity management and partner development",
    },
    customers: {
      title: "Asia-Pacific enterprise customers",
      detail: "CIOs, CTOs, CISOs, platform and engineering leaders, procurement",
    },
    partners: {
      title: "Regional partners",
      detail: "Distributors, resellers and system integrators for local reach, procurement and delivery",
    },
  },
  responsibilities: [
    {
      owner: "We lead",
      items: [
        "Regional go-to-market plan",
        "Target-account engagement and pipeline development",
        "Opportunity qualification and management",
        "Commercial negotiation within your framework",
        "Partner recruitment and joint pipeline",
        "Pipeline reporting and forecasting",
      ],
    },
    {
      owner: "Your team leads",
      items: [
        "Product demonstrations and technical deep-dives",
        "Proofs of concept and technical validation",
        "Solution architecture",
        "Pricing authority and contract approval",
        "Implementation and support, directly or through partners",
      ],
    },
    {
      owner: "Partners lead",
      items: [
        "Local procurement and contracting where required",
        "Implementation and integration services",
        "Local support and managed services, where appointed",
      ],
    },
  ],
};

/** General questions, shown on the Services page. */
export const generalFaqs: Faq[] = [
  {
    question: "What types of technology companies do you work with?",
    answer:
      "We are positioned to serve international enterprise technology vendors with a commercially proven, differentiated product, established customers in their home markets and ambitions in Asia-Pacific. Our five areas of commercial focus are AI and automation, cybersecurity and digital trust, cloud infrastructure and IT operations, data and enterprise applications, and industrial and engineering technology. Vendors may be headquartered in the United States, Europe, Israel, Australia or elsewhere. Product maturity and regional ambition matter more than headquarters location.",
  },
  {
    question: "Can you help companies that already have an Asia-Pacific presence?",
    answer:
      "Yes. If you already have a team in Sydney, Tokyo or Bengaluru, a distributor, or a few customers in the region, we can add sales coverage, customer demand generation, channel development or expansion into new markets. We work alongside your existing team and partners, and start by understanding what is already in place.",
  },
  {
    question: "Do we need to establish a Singapore office first?",
    answer:
      "No. Fractional sales leadership is designed to let you build pipeline before establishing an entity or office. Contracting is commonly handled through your existing international entity or a regional partner. If the pipeline later justifies a local entity, we can help you plan the transition, with legal, tax and corporate services provided by qualified advisers.",
  },
  {
    question: "How does fractional sales leadership work?",
    answer:
      "We operate as part of your commercial team for an agreed share of time, focused on your product and your target accounts. We build and qualify pipeline, engage buyers directly, coordinate your technical team for demonstrations and proofs of concept, manage opportunities in your CRM and report into your sales leadership. Scope, time commitment and term are agreed at the outset.",
  },
  {
    question: "Can you work with our existing distributors and resellers?",
    answer:
      "Yes. Where you already have partners, we start by understanding how they work and why results may be below expectations, then focus on joint account planning and pipeline. We work with your partners, not in competition with them.",
  },
  {
    question: "Do you provide technical implementation and support?",
    answer:
      "No. Technical validation, solution architecture, deployment, implementation and ongoing support remain with your team or your appointed technical partners. We coordinate these resources during the sales cycle and can help you identify capable regional implementation partners.",
  },
  {
    question: "Which markets do you cover?",
    answer:
      "We are based in Singapore, and our initial operational focus is Singapore and Southeast Asia: Malaysia, Indonesia, Thailand, Vietnam and the Philippines. We take on selective opportunities in Australia, New Zealand, India, Hong Kong and Taiwan, case by case. Japan and South Korea are potential partner-led markets rather than current coverage.",
  },
  {
    question: "How are engagements structured?",
    answer:
      "Every engagement is scoped to your commercial maturity, regional objectives and required scope. Market validation is typically a fixed-scope project. Fractional sales leadership and ongoing channel management are typically monthly retainers with a defined initial term. Scope varies significantly between vendors, so pricing is agreed per engagement.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a complimentary introductory call. We will talk through your product, current traction and regional ambitions, and give you a clear view of whether and how we can help. You can then start with the 90-day APAC Market Launch Programme or go straight to one of the core services.",
  },
];

/** Content for the regional partners page. */
export const partnerTypes = [
  { title: "Software resellers", description: "Value-added resellers with enterprise customer relationships." },
  { title: "Technology distributors", description: "Distributors building portfolios in security, cloud, data and AI." },
  { title: "System integrators", description: "Integrators whose projects create demand for specialist software." },
  { title: "Managed service providers", description: "MSPs that operate infrastructure, security or platforms for customers." },
  { title: "Cloud consulting companies", description: "Consultancies advising on cloud migration, architecture and cost." },
  { title: "Cybersecurity and DevOps specialists", description: "Specialist practices with deep technical delivery capability." },
];
