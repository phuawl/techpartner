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
 * The four competitive advantages. `summary` is used on the homepage;
 * `detail` and `points` on the Why Us page.
 */
export const advantages: { icon: IconName; title: string; summary: string; detail: string; points: string[] }[] = [
  {
    icon: "layers",
    title: "Deep specialisation in differentiated enterprise technology",
    summary:
      "We focus on technically sophisticated enterprise technology — products with technical buyers and complex sales cycles — so conversations start from real understanding.",
    detail:
      "Concentrating on five related areas of focus — AI and automation, cybersecurity, cloud and IT operations, data and enterprise applications, and industrial and engineering technology — means market knowledge, buyer insight and partner understanding compound across engagements instead of starting from zero each time.",
    points: [
      "Five areas of commercial focus, each with its own buyer and partner landscape",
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
      "Engagements are led by a senior enterprise sales professional with an engineering background and approximately 14 years of individual technology sales experience, directly accountable for pipeline and reporting.",
    detail:
      "Each engagement has dedicated regional sales leadership with direct commercial accountability: one senior point of contact for your sales leaders, weekly reporting against agreed measures and ownership of the opportunity plan. We do not represent directly competing products at the same time, so your account has our full commercial focus.",
    points: [
      "Dedicated regional sales leadership, accountable for agreed measures",
      "Technical expertise to qualify opportunities and support evaluations",
      "Full commercial focus: no directly competing products",
    ],
  },
];

/** What a vendor can expect from an engagement — used on the Why Us page. */
export const expectations: { icon: IconName; title: string; description: string; points: string[] }[] = [
  {
    icon: "cpu",
    title: "Technology expertise",
    description: "Conversations with architects, platform teams and security leaders start from real technical understanding.",
    points: ["Technical qualification of every opportunity", "Support for your solutions engineers in evaluations"],
  },
  {
    icon: "target",
    title: "Commercial execution",
    description: "Target-account engagement, opportunity management and negotiation, run inside your CRM and methodology.",
    points: ["Weekly activity and pipeline reporting", "Opportunities progressed against agreed stages"],
  },
  {
    icon: "telescope",
    title: "Market intelligence",
    description: "What buyers, competitors and partners are actually saying, captured and reported back to your leadership.",
    points: ["Regional ICP and competitive landscape", "Buyer and partner feedback summaries"],
  },
  {
    icon: "gauge",
    title: "Measurable deliverables",
    description: "Every engagement defines what you receive and when, with review points to adjust or stop.",
    points: ["Named deliverables and review milestones", "Leading indicators reported, never guaranteed outcomes"],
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
      "International enterprise technology vendors with a commercially proven, differentiated product, established customers in their home markets and ambitions in Asia-Pacific. Our five areas of commercial focus are AI and automation, cybersecurity and digital trust, cloud infrastructure and IT operations, data and enterprise applications, and industrial and engineering technology. We work with vendors headquartered in the United States, Europe, Israel, Australia and other markets. Product maturity and regional ambition matter more than headquarters location.",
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
