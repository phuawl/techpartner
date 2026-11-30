import type { IconName } from "@/components/ui/icon";

export type ServiceSlug =
  | "asia-pacific-market-validation"
  | "fractional-apac-sales-leadership"
  | "asia-pacific-channel-development";

export type Faq = { question: string; answer: string };

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** Short label for compact UI. */
  shortName: string;
  flagship: boolean;
  icon: IconName;
  headline: string;
  summary: string;
  outcome: string;
  /** Three short highlights for cards. */
  highlights: string[];
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  forYouIf: string[];
  scope: { title: string; description: string }[];
  deliverables: string[];
  phases: { name: string; timing: string; description: string }[];
  phasesNote: string;
  vendorResponsibilities: string[];
  measures: string[];
  engagementModel: string;
  faqs: Faq[];
  related: ServiceSlug[];
};

export const services: Service[] = [
  {
    slug: "asia-pacific-market-validation",
    name: "Asia-Pacific Market Validation",
    shortName: "Market Validation",
    flagship: false,
    icon: "telescope",
    headline: "Validate the opportunity before committing to the market.",
    summary:
      "An evidence-led assessment of whether — and where — your product can build a commercially viable business in Asia-Pacific, and which market to enter first, before you commit headcount or budget.",
    outcome:
      "A clear go / no-go view, prioritised markets and accounts, and a go-to-market recommendation grounded in real buyer feedback.",
    highlights: [
      "Opportunity, segment and competitor assessment",
      "Named target accounts and channel ecosystem map",
      "Direct feedback from buyers and potential partners",
    ],
    metaTitle: "Asia-Pacific Market Validation for Enterprise Technology Companies",
    metaDescription:
      "Validate Asia-Pacific demand for your enterprise software before committing resources: market prioritisation, ICP refinement, target accounts, channel mapping and a recommended go-to-market plan, starting with Singapore and Southeast Asia.",
    intro: [
      "Asia-Pacific is often presented as a single opportunity. In practice it is a collection of very different markets — buyers, languages, procurement norms, partner ecosystems and price expectations change from one to the next. A product that sells well to regional headquarters in Singapore may face a very different conversation in Jakarta, Mumbai or Sydney.",
      "Market Validation gives your leadership team a commercially grounded view of the opportunity before you commit to hiring, partner agreements or a local entity. We combine structured desk research with direct conversations with potential buyers and partners, so the conclusions reflect how the market responds to your proposition — not only what published reports say about the region.",
    ],
    forYouIf: [
      "You are considering Asia-Pacific but have not decided which market deserves budget first.",
      "You receive occasional inbound interest from the region and want to know whether it reflects a real pattern of demand.",
      "Your board or leadership team wants evidence before approving regional hiring.",
      "You need to decide which one or two markets to prioritise first.",
      "You want to know which partners, if any, could credibly sell or deliver your product locally.",
    ],
    scope: [
      {
        title: "Market opportunity assessment",
        description:
          "The shape of the addressable opportunity for your category in each candidate market, using available public sources and practitioner judgement. We state clearly which conclusions are evidence-based and which are informed estimates.",
      },
      {
        title: "Target customer segmentation",
        description:
          "Which industries, organisation sizes and buying centres are most likely to have the problem your product solves — and the budget and technical maturity to buy it.",
      },
      {
        title: "Ideal customer profile refinement",
        description:
          "Adapting your home-market ICP to regional realities: cloud adoption, regulatory drivers, team structures, in-house engineering capability and typical decision-makers.",
      },
      {
        title: "Target-account identification",
        description:
          "A named, prioritised list of target accounts per market, with the rationale for each and the most likely entry point into the organisation.",
      },
      {
        title: "Competitive landscape assessment",
        description:
          "Which global and regional competitors are already present, how they go to market, who they partner with, and where there is room for your positioning.",
      },
      {
        title: "Channel ecosystem mapping",
        description:
          "Distributors, resellers, system integrators and specialist service providers relevant to your category, assessed for fit, focus, conflicts and likely interest.",
      },
      {
        title: "Initial market feedback",
        description:
          "Structured discovery conversations with a sample of target buyers and potential partners to test the problem, the proposition, pricing expectations and the buying process.",
      },
      {
        title: "Recommended go-to-market strategy",
        description:
          "A practical recommendation: whether to proceed, which markets to prioritise, direct versus partner-led motion, sequencing, and the resources needed for a credible first twelve months.",
      },
    ],
    deliverables: [
      "Market validation report with a clear recommendation",
      "Regional ideal customer profile and segmentation framework",
      "Prioritised target-account list for priority markets",
      "Competitive landscape and channel ecosystem maps",
      "Summary of buyer and partner feedback, anonymised where requested",
      "Recommended twelve-month go-to-market plan, with market sequencing and resourcing options",
      "Leadership read-out session",
    ],
    phases: [
      {
        name: "Scoping",
        timing: "Week 1",
        description:
          "Agree the questions the validation must answer, the candidate markets and the evidence your leadership team needs to make a decision.",
      },
      {
        name: "Research and mapping",
        timing: "Weeks 2–4",
        description:
          "Desk research, competitive and channel mapping, ICP adaptation and target-account identification.",
      },
      {
        name: "Market conversations",
        timing: "Weeks 3–7",
        description:
          "Discovery conversations with target buyers and potential partners to test the proposition and the buying process.",
      },
      {
        name: "Recommendation",
        timing: "Weeks 7–8",
        description:
          "Synthesis, go / no-go recommendation, market sequencing and go-to-market plan, presented to your leadership team.",
      },
    ],
    phasesNote:
      "Indicative timeline. Duration depends on the number of markets and the depth of buyer research agreed.",
    vendorResponsibilities: [
      "Product positioning, pricing guidance and reference material from your home markets",
      "Access to a product or solutions specialist for technical questions raised in market conversations",
      "Leadership time for scoping and the final read-out",
    ],
    measures: [
      "Target accounts profiled per market",
      "Buyer and partner conversations completed",
      "Partner candidates assessed",
      "A clear recommendation with stated confidence and assumptions",
    ],
    engagementModel:
      "Typically a fixed-scope project, scoped by the number of markets and the depth of buyer research. Many vendors use it as the first phase of a Fractional APAC Sales Leadership engagement.",
    faqs: [
      {
        question: "Is this just a market research report?",
        answer:
          "No. Desk research is part of it, but the most valuable input is direct conversation with potential buyers and partners. The output is a commercial recommendation for your leadership team, not an industry overview.",
      },
      {
        question: "Will the market conversations generate early pipeline?",
        answer:
          "Sometimes. Discovery conversations are designed to test the market rather than to sell, but genuine buying interest is documented and handed over with full context. Treat it as a possible bonus, not the objective.",
      },
      {
        question: "Can you validate more than one market at once?",
        answer:
          "Yes. Most vendors assess two to four candidate markets and then prioritise one or two for initial execution. Scope and duration scale with the number of markets.",
      },
    ],
    related: ["fractional-apac-sales-leadership", "asia-pacific-channel-development"],
  },
  {
    slug: "fractional-apac-sales-leadership",
    name: "Fractional APAC Sales Leadership",
    shortName: "Fractional Sales Leadership",
    flagship: true,
    icon: "target",
    headline: "A senior Asia-Pacific sales leader on your team, without the fixed cost of a regional hire.",
    summary:
      "Founder-led, Singapore-based sales leadership that operates as an extension of your commercial team — building pipeline, engaging enterprise buyers and managing opportunities through to close.",
    outcome:
      "Active, qualified enterprise pipeline and a working regional sales motion, without the fixed cost and lead time of a permanent regional team.",
    highlights: [
      "Direct engagement with enterprise buyers",
      "Opportunity management through negotiation",
      "Pipeline and forecasts in your CRM",
    ],
    metaTitle: "Fractional APAC Sales Director for Enterprise Software",
    metaDescription:
      "Outsourced, founder-led Asia-Pacific sales leadership for enterprise technology vendors, based in Singapore. Build pipeline, engage enterprise buyers and manage opportunities to close — before hiring a permanent regional team.",
    intro: [
      "Hiring a senior regional sales leader is a significant commitment. Recruitment takes time, the cost is fixed from day one, and the new hire must learn your product while building pipeline from nothing. If the market or the hire does not work out, the setback is measured in quarters.",
      "Fractional APAC Sales Leadership gives you an experienced, technically fluent enterprise seller working your territory as part of your commercial organisation. We represent your product to regional buyers, build and qualify pipeline, coordinate your technical team for demonstrations and proofs of concept, and manage opportunities through negotiation — reporting into your sales leadership with the discipline you expect from your own team.",
      "It is designed to prove or disprove the regional opportunity with real pipeline, and to give you a sound basis for deciding when, where and whom to hire permanently.",
    ],
    forYouIf: [
      "You have no dedicated sales coverage in Singapore and Southeast Asia, or an Asia-Pacific team stretched across too many territories.",
      "Inbound enquiries from the region are not followed up with the speed or depth they deserve.",
      "You have a handful of regional customers but no one actively building on them.",
      "You want evidence of regional pipeline before committing to a permanent hire or a local entity.",
      "Your Asia-Pacific leadership is based in Sydney, Tokyo or Bengaluru and needs commercial coverage on the ground in Singapore.",
    ],
    scope: [
      {
        title: "Regional sales strategy",
        description:
          "Translate your global go-to-market into a regional plan: priority markets, segments, target accounts, messaging and sequencing.",
      },
      {
        title: "Enterprise pipeline development",
        description:
          "Outbound engagement with target accounts, rapid follow-up of inbound interest, and selective use of events and professional networks to create qualified opportunities.",
      },
      {
        title: "Direct customer engagement",
        description:
          "Represent your company with technical and business stakeholders — from engineering leads and architects to CIOs, CISOs and procurement.",
      },
      {
        title: "Opportunity qualification",
        description:
          "Apply your qualification methodology — MEDDICC, BANT or your own — rigorously, so your technical team's time is spent on genuine opportunities.",
      },
      {
        title: "Enterprise sales cycle management",
        description:
          "Map stakeholders, agree mutual action plans and move opportunities through evaluation, business case and procurement.",
      },
      {
        title: "Commercial negotiations",
        description:
          "Lead regional commercial discussions within the pricing, discount and approval framework you set.",
      },
      {
        title: "Demonstration and proof-of-concept coordination",
        description:
          "Scope, schedule and manage vendor-led demonstrations and proofs of concept, with success criteria agreed with the customer in advance.",
      },
      {
        title: "Forecasting and pipeline reporting",
        description:
          "Maintain opportunities in your CRM and provide forecasts and pipeline reviews in the cadence your sales leadership already uses.",
      },
      {
        title: "Coordination with your teams",
        description:
          "Work with your sales, marketing, solutions engineering, product and legal teams so regional opportunities receive the support they need.",
      },
    ],
    deliverables: [
      "Regional territory and account plan, refreshed quarterly",
      "Weekly activity and pipeline updates, and a monthly pipeline review",
      "Opportunities recorded and maintained in your CRM",
      "Quarterly business review covering pipeline, win/loss insight and market feedback",
      "Hiring and expansion recommendations when the pipeline justifies permanent investment",
    ],
    phases: [
      {
        name: "Onboarding",
        timing: "Weeks 1–3",
        description:
          "Product, positioning, ICP, pricing, sales process and systems access — learning the product to the depth needed for credible first meetings.",
      },
      {
        name: "Territory plan",
        timing: "Weeks 2–4",
        description:
          "Prioritised accounts, regionally adapted messaging, partner touchpoints and agreed activity and pipeline measures.",
      },
      {
        name: "Pipeline build",
        timing: "Month 2 onwards",
        description:
          "Systematic account engagement and inbound follow-up, with qualified opportunities progressed and reviewed with your team.",
      },
      {
        name: "Opportunity management and review",
        timing: "Ongoing",
        description:
          "Opportunity progression, proof-of-concept coordination, negotiation, forecasting and quarterly review of what is working.",
      },
    ],
    phasesNote:
      "Fractional engagements usually have a defined minimum initial term, because enterprise sales cycles take time to mature.",
    vendorResponsibilities: [
      "Product demonstrations, technical deep-dives and proofs of concept, delivered by your solutions engineers or appointed technical partners",
      "Solution architecture, implementation, onboarding and technical support",
      "Pricing authority, contract approval and legal terms",
      "CRM access, sales collateral and marketing support",
    ],
    measures: [
      "Target accounts engaged and stakeholders reached",
      "First meetings held with qualified buyers",
      "Qualified opportunities created and their pipeline value",
      "Stage progression and sales-cycle velocity",
      "Forecast accuracy and win/loss reasons",
      "Market and competitive feedback for your product and marketing teams",
    ],
    engagementModel:
      "Typically a monthly retainer with a defined minimum term, scoped by the number of markets, target accounts and the time commitment required. Commercial structures can include a performance-linked component where it suits both parties.",
    faqs: [
      {
        question: "How much time do you dedicate to our business?",
        answer:
          "Time commitment is agreed in the scope of each engagement and reflected in the activity plan. Because the business is founder-led, we deliberately take on a limited number of engagements at a time and do not represent directly competing products.",
      },
      {
        question: "Do you work in our CRM and follow our sales process?",
        answer:
          "Yes. We work inside your CRM and follow your qualification methodology, deal stages and approval processes, so regional pipeline is visible alongside the rest of your business.",
      },
      {
        question: "Who presents the product to customers?",
        answer:
          "We lead the commercial conversation and deliver first-meeting and business-value discussions. Detailed technical demonstrations, architecture sessions and proofs of concept are delivered by your solutions engineers or appointed technical partners, coordinated by us.",
      },
      {
        question: "What happens when you are ready to hire a permanent team?",
        answer:
          "That is a successful outcome. We can help define the role, support recruitment and transition accounts and open opportunities to your new hire in an orderly way.",
      },
    ],
    related: ["asia-pacific-market-validation", "asia-pacific-channel-development"],
  },
  {
    slug: "asia-pacific-channel-development",
    name: "Asia-Pacific Channel Development",
    shortName: "Channel Development",
    flagship: false,
    icon: "network",
    headline: "Build a partner ecosystem that generates revenue, not just signed agreements.",
    summary:
      "Identify, recruit and activate the distributors, resellers and system integrators who can extend your reach — and keep them focused on joint pipeline.",
    outcome:
      "A small number of genuinely active partners with joint account plans and pipeline, rather than a long list of dormant agreements.",
    highlights: [
      "Channel model aligned with direct selling",
      "Partner qualification before signature",
      "Joint account plans and pipeline tracking",
    ],
    metaTitle: "Asia-Pacific Channel Development for Technology Vendors",
    metaDescription:
      "Asia-Pacific channel development for enterprise technology vendors: channel strategy, distributor and reseller identification, system integrator engagement, partner recruitment and joint pipeline development, starting with Southeast Asia.",
    intro: [
      "Across much of Asia-Pacific, enterprise buyers purchase through local partners, and many deployments depend on regional system integrators — and in some markets a partner-led route is the only realistic one. A credible partner ecosystem is often essential. But signing a distributor or reseller is the easy part. The hard part is persuading partners to prioritise your product among the many others in their portfolio.",
      "We help you design a channel model that complements direct enterprise selling, recruit partners with real customer relationships and relevant capability, and work alongside them on joint pipeline until the partnership is producing opportunities. Where you already have partners, we assess and reactivate those relationships before adding new ones.",
    ],
    forYouIf: [
      "You have appointed a distributor or reseller, but they generate little demand of their own.",
      "Your partners are signed but inactive, or respond only to deals you bring them.",
      "Enterprise customers in the region expect to buy through a local partner.",
      "You need implementation and services capacity in markets where you have no team.",
      "You are unsure whether you need a distributor, value-added resellers, system integrators or a combination.",
    ],
    scope: [
      {
        title: "Channel strategy development",
        description:
          "Define the right partner model for each market — the roles of distributors, resellers, integrators and managed service providers, and how they align with your direct sales motion.",
      },
      {
        title: "Distributor and reseller identification",
        description:
          "Long-list and short-list candidate partners based on customer base, technical capability, vendor portfolio, potential conflicts and commercial focus.",
      },
      {
        title: "System integrator engagement",
        description:
          "Engage integrators and consultancies whose projects create demand for your category, and position your product within their solution practices.",
      },
      {
        title: "Partner qualification",
        description:
          "Assess commitment, capability and capacity before agreements are signed, including sales coverage, technical resources and customer references.",
      },
      {
        title: "Partner recruitment",
        description:
          "Present the opportunity, structure discussions on programme terms and coordinate agreements with your channel and legal teams.",
      },
      {
        title: "Vendor-led enablement coordination",
        description:
          "Plan and coordinate your sales and technical enablement so partners can position, demonstrate and deliver your product.",
      },
      {
        title: "Joint pipeline development",
        description:
          "Build joint account plans, run joint customer engagements and track partner-sourced and partner-influenced pipeline.",
      },
      {
        title: "Ongoing channel performance management",
        description:
          "Regular partner business reviews, activity tracking and a candid assessment of which partnerships deserve more investment.",
      },
    ],
    deliverables: [
      "Regional channel strategy and partner model",
      "Partner long-list, short-list and qualification assessments",
      "Recruitment pipeline and status reporting",
      "Partner onboarding and enablement plan, delivered by your team",
      "Joint account plans for activated partners",
      "Quarterly partner performance reviews",
    ],
    phases: [
      {
        name: "Assess",
        timing: "Weeks 1–3",
        description:
          "Review existing partners, programme terms and potential channel conflicts; define the target partner profile for each market.",
      },
      {
        name: "Identify and qualify",
        timing: "Weeks 3–8",
        description: "Map, long-list and qualify candidate partners against agreed criteria.",
      },
      {
        name: "Recruit and enable",
        timing: "Months 2–4",
        description: "Recruit selected partners and coordinate your sales and technical enablement.",
      },
      {
        name: "Activate and manage",
        timing: "Ongoing",
        description: "Joint account planning, joint pipeline development and regular partner performance reviews.",
      },
    ],
    phasesNote:
      "Indicative timeline. Partner recruitment depends on market, category and the attractiveness of programme terms.",
    vendorResponsibilities: [
      "Partner programme terms, pricing, margins and agreements",
      "Partner sales and technical enablement, certification and training content",
      "Technical support to partners during pre-sales and implementation",
    ],
    measures: [
      "Partners assessed, qualified and recruited",
      "Enablement milestones completed",
      "Joint account plans in place",
      "Partner-sourced and partner-influenced pipeline",
      "Partner engagement and activity levels",
    ],
    engagementModel:
      "Typically a defined channel strategy and recruitment phase, followed by an ongoing partner management retainer. Often combined with Fractional APAC Sales Leadership so that direct and partner pipeline are managed together.",
    faqs: [
      {
        question: "Can you work with our existing distributor?",
        answer:
          "Yes. We often start by understanding why existing partners are underperforming — portfolio priorities, enablement gaps, margin structure or a lack of joint pipeline — and work to reactivate them before recruiting new partners.",
      },
      {
        question: "Do you resell our product?",
        answer:
          "Not in our current model. We help you recruit and manage the regional partners who resell and deliver your product, and we are not positioned as a competing channel to them.",
      },
      {
        question: "How many partners should we have?",
        answer:
          "Usually fewer than vendors expect. A small number of committed, enabled partners with joint account plans tends to outperform a long list of passive agreements. The right number depends on market coverage and delivery requirements.",
      },
    ],
    related: ["fractional-apac-sales-leadership", "asia-pacific-market-validation"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function serviceHref(slug: ServiceSlug) {
  return `/services/${slug}`;
}

/** Comparison used on the Fractional Sales Leadership page. */
export const hireVsFractional = [
  {
    dimension: "Time to active selling",
    hire: "Recruitment, notice period and onboarding before selling begins",
    fractional: "Selling begins after a focused onboarding period",
  },
  {
    dimension: "Cost structure",
    hire: "Fixed salary, benefits, expenses and potential entity costs",
    fractional: "Scoped engagement with no employment or entity overhead",
  },
  {
    dimension: "Commitment",
    hire: "Long-term employment commitment that is difficult to unwind",
    fractional: "Defined initial term with a clear review point",
  },
  {
    dimension: "Regional knowledge",
    hire: "Depends on the individual hired",
    fractional: "Singapore-based, with Southeast Asia knowledge from day one",
  },
  {
    dimension: "Technical fluency",
    hire: "Often traded off against regional experience",
    fractional: "Engineering background and an enterprise infrastructure focus",
  },
  {
    dimension: "Path to scale",
    hire: "Limited to one person's capacity and network",
    fractional: "Evidence-based case for permanent hires, when the pipeline justifies it",
  },
];
