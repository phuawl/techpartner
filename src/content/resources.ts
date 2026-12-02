/**
 * The four core resources described on the Sample Deliverables page. These are
 * descriptions of structure and purpose, not completed reports.
 *
 * To publish a sample, add it to `src/content/evidence.ts` with the matching
 * `kind` (and put any file under /public/evidence/). It then replaces the
 * "forthcoming" notice for that resource.
 */
import type { IconName } from "@/components/ui/icon";
import type { EvidenceKind } from "./evidence";

export type Resource = {
  id: string;
  name: string;
  icon: IconName;
  sampleKind: EvidenceKind;
  purpose: string;
  /** The decision the deliverable is designed to inform. */
  question: string;
  structure: string[];
  value: string;
  related: { label: string; href: string }[];
};

const validation = { label: "Asia-Pacific Market Validation", href: "/services/asia-pacific-market-validation" };
const sales = { label: "Fractional APAC Sales Leadership", href: "/services/fractional-apac-sales-leadership" };
const channel = { label: "Asia-Pacific Channel Development", href: "/services/asia-pacific-channel-development" };
const programme = { label: "APAC Market Launch Programme", href: "/services/apac-market-launch-programme" };

export const resources: Resource[] = [
  {
    id: "market-opportunity-assessment",
    name: "APAC Market Opportunity Assessment",
    icon: "telescope",
    sampleKind: "market-opportunity-assessment",
    purpose:
      "Establishes whether, where and for which use cases a product can build a commercially viable business in the region.",
    question: "Should we invest in Asia-Pacific, and where first?",
    structure: [
      "Recommendation, with confidence level and assumptions",
      "Product and market readiness",
      "Priority use cases and the problems behind them",
      "Target segments and named accounts",
      "Competitive positioning",
      "Demand evidence from buyer and partner conversations",
      "Risks and recommended next steps",
    ],
    value:
      "Gives leadership a decision basis that separates evidence from estimate, before committing headcount or partner agreements.",
    related: [validation, programme],
  },
  {
    id: "technology-channel-assessment",
    name: "Technology Channel Assessment",
    icon: "network",
    sampleKind: "channel-assessment",
    purpose: "Determines which partner model, and which partners, could realistically create and deliver revenue.",
    question: "Which partners should we recruit, reactivate or set aside?",
    structure: [
      "Current channel position and potential conflicts",
      "Recommended partner model by market",
      "Partner long-list and short-list",
      "Portfolio and capability assessment",
      "Commercial alignment: roles, margins and rules of engagement",
      "Activation priorities and joint account candidates",
      "Recommendation and performance measures",
    ],
    value: "Replaces a list of company names with a view of each partner's capability, fit and likely commitment.",
    related: [channel],
  },
  {
    id: "enterprise-commercial-opportunity-plan",
    name: "Enterprise Commercial Opportunity Plan",
    icon: "target",
    sampleKind: "commercial-opportunity-plan",
    purpose: "Turns priority accounts and early interest into a plan for qualifying and progressing real opportunities.",
    question: "Which opportunities justify effort, and what happens next in each?",
    structure: [
      "Account and segment priorities",
      "Stakeholder map: technical, business and economic decision-makers",
      "Technical fit and commercial qualification",
      "Evaluation plan: vendor-led demonstrations, proofs of concept and success criteria",
      "Mutual action plan and procurement path",
      "Competition, risks and next actions",
    ],
    value: "Directs vendor engineering and leadership time to opportunities where there is evidence of a real purchase.",
    related: [sales],
  },
  {
    id: "90-day-commercial-execution-dashboard",
    name: "90-Day Commercial Execution Dashboard",
    icon: "gauge",
    sampleKind: "execution-dashboard",
    purpose: "Brings activity, demand evidence and pipeline through the 90-day programme into one view.",
    question: "Is the market responding, and what should we change?",
    structure: [
      "Activity against the agreed plan",
      "Accounts and stakeholders engaged",
      "Qualification status and opportunity stages",
      "Partner engagement and portfolio alignment",
      "Buyer feedback and reasons for disqualification or loss",
      "Reviews and decisions at days 30, 60 and 90",
    ],
    value:
      "Shows leading indicators early, so decisions about the market do not wait for revenue. It reports evidence and does not promise outcomes.",
    related: [programme],
  },
];
