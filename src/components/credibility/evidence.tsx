import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { evidenceKinds, publishedEvidence, type EvidenceItem, type EvidenceKind } from "@/content/evidence";
import { formatDate } from "@/lib/insights";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";

/** Label required on every sample built from fictional or anonymised data. */
export function IllustrativeLabel() {
  return (
    <span className="label-mono inline-block border border-warning/40 bg-warning-50 px-2 py-1 text-warning">
      Illustrative sample — not client data
    </span>
  );
}

/** Fails the build if a published item points at a download that does not exist. */
export function assertDownloadsExist(items: EvidenceItem[]) {
  for (const e of items) {
    if (e.download && !existsSync(join(process.cwd(), "public", e.download.path))) {
      throw new Error(`Evidence "${e.slug}" links to a missing download: public${e.download.path}`);
    }
  }
}

export function EvidenceCard({ item }: { item: EvidenceItem }) {
  return (
    <article className="group relative flex h-full flex-col rounded-lg border border-line bg-white p-7 transition-colors hover:border-midnight/40">
      <p className="label-mono text-teal-ink">{evidenceKinds[item.kind].singular}</p>
      <h3 className="mt-4 text-xl leading-snug font-bold text-midnight">
        <Link href={item.href} className="after:absolute after:inset-0 after:rounded-lg">
          {item.title}
        </Link>
      </h3>
      <p className="mt-3 leading-relaxed text-ink-muted">{item.summary}</p>
      {item.illustrative && (
        <div className="mt-4">
          <IllustrativeLabel />
        </div>
      )}
      {item.download && (
        <a
          href={item.download.path}
          download
          className="relative z-10 mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-ink hover:underline"
        >
          <Download aria-hidden="true" className="size-4" />
          Download ({item.download.format})
        </a>
      )}
      <div className="mt-auto flex items-center justify-between pt-6 text-sm text-ink-muted">
        <time dateTime={item.date}>{formatDate(item.date)}</time>
        <ArrowRight aria-hidden="true" className="size-4 text-teal-ink transition-transform group-hover:translate-x-0.5" />
      </div>
    </article>
  );
}

/**
 * Renders genuine credibility assets, grouped by type. Returns null when no
 * item qualifies for publication, so the site never shows an empty section.
 */
export function EvidenceSection({
  kinds,
  eyebrow = "Evidence",
  title = "Work product and results.",
  intro,
  tone = "white",
}: {
  kinds?: EvidenceKind[];
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: "white" | "canvas";
}) {
  const items = publishedEvidence(kinds);
  if (items.length === 0) return null;
  assertDownloadsExist(items);
  return (
    <Section tone={tone} labelledBy="evidence-title">
      <Container>
        <SectionHeading id="evidence-title" eyebrow={eyebrow} title={title} intro={intro} />
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((e) => (
            <li key={e.slug}>
              <EvidenceCard item={e} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export type PipelineStage = { name: string; count: number; value?: string };

/**
 * Pipeline dashboard frame for sample or approved reporting. It takes data as
 * props and always renders the illustrative label when `illustrative` is set.
 * It is not used on any page until real or clearly labelled sample data is
 * supplied.
 */
export function PipelineDashboard({
  title,
  stages,
  illustrative,
}: {
  title: string;
  stages: PipelineStage[];
  illustrative: boolean;
}) {
  const max = Math.max(...stages.map((s) => s.count), 1);
  return (
    <figure className="rounded-lg border border-line bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <figcaption className="font-bold text-midnight">{title}</figcaption>
        {illustrative && <IllustrativeLabel />}
      </div>
      <ul className="mt-6 space-y-3">
        {stages.map((s) => (
          <li key={s.name} className="grid grid-cols-[8rem_1fr_auto] items-center gap-4 text-sm">
            <span className="text-ink-muted">{s.name}</span>
            <span className="h-2.5 bg-canvas">
              <span className="block h-full bg-teal-ink" style={{ width: `${(s.count / max) * 100}%` }} />
            </span>
            <span className="font-mono text-ink">
              {s.count}
              {s.value ? ` · ${s.value}` : ""}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
