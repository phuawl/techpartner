/**
 * Evidence: genuine case studies, research reports and sample deliverables.
 *
 * All three lists are EMPTY and must stay empty until real, approved material
 * exists. While empty, the Insights page shows a transparent statement instead
 * of any placeholder. Never add illustrative or invented entries.
 *
 * To publish an item: add it here, put any file under /public/evidence/, and
 * the Insights page lists it automatically. A dedicated page for a case study
 * can be added later at src/app/case-studies/[slug]/ using the same loader
 * pattern as src/lib/insights.ts.
 */

export type EvidenceKind = "case-study" | "research-report" | "sample-deliverable";

export type EvidenceItem = {
  slug: string;
  kind: EvidenceKind;
  title: string;
  summary: string;
  /** ISO date, e.g. "2027-03-15". */
  date: string;
  /** Internal path (/insights/...) or a file under /public/evidence/. */
  href: string;
  /** Case studies only: set true once the client has approved publication in writing. */
  clientApproved?: boolean;
};

export const evidence: EvidenceItem[] = [];

export const evidenceKinds: Record<EvidenceKind, { plural: string; description: string }> = {
  "case-study": {
    plural: "Case studies",
    description: "Engagements described in detail, published only with the client's written approval.",
  },
  "research-report": {
    plural: "Research reports",
    description: "Market intelligence on Asia-Pacific technology buying, partners and competition.",
  },
  "sample-deliverable": {
    plural: "Sample deliverables",
    description: "Anonymised examples of territory plans, account research and pipeline reviews.",
  },
};

export function publishedEvidence(kind?: EvidenceKind) {
  return evidence
    .filter((e) => (kind ? e.kind === kind : true))
    .filter((e) => e.kind !== "case-study" || e.clientApproved)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const hasEvidence = () => publishedEvidence().length > 0;
