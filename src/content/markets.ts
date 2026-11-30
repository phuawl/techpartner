/**
 * Asia-Pacific market coverage, in three tiers. These are target markets —
 * not places where the company maintains offices, staff, established
 * commercial relationships or implementation partners. The company operates
 * from Singapore. Descriptions are general commercial observations, not
 * statistical claims. Keep tiers in sync with scripts/generate-apac-map.mjs.
 */
export type MarketTier = "focus" | "selective" | "partner";

export const tiers: Record<MarketTier, { name: string; short: string; description: string; model: string }> = {
  focus: {
    name: "Initial operational focus",
    short: "Initial focus",
    description: "Singapore and five Southeast Asian markets, where we engage directly and most of our time is spent.",
    model: "Direct engagement from Singapore, with regional partners where buyers expect them.",
  },
  selective: {
    name: "Selective opportunities",
    short: "Selective",
    description:
      "Markets we take on case by case — usually where a client's target accounts, existing customers or partners make it worthwhile.",
    model: "Account-specific direct engagement or partner-led development, agreed per engagement.",
  },
  partner: {
    name: "Potential partner-led expansion",
    short: "Partner-led, future",
    description:
      "Large, sophisticated markets where language, business practice and established partner ecosystems make a partner-led route the realistic one.",
    model: "Not currently covered. A possible future route, through partners rather than direct selling.",
  },
};

export type Market = {
  code: "SG" | "MY" | "ID" | "TH" | "VN" | "PH";
  tier: "focus";
  slug: string;
  name: string;
  hub: string;
  role: string;
  summary: string;
  buyers: string[];
  considerations: string[];
};

export const markets: Market[] = [
  {
    code: "SG",
    tier: "focus",
    slug: "singapore",
    name: "Singapore",
    hub: "Singapore",
    role: "Our base and the regional hub",
    summary:
      "Many multinational companies run Asia-Pacific or Southeast Asia operations from Singapore, so regional buying decisions and budgets are often influenced here. A technically sophisticated market and a natural first step into the region.",
    buyers: [
      "Banks, insurers and other financial institutions",
      "Government and government-linked organisations",
      "Regional headquarters of multinational companies",
      "Telecommunications and digital-native companies",
      "Data centre and cloud operators",
    ],
    considerations: [
      "Buyers are typically sophisticated and expect technical depth and credible references.",
      "Sector regulation and procurement rules — particularly in financial services and the public sector — can shape the sales cycle.",
      "A Singapore customer supports conversations elsewhere in the region, but does not replace local engagement in other markets.",
    ],
  },
  {
    code: "MY",
    tier: "focus",
    slug: "malaysia",
    name: "Malaysia",
    hub: "Kuala Lumpur",
    role: "Diverse enterprise market with growing digital infrastructure",
    summary:
      "A substantial enterprise market with established financial services, telecommunications and manufacturing sectors, and significant recent investment in digital and data centre infrastructure.",
    buyers: [
      "Banks, insurers and Islamic financial institutions",
      "Government-linked companies",
      "Telecommunications providers",
      "Manufacturing and electronics companies",
      "Data centre and cloud operators",
    ],
    considerations: [
      "Government-linked companies are significant enterprise buyers in several sectors.",
      "Local partners often play an important role in procurement and delivery.",
      "Proximity to Singapore makes Malaysia a practical early second market.",
    ],
  },
  {
    code: "ID",
    tier: "focus",
    slug: "indonesia",
    name: "Indonesia",
    hub: "Jakarta",
    role: "Southeast Asia's largest economy",
    summary:
      "A large domestic market with major banks, telecommunications operators, diversified conglomerates and an active community of digital-native companies.",
    buyers: [
      "Major banks and financial institutions",
      "Telecommunications operators",
      "Conglomerates and diversified business groups",
      "Digital-native companies and platforms",
      "State-owned enterprises",
    ],
    considerations: [
      "Relationships and local presence matter; most enterprise transactions involve a local partner.",
      "Bahasa Indonesia materials and local-language engagement can improve traction.",
      "Data protection and data localisation requirements should be assessed for your category.",
    ],
  },
  {
    code: "TH",
    tier: "focus",
    slug: "thailand",
    name: "Thailand",
    hub: "Bangkok",
    role: "Established industrial and financial services market",
    summary:
      "A mature enterprise market with significant manufacturing, automotive, financial services and telecommunications sectors, and large business groups that buy across multiple subsidiaries.",
    buyers: [
      "Banks and financial services groups",
      "Manufacturing and automotive companies",
      "Telecommunications and media companies",
      "Large family-owned business groups",
      "Retail and consumer companies",
    ],
    considerations: [
      "Thai-language engagement and strong local partners are often important to winning enterprise business.",
      "Group-level decisions at large conglomerates can span several business units.",
      "Continuity of relationships is valued; a consistent presence over time matters.",
    ],
  },
  {
    code: "VN",
    tier: "focus",
    slug: "vietnam",
    name: "Vietnam",
    hub: "Ho Chi Minh City",
    role: "Fast-developing digital economy",
    summary:
      "A dynamic economy with growing digital-native companies, a large software engineering workforce and banks and enterprises investing in modernisation.",
    buyers: [
      "Banks modernising digital channels and core platforms",
      "Software development and technology services companies",
      "Digital-native companies and platforms",
      "Manufacturing and export-oriented companies",
      "Telecommunications providers",
    ],
    considerations: [
      "Price sensitivity can be higher than in Singapore, so packaging and pricing may need adapting.",
      "Local partners are important for procurement, delivery and language.",
      "Data and cybersecurity regulation should be reviewed for each product category.",
    ],
  },
  {
    code: "PH",
    tier: "focus",
    slug: "philippines",
    name: "Philippines",
    hub: "Manila",
    role: "English-speaking market with strong services sectors",
    summary:
      "A large, English-speaking market with significant banking, telecommunications, digital payments and IT and business process management sectors.",
    buyers: [
      "Universal and commercial banks",
      "Telecommunications providers",
      "IT and business process management companies",
      "Conglomerates with diversified holdings",
      "Digital payments and fintech companies",
    ],
    considerations: [
      "English is widely used in business, which can reduce localisation requirements.",
      "Large conglomerates are influential buyers across several industries.",
      "Island geography can affect delivery and support models, making partner capability important.",
    ],
  },
];

/** Selective-opportunity markets: shorter profiles. */
export type SelectiveMarket = {
  code: "AU" | "NZ" | "IN" | "HK" | "TW";
  tier: "selective";
  slug: string;
  name: string;
  hub: string;
  summary: string;
  whenItFits: string;
};

export const selectiveMarkets: SelectiveMarket[] = [
  {
    code: "AU",
    tier: "selective",
    slug: "australia",
    name: "Australia",
    hub: "Sydney and Melbourne",
    summary:
      "A mature enterprise market with sophisticated security, cloud and data buyers and a strong integrator ecosystem. It is often covered by a vendor's existing local Asia-Pacific team.",
    whenItFits:
      "Where a vendor's Australian team needs support on specific regional accounts, or where Singapore-based coverage complements an existing ANZ presence.",
  },
  {
    code: "NZ",
    tier: "selective",
    slug: "new-zealand",
    name: "New Zealand",
    hub: "Auckland and Wellington",
    summary:
      "A smaller, well-connected enterprise and public-sector market, frequently addressed alongside Australia through trans-Tasman partners.",
    whenItFits: "Usually partner-led, as part of a wider ANZ plan rather than a standalone direct effort.",
  },
  {
    code: "IN",
    tier: "selective",
    slug: "india",
    name: "India",
    hub: "Mumbai and Bengaluru",
    summary:
      "A large, diverse market with major banks, IT services firms, digital-native companies and global capability centres of multinational enterprises. Price expectations and buying processes vary widely.",
    whenItFits:
      "Where target accounts are clearly defined — for example global capability centres of existing customers — or through partners with established Indian coverage.",
  },
  {
    code: "HK",
    tier: "selective",
    slug: "hong-kong",
    name: "Hong Kong",
    hub: "Hong Kong",
    summary:
      "An international financial centre with banks, insurers, asset managers and regional headquarters, where sector regulation shapes technology risk requirements.",
    whenItFits:
      "For financial-services and regional-headquarters accounts, often in coordination with a vendor's wider Greater China approach.",
  },
  {
    code: "TW",
    tier: "selective",
    slug: "taiwan",
    name: "Taiwan",
    hub: "Taipei and Hsinchu",
    summary:
      "An advanced manufacturing and semiconductor economy with demand for security, data, industrial and infrastructure software. Mandarin-language engagement and local partners are typically important.",
    whenItFits: "Mostly partner-led, or direct for specific manufacturing and technology accounts.",
  },
];

/** Potential partner-led expansion markets — not currently covered. */
export const partnerLedMarkets = [
  { code: "JP", name: "Japan" },
  { code: "KR", name: "South Korea" },
] as const;

/** How the Singapore-based regional model works. */
export const commercialModel = [
  {
    title: "Singapore base",
    body: "Our regional sales leadership operates from Singapore — a hub where many multinational companies run regional operations and where regional buying decisions are often influenced. Coverage elsewhere is through direct engagement on specific accounts or agreed partners.",
  },
  {
    title: "Direct market development",
    body: "Where target accounts are concentrated and deal sizes justify it, we engage enterprise buyers directly: outreach, meetings, opportunity management and negotiation, travelling where needed.",
  },
  {
    title: "Partner-led market development",
    body: "Where buyers expect to purchase locally, or language, regulation and procurement favour local firms, we recruit and work through resellers, distributors and system integrators.",
  },
  {
    title: "Chosen per vendor",
    body: "The mix depends on your technology, target customers and commercial objectives. Most engagements start with Singapore and one or two other markets, then extend as evidence builds.",
  },
];

export const prioritisationCriteria = [
  {
    title: "Product–market fit",
    description: "Where the problem your product solves is most acute, and best understood by buyers.",
  },
  {
    title: "Customer profile",
    description: "Where organisations matching your ICP exist in sufficient number and technical maturity.",
  },
  {
    title: "Commercial maturity",
    description: "Your references, pricing model, support coverage and readiness to work with partners.",
  },
  {
    title: "Regional objectives",
    description: "Your revenue goals, timeline and appetite for investment in the region.",
  },
  {
    title: "Regulatory context",
    description: "Data residency, sector regulation and procurement rules that apply to your category.",
  },
  {
    title: "Partner ecosystem",
    description: "The availability of capable partners in markets where buyers expect to purchase locally.",
  },
];
