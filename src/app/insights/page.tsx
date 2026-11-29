import type { Metadata } from "next";
import { getAllArticles } from "@/lib/insights";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { ArticleCard } from "@/components/sections/insights-preview";
import { CtaBand } from "@/components/sections/cta-band";
import { Container, Section } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Insights: ASEAN Market Entry, Sales Leadership & Channel Strategy",
  description:
    "Practical perspectives for enterprise technology vendors on Southeast Asian market entry, regional sales leadership, fractional sales partners and channel development.",
  path: "/insights",
});

export default function InsightsPage() {
  const articles = getAllArticles();
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Practical thinking on Southeast Asian expansion."
        intro={
          <p>
            Perspectives on market entry, regional sales leadership and channel strategy for enterprise technology
            vendors. Our articles set out general strategic observations from enterprise sales practice; where we
            state facts, we keep them verifiable, and we do not publish invented statistics.
          </p>
        }
        crumbs={[{ name: "Insights", path: "/insights" }]}
      />
      <Section tone="canvas" labelledBy="articles-title">
        <Container>
          <h2 id="articles-title" className="sr-only">
            All articles
          </h2>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
