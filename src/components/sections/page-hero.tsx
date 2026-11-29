import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";
import { Container } from "@/components/ui/primitives";

export type Crumb = { name: string; path: string };

/** Dark hero used at the top of every inner page, with breadcrumbs and structured data. */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="on-dark relative isolate overflow-hidden bg-midnight text-white">
      <div aria-hidden="true" className="bg-grid-dark mask-radial absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-56 right-[-15%] -z-10 h-[560px] w-[560px] rounded-full bg-teal/10 blur-[130px]"
      />
      <Container className="pt-10 pb-16 sm:pb-20 lg:pb-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                <ChevronRight aria-hidden="true" className="size-3.5" />
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-white/90">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.path} className="hover:text-white">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className={aside ? "lg:col-span-7" : "lg:col-span-9"}>
            <p className="label-mono animate-rise flex items-center gap-3 text-teal">
              <span aria-hidden="true" className="h-px w-6 bg-teal" />
              {eyebrow}
            </p>
            <h1
              id="page-title"
              className="animate-rise mt-6 text-4xl leading-[1.06] font-extrabold tracking-[-0.03em] [animation-delay:60ms] sm:text-5xl lg:text-[3.6rem]"
            >
              {title}
            </h1>
            {intro && (
              <div className="animate-rise mt-7 max-w-2xl text-lg leading-relaxed text-mist [animation-delay:120ms] sm:text-xl">
                {intro}
              </div>
            )}
            {children && <div className="animate-rise mt-10 [animation-delay:180ms]">{children}</div>}
          </div>
          {aside && <div className="animate-rise [animation-delay:200ms] lg:col-span-5">{aside}</div>}
        </div>
      </Container>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </section>
  );
}
