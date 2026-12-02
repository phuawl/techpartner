import type { Metadata } from "next";
import Link from "next/link";
import { insightGroups, insightTopics } from "@/content/insight-topics";
import { EvidenceSection } from "@/components/credibility/evidence";
import { getAllArticles } from "@/lib/insights";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { ArticleCard } from "@/components/sections/insights-preview";
import { CtaBand } from "@/components/sections/cta-band";
import { Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "APAC Enterprise Technology Intelligence",
  description:
    "Perspectives on enterprise technology commercialisation in Asia-Pacific: market entry, sales leadership, channel strategy and planned research areas.",
  path: "/insights",
});

export default function InsightsPage() {
  const articles = getAllArticles();

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Asia-Pacific Enterprise Technology Intelligence."
        intro={
          <p>
            Insights is the foundation of an intelligence capability we are building for enterprise technology vendors.
            Today it holds perspective articles drawn from enterprise sales practice. They are not research findings,
            and research will be published only when real evidence supports it.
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

      <EvidenceSection eyebrow="Evidence" title="Case studies, reports and samples." intro="Genuine, approved material only." tone="canvas" />

      <Section tone="white" labelledBy="topics-title">
        <Container>
          <SectionHeading
            id="topics-title"
            eyebrow="Research coverage"
            title="The areas we intend to cover."
            intro="Published articles are listed under their area. Areas marked as planned have no published content yet."
          />
          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-10">
            {insightGroups.map((group) => (
              <div key={group.id}>
                <h3 className="label-mono text-teal-ink">{group.name}</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {insightTopics
                    .filter((t) => t.group === group.id)
                    .map((t) => {
                      const published = articles.filter((a) => a.topic === t.id);
                      return (
                        <li key={t.id} id={t.id} className="scroll-mt-28 py-5">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                            <h4 className="font-bold text-midnight">{t.name}</h4>
                            <span className={`label-mono ${published.length ? "text-teal-ink" : "text-ink-muted"}`}>
                              {published.length ? `${published.length} published` : "Planned"}
                            </span>
                          </div>
                          <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-muted">{t.description}</p>
                          {published.length > 0 && (
                            <ul className="mt-3 space-y-1.5">
                              {published.map((a) => (
                                <li key={a.slug}>
                                  <Link
                                    href={`/insights/${a.slug}`}
                                    className="text-[0.9375rem] font-semibold text-teal-ink underline-offset-4 hover:underline"
                                  >
                                    {a.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </div>
          <TextLink href="/resources" className="mt-10">
            Sample deliverables and their structure
          </TextLink>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
