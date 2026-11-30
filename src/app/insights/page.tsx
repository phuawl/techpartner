import type { Metadata } from "next";
import Link from "next/link";
import { insightTopics } from "@/content/insight-topics";
import { evidenceKinds, publishedEvidence, type EvidenceKind } from "@/content/evidence";
import { formatDate } from "@/lib/insights";
import { getAllArticles } from "@/lib/insights";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { ArticleCard } from "@/components/sections/insights-preview";
import { CtaBand } from "@/components/sections/cta-band";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Insights: Asia-Pacific Technology Intelligence",
  description:
    "Practical perspectives for enterprise technology vendors on Asia-Pacific market entry, regional sales leadership, partner ecosystems and enterprise technology buying, from a Singapore base.",
  path: "/insights",
});

export default function InsightsPage() {
  const articles = getAllArticles();
  const counts = new Map<string, number>();
  for (const a of articles) if (a.topic) counts.set(a.topic, (counts.get(a.topic) ?? 0) + 1);

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Asia-Pacific Technology Intelligence."
        intro={
          <p>
            Practical perspectives for international enterprise technology vendors on selling into Asia-Pacific.
            Our articles set out strategic observations from enterprise sales practice. We do not publish invented
            statistics, interviews or research findings.
          </p>
        }
        crumbs={[{ name: "Insights", path: "/insights" }]}
      />

      <Section tone="canvas" labelledBy="articles-title">
        <Container>
          <h2 id="articles-title" className="label-mono text-ink-muted">
            Latest
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="white" labelledBy="evidence-title" className="!pb-0">
        <Container>
          <SectionHeading
            id="evidence-title"
            eyebrow="Evidence"
            title="Case studies, research and sample deliverables."
            intro="We publish these only when they are genuine and, for case studies, approved in writing by the client. Nothing here is illustrative."
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
            {(Object.keys(evidenceKinds) as EvidenceKind[]).map((kind) => {
              const items = publishedEvidence(kind);
              return (
                <div key={kind} className="bg-white p-7">
                  <h3 className="text-lg font-bold text-midnight">{evidenceKinds[kind].plural}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{evidenceKinds[kind].description}</p>
                  {items.length > 0 ? (
                    <ul className="mt-5 space-y-3 border-t border-line pt-5">
                      {items.map((e) => (
                        <li key={e.slug}>
                          <Link href={e.href} className="font-semibold text-teal-ink hover:underline">
                            {e.title}
                          </Link>
                          <p className="text-sm text-ink-muted">{formatDate(e.date)}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="label-mono mt-5 border-t border-line pt-5 text-ink-muted">
                      None published yet
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section tone="white" labelledBy="topics-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="topics-title"
              eyebrow="Coverage"
              title="What we write about."
              intro="Seven areas where international vendors most often need clearer, ground-level perspective on the region."
              className="lg:col-span-4"
            />
            <ul className="divide-y divide-line border-y border-line lg:col-span-8">
              {insightTopics.map((t) => {
                const n = counts.get(t.id) ?? 0;
                return (
                  <li key={t.id} className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:gap-8">
                    <div>
                      <h3 className="font-bold text-midnight">{t.name}</h3>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-muted">{t.description}</p>
                    </div>
                    <span className={`label-mono self-start sm:pt-1 ${n > 0 ? "text-teal-ink" : "text-ink-muted"}`}>
                      {n > 0 ? `${n} published` : "In development"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
