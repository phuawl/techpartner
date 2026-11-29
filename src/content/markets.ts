/**
 * Initial priority markets. These are target markets — not locations where
 * the company maintains offices or dedicated personnel. Descriptions are
 * general commercial observations, not statistical claims.
 */
export type Market = {
  code: "SG" | "MY" | "ID" | "TH" | "VN" | "PH";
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
    slug: "singapore",
    name: "Singapore",
    hub: "Singapore",
    role: "Regional hub and our home base",
    summary:
      "Many multinational companies run Asia–Pacific or Southeast Asia operations from Singapore, so regional buying decisions and budgets are often influenced here. A technically sophisticated market and, for many vendors, the natural first step.",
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
      "Proximity to Singapore makes Malaysia a practical early second market for many vendors.",
    ],
  },
  {
    code: "ID",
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
