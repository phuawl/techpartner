import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { getService, hireVsFractional, serviceHref, type Service, type ServiceSlug } from "@/content/services";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { FaqSection } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";

export function serviceMetadata(slug: ServiceSlug): Metadata {
  const service = getService(slug)!;
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: serviceHref(service.slug),
    hasOwnImage: true,
  });
}

function HeroAside({ service }: { service: Service }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-7">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-md border border-teal/30 bg-teal/10">
          <Icon name={service.icon} className="size-5 text-teal" />
        </span>
        <p className="font-semibold text-white">{service.name}</p>
      </div>
      <p className="label-mono mt-6 text-teal">Outcome</p>
      <p className="mt-2 leading-relaxed text-white/85">{service.outcome}</p>
      <p className="label-mono mt-6 text-teal">Engagement model</p>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-mist">{service.engagementModel}</p>
    </div>
  );
}

/** Shared template for each service page. Routes live in src/app/services/<slug>/page.tsx. */
export function ServicePageView({ slug }: { slug: ServiceSlug }) {
  const service = getService(slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);

  const related = service.related.map((r) => getService(r)!).filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow={service.flagship ? `Flagship service · ${service.name}` : service.name}
        title={service.headline}
        intro={<p>{service.summary}</p>}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path: serviceHref(service.slug) },
        ]}
        aside={<HeroAside service={service} />}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      {/* Context and fit */}
      <Section tone="white" labelledBy="context-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading id="context-title" eyebrow="The challenge" title="Why this matters" />
              <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink-muted">
                {service.intro.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
              <div className="mt-8 border-l-2 border-teal-ink pl-6">
                <h3 className="font-bold text-midnight">Beyond introductions and meetings</h3>
                <p className="mt-2 leading-relaxed text-ink">{service.beyondIntroductions}</p>
              </div>
            </div>
            <aside aria-labelledby="fit-title" className="lg:col-span-5">
              <div className="rounded-lg border border-line bg-canvas p-7 sm:p-8">
                <h2 id="fit-title" className="text-xl font-bold text-midnight">
                  This is likely a fit if…
                </h2>
                <ul className="mt-6 space-y-4">
                  {service.forYouIf.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-ink">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-teal-ink" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* Scope */}
      <Section tone="canvas" labelledBy="scope-title">
        <Container>
          <SectionHeading
            id="scope-title"
            eyebrow="Scope"
            title={service.flagship ? "What we take responsibility for" : "What the engagement covers"}
            intro="Each engagement is scoped to your commercial maturity, regional objectives and the markets in question. The elements below form the typical scope."
          />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
            {service.scope.map((item, i) => (
              <li key={item.title} className="bg-white p-7">
                <span className="label-mono text-teal-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold text-midnight">{item.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">{item.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Deliverables + phases */}
      <Section tone="white" labelledBy="deliverables-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading id="deliverables-title" eyebrow="Deliverables" title="What you receive" />
              <MarkerList items={service.deliverables} className="mt-8 text-ink" />
              <div className="mt-10 rounded-lg border border-line p-6">
                <h3 className="font-bold text-midnight">What we report on</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Leading indicators that show whether the market is responding. We report against agreed measures; we
                  do not guarantee commercial results.
                </p>
                <MarkerList items={service.measures} className="mt-5 text-[0.9375rem] text-ink" />
              </div>
            </div>
            <div className="lg:col-span-7">
              <h3 className="label-mono text-ink-muted">How it runs</h3>
              <ol className="mt-6 border-l border-line-strong">
                {service.phases.map((phase, i) => (
                  <li key={phase.name} className="relative pb-10 pl-8 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="absolute top-1 -left-[7px] size-[13px] rotate-45 border-2 border-teal-ink bg-white"
                    />
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h4 className="text-lg font-bold text-midnight">
                        <span className="sr-only">Phase {i + 1}: </span>
                        {phase.name}
                      </h4>
                      <span className="font-mono text-sm text-teal-ink">{phase.timing}</span>
                    </div>
                    <p className="mt-2 leading-relaxed text-ink-muted">{phase.description}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-sm text-ink-muted">{service.phasesNote}</p>

              <div className="mt-10 rounded-lg bg-midnight p-7 text-white on-dark">
                <h3 className="font-bold">What stays with your team</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  We lead the commercial work. Technical and contractual responsibilities remain with you or your
                  appointed partners.
                </p>
                <ul className="mt-5 space-y-3">
                  {service.vendorResponsibilities.map((r) => (
                    <li key={r} className="flex gap-3 text-[0.9375rem] leading-relaxed text-white/85">
                      <Minus aria-hidden="true" className="mt-1 size-4 shrink-0 text-teal" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {service.flagship && (
        <Section tone="canvas" labelledBy="compare-title">
          <Container>
            <SectionHeading
              id="compare-title"
              eyebrow="Comparison"
              title="Regional hire or fractional sales leadership?"
              intro="Both are valid. The right choice depends on how much evidence of demand you already have."
            />
            <div className="mt-12 overflow-x-auto rounded-lg border border-line bg-white">
              <table className="w-full min-w-[640px] text-left text-[0.9375rem]">
                <caption className="sr-only">Comparison of a permanent regional hire and fractional sales leadership</caption>
                <thead>
                  <tr className="border-b border-line-strong">
                    <th scope="col" className="w-1/4 p-5 font-semibold text-ink-muted">
                      <span className="sr-only">Dimension</span>
                    </th>
                    <th scope="col" className="p-5 font-bold text-midnight">
                      In-house regional hire
                    </th>
                    <th scope="col" className="bg-teal-50 p-5 font-bold text-midnight">
                      Fractional APAC sales leadership
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {hireVsFractional.map((row) => (
                    <tr key={row.dimension} className="border-b border-line last:border-b-0">
                      <th scope="row" className="p-5 align-top font-semibold text-midnight">
                        {row.dimension}
                      </th>
                      <td className="p-5 align-top leading-relaxed text-ink-muted">{row.hire}</td>
                      <td className="bg-teal-50/60 p-5 align-top leading-relaxed text-ink">{row.fractional}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-sm text-ink-muted">
              Read more:{" "}
              <Link
                href="/insights/apac-sales-director-vs-fractional-sales-partner"
                className="font-semibold text-teal-ink underline underline-offset-4"
              >
                Hiring an Asia-Pacific sales director versus engaging a fractional sales partner
              </Link>
            </p>
          </Container>
        </Section>
      )}

      <FaqSection faqs={service.faqs} title={`Questions about ${service.shortName}`} tone={service.flagship ? "white" : "canvas"} />

      {/* Related services */}
      <Section tone="white" labelledBy="related-title" className="border-t border-line !py-16">
        <Container>
          <h2 id="related-title" className="label-mono text-ink-muted">
            Related services
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={serviceHref(r.slug)}
                  className="group flex h-full items-start gap-5 rounded-lg border border-line p-6 transition-colors hover:border-midnight/40"
                >
                  <Icon name={r.icon} className="mt-1 size-6 shrink-0 text-teal-ink" />
                  <span className="flex-1">
                    <span className="block text-lg font-bold text-midnight">{r.name}</span>
                    <span className="mt-1 block leading-relaxed text-ink-muted">{r.headline}</span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-1.5 size-5 shrink-0 text-teal-ink transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand />
      <JsonLd
        data={serviceSchema({ name: service.name, description: service.metaDescription, path: serviceHref(service.slug) })}
      />
    </>
  );
}
