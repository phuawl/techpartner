import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { contentTypeLabels, formatDate, type ArticleMeta } from "@/lib/insights";
import { Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

export function ArticleCard({ article, index }: { article: ArticleMeta; index?: number }) {
  return (
    <article className="group relative flex h-full flex-col rounded-lg border border-line bg-white p-7 transition-colors hover:border-midnight/40">
      <div className="flex items-center justify-between gap-4">
        <span className="label-mono text-teal-ink">
          {article.type === "article" ? article.category : contentTypeLabels[article.type]}
        </span>
        {typeof index === "number" && (
          <span className="label-mono text-ink-muted">{String(index + 1).padStart(2, "0")}</span>
        )}
      </div>
      <h3 className="mt-6 text-xl leading-snug font-bold text-midnight">
        <Link
          href={`/insights/${article.slug}`}
          prefetch={true}
          className="after:absolute after:inset-0 after:rounded-lg"
        >
          {article.title}
        </Link>
      </h3>
      <p className="mt-4 leading-relaxed text-ink-muted">{article.excerpt}</p>
      <div className="mt-auto flex items-center justify-between pt-8 text-sm text-ink-muted">
        <span>
          <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.readingMinutes} min read
        </span>
        <ArrowRight
          aria-hidden="true"
          className="size-4 text-teal-ink transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </div>
    </article>
  );
}

export function InsightsPreviewSection({ articles }: { articles: ArticleMeta[] }) {
  return (
    <Section tone="canvas" labelledBy="insights-title">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="insights-title"
            eyebrow="Insights · Asia-Pacific Enterprise Technology Intelligence"
            title="Practical thinking on Asia-Pacific expansion."
          />
          <TextLink href="/insights" className="shrink-0">
            All insights
          </TextLink>
        </div>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {articles.slice(0, 3).map((a, i) => (
            <li key={a.slug}>
              <ArticleCard article={a} index={i} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
