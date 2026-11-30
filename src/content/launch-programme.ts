import type { Faq } from "./services";

/**
 * APAC Market Launch Programme — a productised, time-boxed entry offer that
 * complements the three core services. The 90-day structure is illustrative;
 * scope and commercial terms are agreed with each vendor.
 */
export const launchProgramme = {
  slug: "apac-market-launch-programme",
  href: "/services/apac-market-launch-programme",
  name: "APAC Market Launch Programme",
  shortName: "90-day Launch Programme",
  headline: "Ninety days to find out what Asia-Pacific is worth to your business.",
  summary:
    "A structured 90-day engagement for commercially proven technology vendors: onboard, prioritise, engage real enterprise buyers and partners, and finish with evidence for your next investment decision.",
  metaTitle: "APAC Market Launch Programme: 90 Days to Test and Build Pipeline",
  metaDescription:
    "A structured 90-day Asia-Pacific market launch programme: territory plan, outreach, opportunity qualification, partner engagement and a recommendation at day 90.",

  forWhom: [
    "A commercially proven product with reference customers in your home market",
    "No dedicated sales coverage in Singapore and Southeast Asia, or an Asia-Pacific team that is spread too thinly",
    "A leadership team that wants evidence before committing to hires, partners or an entity",
  ],

  phases: [
    {
      days: "Days 1–30",
      name: "Prepare and prioritise",
      activities: [
        "Product onboarding",
        "Market prioritisation",
        "Target-account research",
        "Competitive analysis",
        "Territory planning",
      ],
      keyDeliverable: {
        name: "APAC Market Opportunity Report and territory strategy",
        summary: "A written assessment of where to focus first, and the plan for reaching those buyers.",
      },
      deliverables: [
        "Priority markets, segments and regional ideal customer profile",
        "Named target-account list with rationale",
        "Competitive landscape summary",
        "Territory strategy and outreach plan",
      ],
      milestone: {
        day: "Day 30",
        name: "Plan review",
        description: "Confirm markets, accounts and measures before outreach begins.",
        agenda: ["Territory plan and target-account list walked through", "Messaging and outreach plan approved", "Measures for days 31–90 agreed"],
      },
    },
    {
      days: "Days 31–60",
      name: "Engage the market",
      activities: [
        "Customer outreach",
        "Discovery conversations",
        "Opportunity qualification",
        "Potential channel partner engagement",
      ],
      keyDeliverable: {
        name: "Commercial Opportunity Register and partner assessment",
        summary: "A live record of every account and opportunity engaged, and a view of which partners could extend your reach.",
      },
      deliverables: [
        "Accounts engaged, stakeholders and qualification status",
        "Opportunities, stages and next steps, recorded in your CRM",
        "Assessment of channel partners engaged: fit, interest and capability",
        "Buyer feedback captured to date",
      ],
      milestone: {
        day: "Day 60",
        name: "Mid-point review",
        description: "What the market is saying, and what to adjust for the final month.",
        agenda: ["Activity and pipeline to date, with qualified opportunities", "Buyer and partner feedback so far", "Adjustments to markets, accounts or messaging"],
      },
    },
    {
      days: "Days 61–90",
      name: "Progress and decide",
      activities: [
        "Opportunity progression",
        "Market feedback",
        "Pipeline review",
        "Recommendations for further investment",
      ],
      keyDeliverable: {
        name: "Pipeline assessment and APAC Commercial Growth Plan",
        summary: "An evidence-based view of the pipeline, and a plan for what to do next.",
      },
      deliverables: [
        "Pipeline assessment: stages, risks and buyer feedback",
        "Recommended markets, resourcing and partner route",
        "Twelve-month APAC commercial growth plan",
        "Recommendation: extend, expand, adjust or stop",
      ],
      milestone: {
        day: "Day 90",
        name: "Decision review",
        description: "An evidence-based recommendation for the next stage of investment.",
        agenda: ["Pipeline review: stages, next steps and risks", "Market feedback report presented", "Recommendation: extend, expand, adjust or stop"],
      },
    },
  ],

  vendorProvides: [
    "Product training and access to sales collateral",
    "A solutions engineer for demonstrations and technical questions",
    "Pricing guidance and approval rules",
    "CRM access, or agreement to use a shared pipeline tracker",
    "An executive sponsor and a weekly check-in",
  ],

  afterward: [
    {
      title: "Continue",
      body: "Move into Fractional APAC Sales Leadership to keep progressing the pipeline you have built.",
      href: "/services/fractional-apac-sales-leadership",
    },
    {
      title: "Extend through partners",
      body: "Add Asia-Pacific Channel Development to recruit the partners buyers expect to work with.",
      href: "/services/asia-pacific-channel-development",
    },
    {
      title: "Pause or stop",
      body: "Leave with a documented view of the market, the accounts engaged and the reasons behind the recommendation.",
      href: null,
    },
  ],

  atAGlance: [
    { label: "Duration", value: "90 days" },
    { label: "Focus", value: "One or two markets, or a defined set of named accounts" },
    { label: "Review points", value: "Days 30, 60 and 90" },
    { label: "Reporting", value: "Weekly activity and pipeline updates" },
    { label: "Commercial terms", value: "Scoped and agreed in writing before the programme starts" },
  ],

  /** What we commit to: activities and deliverables. */
  weCommitTo: [
    "APAC Market Opportunity Report and territory strategy, by day 30",
    "Outreach, discovery conversations and opportunity qualification across days 31–60",
    "Commercial Opportunity Register and partner assessment, by day 60",
    "Weekly activity and pipeline reporting, in your CRM or a shared tracker",
    "Pipeline assessment and APAC Commercial Growth Plan, by day 90",
    "Three review meetings, at days 30, 60 and 90",
  ],

  /** What depends on the market: never guaranteed. */
  notGuaranteed: [
    "The number of meetings or opportunities created",
    "Pipeline value or sales results",
    "Buyer decisions, procurement timing or partner commitments",
  ],

  howToStart: [
    { step: "01", title: "Introductory call", body: "A 30-minute conversation about your product, traction and regional objectives." },
    { step: "02", title: "Scoping and proposal", body: "We agree markets, accounts, time commitment and terms, and confirm them in a short written proposal." },
    { step: "03", title: "Kick-off", body: "Product onboarding begins and day 1 starts, with the first review date set." },
  ],

  day90Package: [
    "APAC Market Opportunity Report and territory strategy",
    "Commercial Opportunity Register and partner assessment",
    "Pipeline assessment and APAC Commercial Growth Plan",
    "Qualified opportunities recorded in your CRM",
    "Weekly activity and pipeline reports",
    "Market feedback and partner conversation summaries",
  ],

  commitment:
    "We commit to the agreed activity plan, transparent weekly reporting and the deliverables above. We do not guarantee meetings, pipeline value or sales results: those depend on product–market fit, pricing, competition and buyer timing.",

  terms:
    "The 90-day structure is illustrative. Markets covered, time commitment, scope and commercial terms are agreed with each vendor in writing before the programme starts.",

  faqs: [
    {
      question: "Is 90 days long enough to close enterprise deals?",
      answer:
        "Usually not, and the programme is not designed around closed revenue. Enterprise sales cycles commonly run longer than a quarter. The aim is to reach real buyers, qualify genuine opportunities and give you evidence on which to base the next investment decision.",
    },
    {
      question: "How many markets can the programme cover?",
      answer:
        "We recommend one or two markets — typically Singapore plus one other, or a defined set of named accounts — so that outreach is deep enough to be meaningful. Covering more markets in 90 days reduces depth in each, and our initial operational focus is Singapore and Southeast Asia. Other Asia-Pacific markets are considered case by case, direct or partner-led.",
    },
    {
      question: "How is this different from Market Validation?",
      answer:
        "Market Validation is primarily research and structured buyer conversations, ending in a go-to-market recommendation. The Launch Programme adds active selling: outreach, qualification and opportunity progression inside a fixed time-box.",
    },
    {
      question: "What happens at the end of the 90 days?",
      answer:
        "We review the evidence together and recommend whether to continue, extend through partners, adjust the approach or stop. There is no obligation to continue.",
    },
  ] satisfies Faq[],
};
