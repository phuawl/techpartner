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
 *  - Samples (market opportunity reports, target-account strategies, pipeline
 *    dashboards, channel frameworks) must set `illustrative: true`; they are
 *    always labelled "Illustrative sample — not client data". An item that is
 *    not a sample and not illustrative must be genuine work product.
 *
 * To publish: add an entry, place any file under /public/evidence/, and set
 * `href` to that path or an internal page. Items then appear automatically on
 * Insights and, for sample kinds, on the APAC Market Launch Programme page.
 */

export type EvidenceKind =
  | "research-report"
  | "case-study"
  | "engagement-report"
  | "market-opportunity-report"
  | "target-account-strategy"
  | "pipeline-dashboard"
  | "channel-framework";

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
  "market-opportunity-report": {
    plural: "Market opportunity reports",
    singular: "Market opportunity report",
    description: "Sample reports showing how a market opportunity is assessed.",
    requiresApproval: false,
  },
  "target-account-strategy": {
    plural: "Target-account strategies",
    singular: "Target-account strategy",
    description: "Sample account plans showing how enterprise targets are researched and approached.",
    requiresApproval: false,
  },
  "pipeline-dashboard": {
    plural: "Pipeline dashboards",
    singular: "Pipeline dashboard",
    description: "Sample dashboards showing how pipeline and activity are reported.",
    requiresApproval: false,
  },
  "channel-framework": {
    plural: "Channel development frameworks",
    singular: "Channel framework",
    description: "Frameworks for selecting, qualifying and activating regional partners.",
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
  "market-opportunity-report",
  "target-account-strategy",
  "pipeline-dashboard",
  "channel-framework",
];
