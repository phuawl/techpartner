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
  /** What the engagement delivers beyond introductions, contact lists and meetings. */
  beyondIntroductions: string;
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
      "An evidence-led technical and commercial assessment of whether, and where, your product can build a viable business in Asia-Pacific, before you commit headcount or budget.",
    outcome:
      "A clear go / no-go view, prioritised use cases, markets and accounts, and a go-to-market recommendation grounded in real buyer feedback.",
    beyondIntroductions:
      "You receive a decision basis, not a contact list: which enterprise problems buyers recognise, which use cases fit their environments, what you would be competing against and whether you are ready to sell.",
    highlights: [
      "Technical and commercial market assessment",
      "Use-case, segment and competitive analysis",
      "Demand tested with buyers and potential partners",
    ],
    metaTitle: "Asia-Pacific Market Validation",
    metaDescription:
      "Technical and commercial market validation for enterprise technology: use cases, competitive landscape, demand testing and commercial readiness.",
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
        title: "Technical and commercial market assessment",
        description:
          "The shape of the opportunity for your category in each candidate market, including the technology environments, adoption maturity and regulatory factors that affect fit. We state which conclusions are evidence-based and which are informed estimates.",
      },
      {
        title: "Competitive product landscape",
        description:
          "Which global and regional products are already present, how they compare and go to market, who they partner with, and where there is room for your positioning.",
      },
      {
        title: "Target customer segmentation",
        description:
          "Which industries, organisation sizes and buying centres are most likely to have the problem your product solves, adapting your home-market ideal customer profile to regional realities.",
      },
      {
        title: "Enterprise use-case analysis",
        description:
          "Which use cases matter to regional enterprises, who owns each problem, what the product has to work with and what outcome would justify a purchase.",
      },
      {
        title: "Target-account identification",
        description:
          "A named, prioritised list of target accounts per market, with the rationale for each and the most likely entry point into the organisation.",
      },
      {
        title: "Channel ecosystem mapping",
        description:
          "Distributors, resellers, system integrators and specialist service providers relevant to your category, assessed for fit, focus, conflicts and likely interest.",
      },
      {
        title: "Market and demand validation",
        description:
          "Structured discovery conversations with a sample of target buyers and potential partners to test the problem, the proposition, pricing expectations and the buying process.",
      },
      {
        title: "Commercial readiness assessment",
        description:
          "Whether your positioning, pricing, references, technical pre-sales capacity and contracting are ready for regional buyers, and what to address first.",
      },
      {
        title: "Recommended go-to-market strategy",
        description:
          "Whether to proceed, which markets and use cases to prioritise, direct versus partner-led motion, sequencing, and the resources needed for a credible first twelve months.",
      },
    ],
    deliverables: [
      "Market validation report with a clear recommendation",
      "Prioritised enterprise use cases",
      "Regional ideal customer profile and segmentation framework",
      "Prioritised target-account list for priority markets",
      "Competitive product landscape and channel ecosystem maps",
      "Demand evidence from buyer and partner conversations, anonymised where requested",
      "Commercial readiness assessment with priority actions",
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
          "Desk research, competitive and channel mapping, use-case analysis, segmentation and target-account identification.",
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
          "Synthesis, readiness assessment, go / no-go recommendation, market sequencing and go-to-market plan, presented to your leadership team.",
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
      "Use cases tested, and the strength of evidence for each",
      "Partner candidates assessed",
      "A clear recommendation with stated confidence and assumptions",
    ],
    engagementModel:
      "Typically a fixed-scope project, scoped by the number of markets and the depth of buyer research. It works well as the first phase of a Fractional APAC Sales Leadership engagement.",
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
          "Yes. A typical scope assesses two to four candidate markets, then prioritises one or two for initial execution. Scope and duration scale with the number of markets.",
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
    headline: "Dedicated Asia-Pacific sales leadership, without the fixed cost of a regional hire.",
    summary:
      "Dedicated, Singapore-based sales leadership that operates as an extension of your commercial team: developing target accounts, qualifying technically and commercially, and managing complex opportunities through negotiation.",
    outcome:
      "Active, qualified enterprise pipeline and a working regional sales motion, without the fixed cost and lead time of a permanent regional team.",
    beyondIntroductions:
      "The work does not end at an introduction or a first meeting. Each qualified opportunity is owned through discovery, stakeholder engagement, vendor-led evaluation, business case and negotiation, with a forecast you can interrogate.",
    highlights: [
      "Target-account development and enterprise discovery",
      "Technical and commercial qualification",
      "Multi-stakeholder deals managed through negotiation",
    ],
    metaTitle: "Fractional APAC Sales Leadership",
    metaDescription:
      "Singapore-based fractional sales leadership for enterprise technology: target accounts, discovery, qualification, proofs of concept and negotiation.",
    intro: [
      "Hiring a senior regional sales leader is a significant commitment. Recruitment takes time, the cost is fixed from day one, and the new hire must learn your product while building pipeline from nothing. If the market or the hire does not work out, the setback is measured in quarters.",
      "Fractional APAC Sales Leadership gives you technically informed enterprise sales execution in your territory, as part of your commercial organisation. We represent your product to regional buyers, build and qualify pipeline, coordinate your technical team for demonstrations and proofs of concept, and manage opportunities through negotiation — reporting into your sales leadership with the discipline you expect from your own team.",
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
        title: "Target-account development",
        description:
          "Research and plan priority accounts, then develop them through outbound engagement, rapid follow-up of inbound interest and selective use of events and professional networks.",
      },
      {
        title: "Enterprise customer discovery",
        description:
          "Establish the problem, the technical environment, the business outcome sought and the alternatives under consideration, with technical and business stakeholders.",
      },
      {
        title: "Technical and commercial qualification",
        description:
          "Apply your qualification methodology (MEDDICC, BANT or your own) to both technical fit and commercial viability, so your technical team spends time on genuine opportunities.",
      },
      {
        title: "Multi-stakeholder sales management",
        description:
          "Map technical evaluators, business owners, economic decision-makers and procurement, and manage the opportunity against a mutual action plan.",
      },
      {
        title: "Vendor-led demonstrations and proofs of concept",
        description:
          "Coordinate your engineers or appointed technical partners: scope and schedule demonstrations and proofs of concept, with success criteria agreed with the customer in advance.",
      },
      {
        title: "Opportunity progression and negotiation",
        description:
          "Move opportunities through evaluation, business case and procurement, and lead regional commercial discussions within the pricing and approval framework you set.",
      },
      {
        title: "Pipeline reporting and forecasting",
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
          "Time commitment is agreed in the scope of each engagement and reflected in the activity plan. We do not represent directly competing products at the same time.",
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
      "Assess, recruit and activate the distributors, resellers and system integrators who can extend your reach, then manage them against joint pipeline and revenue.",
    outcome:
      "A small number of genuinely active partners with joint account plans and pipeline, rather than a long list of dormant agreements.",
    beyondIntroductions:
      "An introduction to a distributor is not a channel. The work covers whether a partner can and will sell your product, the commercial terms that make it worthwhile, activation on named accounts and ongoing management of joint pipeline.",
    highlights: [
      "Partner portfolio and capability assessment",
      "Commercial alignment, recruitment and activation",
      "Joint account plans, pipeline and channel management",
    ],
    metaTitle: "Asia-Pacific Channel Development",
    metaDescription:
      "Asia-Pacific channel development for technology vendors: partner assessment, commercial alignment, recruitment, activation and joint pipeline.",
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
          "Define the right partner model for each market: the roles of distributors, resellers, integrators and managed service providers, and how they align with your direct sales motion.",
      },
      {
        title: "Partner identification",
        description:
          "Long-list candidate distributors, resellers, system integrators and consultancies whose customers and projects create demand for your category.",
      },
      {
        title: "Partner portfolio and capability assessment",
        description:
          "Assess each candidate's vendor portfolio, potential conflicts, customer base, sales coverage, technical resources and capacity to take on your product.",
      },
      {
        title: "Commercial alignment",
        description:
          "Test whether the opportunity makes sense for both sides: target segments, roles, margins, deal registration, rules of engagement and what each party commits.",
      },
      {
        title: "Partner recruitment",
        description:
          "Present the opportunity, structure discussions on programme terms and coordinate agreements with your channel and legal teams.",
      },
      {
        title: "Partner activation",
        description:
          "Coordinate your sales and technical enablement, and put partner teams to work on real opportunities soon after signature.",
      },
      {
        title: "Joint account planning",
        description:
          "Agree named accounts, owners, actions and review dates with each activated partner.",
      },
      {
        title: "Joint pipeline development",
        description:
          "Run joint customer engagements, share opportunities created through direct demand generation and track partner-sourced and partner-influenced pipeline.",
      },
      {
        title: "Ongoing channel management",
        description:
          "Regular partner business reviews, activity and revenue tracking, and a clear assessment of which partnerships deserve more investment.",
      },
    ],
    deliverables: [
      "Regional channel strategy and partner model",
      "Partner long-list, short-list and portfolio and capability assessments",
      "Commercial alignment summary: roles, rules of engagement and terms to be agreed",
      "Recruitment pipeline and status reporting",
      "Partner activation plan, with enablement delivered by your team",
      "Joint account plans and joint pipeline tracker for activated partners",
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
        name: "Identify and align",
        timing: "Weeks 3–8",
        description: "Long-list candidate partners, assess portfolio and capability, and test commercial alignment.",
      },
      {
        name: "Recruit and activate",
        timing: "Months 2–4",
        description: "Recruit selected partners, coordinate your enablement and open the first joint account plans.",
      },
      {
        name: "Manage and grow",
        timing: "Ongoing",
        description: "Joint pipeline development, regular partner performance reviews and decisions on where to invest further.",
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
      "Partners assessed, aligned and recruited",
      "Activation and enablement milestones completed",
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
          "Yes. We start by understanding why existing partners are underperforming — portfolio priorities, enablement gaps, margin structure or a lack of joint pipeline — and work to reactivate them before recruiting new partners.",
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
    fractional: "Technical understanding combined with enterprise sales expertise",
  },
  {
    dimension: "Path to scale",
    hire: "Limited to one person's capacity and network",
    fractional: "Evidence-based case for permanent hires, when the pipeline justifies it",
  },
];
