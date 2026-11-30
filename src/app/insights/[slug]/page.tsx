import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, Download } from "lucide-react";
import { siteConfig } from "@/config/site";
import { primaryCta } from "@/content/navigation";
import { contentTypeLabels, formatDate, getAllArticles, getArticle } from "@/lib/insights";
import { buildMetadata } from "@/lib/metadata";
import { articleSchema, breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { ArticleCard } from "@/components/sections/insights-preview";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, Container } from "@/components/ui/primitives";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.seoTitle ?? article.title,
    description: article.metaDescription ?? article.description,
    path: `/insights/${article.slug}`,
    absoluteTitle: true,
    type: "article",
    publishedTime: article.date,
    hasOwnImage: true,
  });
}

/**
 * Article content depends on the URL slug, so it renders behind Suspense:
 * the shared App Shell shows a placeholder while the prerendered article
 * streams in on client navigation. Direct visits receive full static HTML.
 */
export default function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <ArticleView params={params} />
    </Suspense>
  );
}

function ArticleSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading article">
      <div className="on-dark bg-midnight">
        <Container className="pt-10 pb-16 sm:pb-20">
          <div className="h-4 w-48 rounded bg-white/10" />
          <div className="mt-14 h-3 w-32 rounded bg-teal/30" />
          <div className="mt-6 h-12 max-w-3xl rounded bg-white/10" />
          <div className="mt-3 h-12 max-w-xl rounded bg-white/10" />
          <div className="mt-8 h-5 max-w-2xl rounded bg-white/5" />
        </Container>
      </div>
      <Container className="space-y-4 py-16">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-4 max-w-3xl rounded bg-canvas" />
        ))}
      </Container>
    </div>
  );
}

async function ArticleView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const path = `/insights/${article.slug}`;
  const others = getAllArticles().filter((a) => a.slug !== article.slug);

  return (
    <>
      <article aria-labelledby="article-title">
        <header className="on-dark relative isolate overflow-hidden bg-midnight text-white">
          <div aria-hidden="true" className="bg-grid-dark mask-radial absolute inset-0 -z-10" />
          <Container className="pt-10 pb-16 sm:pb-20">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden="true" className="size-3.5" />
                  <Link href="/insights" className="hover:text-white">
                    Insights
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden="true" className="size-3.5" />
                  <span aria-current="page" className="line-clamp-1 text-white/90">
                    {article.title}
                  </span>
                </li>
              </ol>
            </nav>
            <div className="mt-14 max-w-4xl">
              <p className="label-mono animate-rise flex items-center gap-3 text-teal">
                <span aria-hidden="true" className="h-px w-6 bg-teal" />
                {article.type === "article" ? article.category : contentTypeLabels[article.type]}
              </p>
              <h1
                id="article-title"
                className="animate-rise mt-6 text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] [animation-delay:60ms] sm:text-5xl"
              >
                {article.title}
              </h1>
              <p className="animate-rise mt-6 max-w-3xl text-lg leading-relaxed text-mist [animation-delay:120ms]">
                {article.description}
              </p>
              <p className="mt-8 flex flex-wrap gap-x-3 gap-y-1 text-sm text-white/60">
                <span>{siteConfig.name}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={article.date}>{formatDate(article.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{article.readingMinutes} min read</span>
              </p>
            </div>
          </Container>
        </header>

        <Container className="py-16 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="prose-article lg:col-span-8" dangerouslySetInnerHTML={{ __html: article.html }} />
            <aside aria-label="Next step" className="lg:col-span-4">
              <div className="rounded-lg border border-line bg-canvas p-7 lg:sticky lg:top-28">
                <p className="label-mono text-teal-ink">Complimentary · 30 minutes</p>
                <p className="mt-3 text-lg font-bold text-midnight">Book an introductory call</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">
                  A conversation about your product, your regional ambitions and whether we can help.
                </p>
                <ButtonLink href={primaryCta.href} variant="dark" className="mt-6 w-full">
                  Get in touch
                </ButtonLink>
                {article.resource && (
                  <a
                    href={article.resource}
                    download
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-line-strong px-5 py-3 text-[0.9375rem] font-semibold text-midnight hover:border-midnight"
                  >
                    <Download aria-hidden="true" className="size-4" />
                    Download the full report
                  </a>
                )}
                {article.tags.length > 0 && (
                  <div className="mt-7 border-t border-line pt-5">
                    <p className="label-mono text-ink-muted">Topics</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink">{article.tags.join(" · ")}</p>
                  </div>
                )}
              </div>
            </aside>
          </div>
          <Link
            href="/insights"
            className="mt-14 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-teal-ink hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All insights
          </Link>
        </Container>
      </article>

      {others.length > 0 && (
        <section aria-labelledby="more-title" className="border-t border-line bg-canvas py-16 sm:py-20">
          <Container>
            <h2 id="more-title" className="text-2xl font-bold text-midnight">
              More insights
            </h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {others.slice(0, 2).map((a) => (
                <li key={a.slug}>
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand />
      <JsonLd
        data={[
          articleSchema({
            title: article.title,
            description: article.description,
            path,
            datePublished: article.date,
            dateModified: article.updated,
          }),
          breadcrumbSchema([
            { name: "Insights", path: "/insights" },
            { name: article.title, path },
          ]),
        ]}
      />
    </>
  );
}
