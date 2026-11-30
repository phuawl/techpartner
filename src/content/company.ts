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
    description: "Validate demand and establish an initial market-entry strategy.",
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

export const processNote =
  "We commit to clear activity, transparent reporting and agreed deliverables. Commercial outcomes also depend on product–market fit, pricing, competition and buyer timing — and we will be candid with you about all four.";

/**
 * The four competitive advantages. `summary` is used on the homepage;
 * `detail` and `points` on the Why Us page.
 */
export const advantages: { icon: IconName; title: string; summary: string; detail: string; points: string[] }[] = [
  {
    icon: "layers",
    title: "Deep specialisation in enterprise infrastructure software",
    summary:
      "We work only with infrastructure, security, data and AI software, so conversations with architects, platform teams and CISOs start from real understanding.",
    detail:
      "Concentrating on adjacent categories — AI infrastructure, cybersecurity, cloud-native, DevOps, observability, data and cost optimisation — means market knowledge, buyer relationships and partner insight compound across engagements instead of starting from zero each time.",
    points: [
      "Seven focus categories, from AI infrastructure to FinOps",
      "Technical qualification before your engineers are involved",
      "Business value translated for executives and procurement",
    ],
  },
  {
    icon: "target",
    title: "Full-cycle enterprise sales ownership",
    summary:
      "From target-account research to discovery, qualification, proofs of concept, negotiation and forecasting — not just the first meeting.",
    detail:
      "Appointment setting stops where enterprise selling starts. We stay with each opportunity through stakeholder mapping, technical evaluation, business case and procurement, working inside your CRM and methodology so the pipeline is visible to your leadership.",
    points: [
      "Works inside your CRM and qualification methodology",
      "Coordinates your solutions engineers for demos and PoCs",
      "Weekly reporting against agreed measures",
    ],
  },
  {
    icon: "network",
    title: "Integrated demand generation and channel development",
    summary:
      "We build demand directly and recruit the partners who extend reach and delivery, then manage both pipelines together.",
    detail:
      "Many regional buyers expect to purchase and deploy through local partners, but partners rarely create demand for a new vendor on their own. Direct engagement creates the opportunities that make a partnership worth a partner's time.",
    points: [
      "Partners selected for customer relationships and capability",
      "Joint account plans rather than passive agreements",
      "Rules of engagement that protect partners and direct deals",
    ],
  },
  {
    icon: "user",
    title: "Senior-level commercial execution and direct accountability",
    summary:
      "Engagements are led by senior sales leadership with an engineering background and around 14 years in enterprise technology sales, directly accountable for pipeline and reporting.",
    detail:
      "Each engagement has dedicated regional sales leadership with direct commercial accountability: one senior point of contact for your sales leaders, weekly reporting against agreed measures and ownership of the opportunity plan. We limit concurrent engagements so each receives senior attention, and we do not represent directly competing products at the same time.",
    points: [
      "Dedicated regional sales leadership, accountable for agreed measures",
      "Technical expertise to qualify opportunities and support evaluations",
      "Deliberately limited concurrent engagements",
    ],
  },
];

/** Typical-model comparison used on the Why Us page. No named firms. */
export const boutiqueComparison = {
  columns: ["Generalist market-entry agency", "Boutique specialist"],
  rows: [
    {
      dimension: "Sector focus",
      values: ["Many industries and product types", "Enterprise infrastructure software only"],
    },
    {
      dimension: "Who does the work",
      values: ["Usually a team of consultants, business developers or SDRs", "Dedicated senior sales leadership, directly accountable"],
    },
    {
      dimension: "Scope",
      values: [
        "Often research, lead generation or meeting booking, offered separately",
        "Full sales cycle, with channel development integrated",
      ],
    },
    {
      dimension: "Capacity",
      values: ["Can add people across many countries quickly", "Deliberately limited number of engagements"],
    },
    {
      dimension: "Best suited to",
      values: [
        "Broad multi-country coverage, high outreach volume, less technical products",
        "Complex technical products sold to IT, security and engineering buyers",
      ],
    },
  ],
  note: "Agencies vary, and some specialise too. This describes typical models rather than any named firm. If you need several sellers across many countries at once, a larger provider may suit you better.",
};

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
    "Asia Technology Partners",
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
      "International enterprise technology vendors with a commercially validated product, established customers in their home markets and ambitions in Asia-Pacific — typically in AI infrastructure, cybersecurity and DevSecOps, cloud-native infrastructure, DevOps and platform engineering, observability, data infrastructure and cloud cost optimisation. We are set up for vendors headquartered in the United States, Europe, Israel, Australia and other markets. Product maturity and regional ambition matter more than headquarters location.",
  },
  {
    question: "Can you help companies that already have an Asia-Pacific presence?",
    answer:
      "Yes. Many vendors have a team in Sydney, Tokyo or Bengaluru, or a few customers in the region, but little dedicated coverage of Singapore and Southeast Asia. We can add that coverage, follow up inbound demand, develop existing accounts and work with your current distributors or resellers.",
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
      "We are based in Singapore, and our initial operational focus is Singapore and Southeast Asia: Malaysia, Indonesia, Thailand, Vietnam and the Philippines. We take on selective opportunities in Australia, New Zealand, India, Hong Kong and Taiwan, case by case. Japan and South Korea are potential partner-led markets rather than current coverage. We do not maintain offices or staff outside Singapore.",
  },
  {
    question: "How are engagements structured?",
    answer:
      "Every engagement is scoped to your commercial maturity, regional objectives and required scope. Market validation is typically a fixed-scope project. Fractional sales leadership and ongoing channel management are typically monthly retainers with a defined initial term. We do not publish standard pricing because scope varies significantly between vendors.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a complimentary introductory call. We will talk through your product, current traction and regional ambitions, and give you a candid view of whether and how we can help. Many vendors then start with the 90-day APAC Market Launch Programme; others go straight to one of the core services.",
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
