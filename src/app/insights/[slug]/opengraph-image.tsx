import { getAllArticles, getArticle } from "@/lib/insights";
import { renderOgImage, ogSize } from "@/lib/og-image";

export const alt = "ASEAN Technology Partners insight";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  return renderOgImage({ eyebrow: `Insights · ${article?.category ?? ""}`, title: article?.title ?? "Insights" });
}
