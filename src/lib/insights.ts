import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { Marked } from "marked";
import { getTopic } from "@/content/insight-topics";

/**
 * Insights are Markdown files in /content/insights with a small front-matter
 * block. They are read and rendered at build time (static generation).
 *
 * Front matter supports simple `key: value` pairs and `key: [a, b]` lists.
 *
 * Content types: `type: article` (default), `market-intelligence`,
 * `research-report`, `country-analysis` or `brief`. Any of them may link a downloadable file with `resource: /downloads/file.pdf`
 * (place the file under /public/downloads). `topic` must match an id in
 * src/content/insight-topics.ts.
 */
export type ContentType = "article" | "market-intelligence" | "research-report" | "country-analysis" | "brief";

export const contentTypeLabels: Record<ContentType, string> = {
  article: "Article",
  "market-intelligence": "Market intelligence",
  "research-report": "Research report",
  "country-analysis": "Country analysis",
  brief: "Brief",
};
export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  /** Optional shorter title and description for search results. */
  seoTitle?: string;
  metaDescription?: string;
  date: string;
  updated?: string;
  category: string;
  topic?: string;
  type: ContentType;
  resource?: string;
  tags: string[];
  readingMinutes: number;
  /** Optional preview sentence shown on cards. */
  excerpt: string;
};

export type Article = ArticleMeta & { html: string };

const CONTENT_DIR = join(process.cwd(), "content", "insights");

function parseFrontMatter(source: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  if (!match) throw new Error("Insight is missing a front-matter block");
  const data: Record<string, string | string[]> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line.trim());
    if (!kv) continue;
    const [, key, raw] = kv;
    const value = raw.trim();
    if (value.startsWith("[") && value.endsWith("]")) {
      data[key] = value
        .slice(1, -1)
        .split(",")
        .map((v) => v.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      data[key] = value.replace(/^["']|["']$/g, "");
    }
  }
  return { data, body: match[2] };
}

const marked = new Marked({ gfm: true });

/** Renders trusted, repository-authored Markdown. Tables are wrapped so they scroll on small screens. */
function render(body: string) {
  const html = marked.parse(body, { async: false }) as string;
  return html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");
}

function readingMinutes(text: string) {
  const words = text.replace(/[#>*_`[\]()-]/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

type LoadedArticle = Article & { draft: boolean; order: number };

function loadAll(): Article[] {
  const files = readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));
  const articles: LoadedArticle[] = files.map((file) => {
    const source = readFileSync(join(CONTENT_DIR, file), "utf8");
    const { data, body } = parseFrontMatter(source);
    const slug = file.replace(/\.md$/, "");
    const str = (k: string) => (typeof data[k] === "string" ? (data[k] as string) : "");
    if (!str("title") || !str("date")) throw new Error(`Insight ${file} needs a title and date`);
    if (str("topic") && !getTopic(str("topic"))) {
      throw new Error(`Insight ${file} uses an unknown topic: ${str("topic")}`);
    }
    // A linked download must exist, so a dead link can never be published.
    if (str("resource") && !existsSync(join(process.cwd(), "public", str("resource")))) {
      throw new Error(`Insight ${file} links to a missing download: public${str("resource")}`);
    }
    return {
      slug,
      title: str("title"),
      description: str("description"),
      seoTitle: str("seoTitle") || undefined,
      metaDescription: str("metaDescription") || undefined,
      excerpt: str("excerpt") || str("description"),
      date: str("date"),
      updated: str("updated") || undefined,
      category: str("category") || "Insight",
      topic: str("topic") || undefined,
      type: (str("type") in contentTypeLabels ? str("type") : "article") as ContentType,
      resource: str("resource").startsWith("/") ? str("resource") : undefined,
      tags: Array.isArray(data.tags) ? data.tags : [],
      readingMinutes: readingMinutes(body),
      html: render(body),
      draft: str("draft") === "true",
      order: Number(str("order") || 0),
    };
  });
  return articles
    .filter((a) => !a.draft)
    .sort((a, b) => a.order - b.order || b.date.localeCompare(a.date))
    .map((a) => ({
      slug: a.slug,
      title: a.title,
      description: a.description,
      seoTitle: a.seoTitle,
      metaDescription: a.metaDescription,
      excerpt: a.excerpt,
      date: a.date,
      updated: a.updated,
      category: a.category,
      topic: a.topic,
      type: a.type,
      resource: a.resource,
      tags: a.tags,
      readingMinutes: a.readingMinutes,
      html: a.html,
    }));
}

export function getAllArticles(): ArticleMeta[] {
  return loadAll().map((a) => {
    const meta: ArticleMeta & { html?: string } = { ...a };
    delete meta.html;
    return meta;
  });
}

export function getArticle(slug: string): Article | undefined {
  return loadAll().find((a) => a.slug === slug);
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-SG", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}
