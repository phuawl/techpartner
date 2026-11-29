import type { IconName } from "@/components/ui/icon";
import type { Faq, ServiceSlug } from "./services";

export const mission =
  "Help innovative global enterprise technology companies establish and accelerate sustainable revenue growth across Southeast Asia.";

export const vision =
  "Become a leading Southeast Asian enterprise technology commercialisation company that connects innovative global technologies with the region's enterprises.";

/** Truthful company and founder credentials for the credibility strip. */
export const credentials: { icon: IconName; title: string; detail: string }[] = [
  {
    icon: "pin",
    title: "Singapore-based",
    detail: "Headquartered in Singapore and focused on Southeast Asia",
  },
  {
    icon: "clock",
    title: "~14 years in enterprise sales",
    detail: "Founder's experience selling enterprise technology",
  },
  {
    icon: "cpu",
    title: "Engineering and commercial",
    detail: "Electrical engineering and software background applied to selling",
  },
  {
    icon: "layers",
    title: "Specialist focus",
    detail: "Enterprise infrastructure, security, data and AI software",
  },
];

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
    title: "Enter Southeast Asia",
    description: "Validate demand and establish an initial market-entry strategy.",
    service: "asean-market-validation",
    cta: "Market Validation",
    icon: "compass",
  },
  {
    step: "02",
    title: "Build your pipeline",
    description: "Identify and engage relevant enterprise customers.",
    service: "fractional-asean-sales-leadership",
    cta: "Fractional Sales Leadership",
    icon: "crosshair",
  },
  {
    step: "03",
    title: "Accelerate your revenue",
    description: "Strengthen regional sales coverage and progress opportunities.",
    service: "fractional-asean-sales-leadership",
    cta: "Fractional Sales Leadership",
    icon: "trending",
  },
  {
    step: "04",
    title: "Develop your channel",
    description: "Identify, recruit and activate commercial partners.",
    service: "asean-channel-development",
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
    deliverables: ["ASEAN go-to-market plan", "Prioritised target-account list", "Regionally adapted messaging"],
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

export const processNote =
  "We commit to clear activity, transparent reporting and agreed deliverables. Commercial outcomes also depend on product–market fit, pricing, competition and buyer timing — and we will be candid with you about all four.";

export const differentiators: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "layers",
    title: "Technology-specialist commercial representation",
    description:
      "We focus on enterprise infrastructure software — AI infrastructure, security, cloud-native, DevOps, observability, data and cost optimisation. Concentrating on adjacent categories means market knowledge and buyer relationships compound across engagements.",
  },
  {
    icon: "briefcase",
    title: "Enterprise sales expertise",
    description:
      "Our founder has approximately 14 years of experience selling enterprise software, industrial software, open-source technology and cloud infrastructure — including long, multi-stakeholder cycles with technical evaluations and formal procurement.",
  },
  {
    icon: "user",
    title: "Founder-led execution and accountability",
    description:
      "The person who scopes your engagement is the person who does the work. There is no hand-off to junior staff, and we deliberately limit the number of concurrent engagements.",
  },
  {
    icon: "crosshair",
    title: "Direct customer demand development",
    description:
      "We engage target accounts directly and build pipeline ourselves, rather than relying on partners or introductions to create demand on your behalf.",
  },
  {
    icon: "sliders",
    title: "Flexible engagement models",
    description:
      "Start with validation, move straight to fractional sales leadership, or focus on channel development. Each engagement is scoped to your commercial maturity and objectives.",
  },
  {
    icon: "link",
    title: "Alignment with your teams",
    description:
      "We work inside your CRM, sales methodology and approval processes, and coordinate closely with your solutions engineers, marketing and product teams.",
  },
  {
    icon: "network",
    title: "Channel strategy that complements direct sales",
    description:
      "Partners are recruited to extend reach and delivery capacity where buyers expect them — not as a substitute for building demand directly. Direct and partner pipeline are managed together.",
  },
];

export const whatWeAreNot: { title: string; description: string }[] = [
  {
    title: "Not a management consultancy",
    description:
      "We produce strategy where it is needed, but engagements do not end with a slide deck. Most of our work is commercial execution.",
  },
  {
    title: "Not an appointment-setting agency",
    description:
      "We do not hand over meetings and step away. We run opportunities alongside your team, from first conversation to negotiation.",
  },
  {
    title: "Not an introduction service",
    description:
      "Introductions are a small part of the work. The value is in sustained pipeline development and opportunity management.",
  },
  {
    title: "Not a competing reseller",
    description:
      "Our model does not place us between you and your regional partners. We help those partnerships produce revenue.",
  },
];

export const alternativesComparison = {
  columns: [
    "Hiring a regional sales director",
    "Appointing a distributor only",
    "Appointment-setting agency",
    "ASEAN Technology Partners",
  ],
  rows: [
    {
      dimension: "Who builds demand",
      values: [
        "Your hire, once recruited and onboarded",
        "The distributor, alongside many other vendors in its portfolio",
        "The agency books meetings; your team follows up",
        "We engage target accounts directly and coordinate partners",
      ],
    },
    {
      dimension: "Who manages opportunities",
      values: [
        "Your hire",
        "The distributor or its resellers, with limited visibility",
        "Your own team, often remotely",
        "We do, inside your CRM and sales process",
      ],
    },
    {
      dimension: "Commitment",
      values: [
        "Long-term employment and possibly an entity",
        "Contractual, but difficult to change once appointed",
        "Usually short-term campaigns",
        "Defined initial term with a clear review point",
      ],
    },
    {
      dimension: "Technical fluency",
      values: [
        "Depends on the individual",
        "Varies by partner and product line",
        "Usually limited",
        "Engineering background, infrastructure software focus",
      ],
    },
  ],
  note: "Typical characteristics only. Individual providers and hires vary, and many vendors combine more than one approach.",
};

export const operatingModel = {
  nodes: {
    vendor: {
      title: "International technology vendor",
      detail: "Product, pricing, technical validation, implementation and support",
    },
    atp: {
      title: "ASEAN Technology Partners",
      detail: "Regional strategy, demand generation, opportunity management and partner development",
    },
    customers: {
      title: "ASEAN enterprise customers",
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

export const homeFaqs: Faq[] = [
  {
    question: "What types of technology companies do you work with?",
    answer:
      "International enterprise technology vendors with a commercially validated product, established customers in their home markets and ambitions in Southeast Asia — typically in AI infrastructure, cybersecurity and DevSecOps, cloud-native infrastructure, DevOps and platform engineering, observability, data infrastructure and cloud cost optimisation. We are set up for vendors headquartered in the United States, Europe, Israel, Australia and other markets. Product maturity and regional ambition matter more than headquarters location.",
  },
  {
    question: "Can you help companies that already have an Asia presence?",
    answer:
      "Yes. Many vendors have an Asia–Pacific team based in Australia, Japan or India, or a few customers in Southeast Asia, but little active coverage of the region itself. We can add dedicated Southeast Asia coverage, follow up inbound demand, develop existing accounts and work with your current distributors or resellers.",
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
    question: "Which Southeast Asian markets do you focus on?",
    answer:
      "Our initial priority markets are Singapore, Malaysia, Indonesia, Thailand, Vietnam and the Philippines. We are based in Singapore and engage across these markets as each engagement requires; we do not maintain offices in each country. Which markets to prioritise first depends on your product, customer profile, commercial maturity and objectives.",
  },
  {
    question: "How are engagements structured?",
    answer:
      "Every engagement is scoped to your commercial maturity, regional objectives and required scope. Market validation is typically a fixed-scope project. Fractional sales leadership and ongoing channel management are typically monthly retainers with a defined initial term. We do not publish standard pricing because scope varies significantly between vendors.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a complimentary 30-minute ASEAN expansion discussion. We will talk through your product, current traction and regional ambitions, give you a candid view of whether and how we can help, and — if it makes sense — follow up with a short written proposal.",
  },
];

/** Content for the regional partners page. */
export const partnerTypes = [
  { title: "Software resellers", description: "Value-added resellers with enterprise customer relationships." },
  { title: "Technology distributors", description: "Distributors building portfolios in infrastructure, security and data." },
  { title: "System integrators", description: "Integrators whose projects create demand for specialist software." },
  { title: "Managed service providers", description: "MSPs that operate infrastructure, security or platforms for customers." },
  { title: "Cloud consulting companies", description: "Consultancies advising on cloud migration, architecture and cost." },
  { title: "Cybersecurity and DevOps specialists", description: "Boutique specialists with deep technical delivery capability." },
];
