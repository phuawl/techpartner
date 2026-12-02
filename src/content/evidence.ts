/**
 * Credibility assets: genuine case studies and clearly labelled samples.
 *
 * The list is EMPTY and must stay empty until real, approved material exists.
 * While it is empty, nothing is rendered anywhere on the site — there are no
 * placeholder sections. Never add invented client data or achievements.
 *
 * Rules enforced by `publishedEvidence()`:
 *  - Case studies and commercial engagement reports are published only when
 *    `clientApproved` is true (written client approval).
 *  - Samples (market opportunity assessments, channel assessments, commercial
 *    opportunity plans, execution dashboards) must set `illustrative: true`; they are
 *    always labelled "Illustrative sample — not client data". An item that is
 *    not a sample and not illustrative must be genuine work product.
 *
 * To publish: add an entry, place any file under /public/evidence/, and set
 * `href` to that path or an internal page. Items then appear automatically on
 * Insights and, for sample kinds, on the APAC Market Launch Programme page and
 * in the matching slot on the Sample Deliverables page (/resources).
 */

export type EvidenceKind =
  | "research-report"
  | "case-study"
  | "engagement-report"
  | "market-opportunity-assessment"
  | "commercial-opportunity-plan"
  | "execution-dashboard"
  | "channel-assessment";

export type EvidenceItem = {
  slug: string;
  kind: EvidenceKind;
  title: string;
  summary: string;
  /** ISO date, e.g. "2027-03-15". */
  date: string;
  /** Internal path or a file under /public/evidence/. */
  href: string;
  /** Required for case studies and engagement reports. */
  clientApproved?: boolean;
  /** Required for samples built on fictional or anonymised data. */
  illustrative?: boolean;
  /**
   * Optional downloadable file under /public (for example
   * "/evidence/apac-security-buying-2027.pdf"). The build fails if the file
   * does not exist, so a dead download link can never be published.
   */
  download?: { path: string; format: string };
};

export const evidence: EvidenceItem[] = [];

export const evidenceKinds: Record<EvidenceKind, { plural: string; singular: string; description: string; requiresApproval: boolean }> = {
  "research-report": {
    plural: "Research reports",
    singular: "Research report",
    description: "Original Asia-Pacific technology market research, available to download.",
    requiresApproval: false,
  },
  "case-study": {
    plural: "Case studies",
    singular: "Case study",
    description: "Engagements described in detail, published with the client's written approval.",
    requiresApproval: true,
  },
  "engagement-report": {
    plural: "Commercial engagement reports",
    singular: "Engagement report",
    description: "Anonymised or approved reports from completed engagements.",
    requiresApproval: true,
  },
  "market-opportunity-assessment": {
    plural: "Market opportunity assessments",
    singular: "Market opportunity assessment",
    description: "Sample assessments showing how a market opportunity is evaluated.",
    requiresApproval: false,
  },
  "channel-assessment": {
    plural: "Technology channel assessments",
    singular: "Technology channel assessment",
    description: "Sample assessments showing how regional partners are evaluated and prioritised.",
    requiresApproval: false,
  },
  "commercial-opportunity-plan": {
    plural: "Commercial opportunity plans",
    singular: "Commercial opportunity plan",
    description: "Sample plans showing how enterprise opportunities are qualified and progressed.",
    requiresApproval: false,
  },
  "execution-dashboard": {
    plural: "Commercial execution dashboards",
    singular: "Execution dashboard",
    description: "Sample dashboards showing how activity and pipeline are reported.",
    requiresApproval: false,
  },
};

export function publishedEvidence(kinds?: EvidenceKind[]) {
  return evidence
    .filter((e) => (kinds ? kinds.includes(e.kind) : true))
    .filter((e) => !evidenceKinds[e.kind].requiresApproval || e.clientApproved)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const sampleKinds: EvidenceKind[] = [
  "market-opportunity-assessment",
  "commercial-opportunity-plan",
  "execution-dashboard",
  "channel-assessment",
];
