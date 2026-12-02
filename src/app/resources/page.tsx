import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { publishedEvidence } from "@/content/evidence";
import { resources, type Resource } from "@/content/resources";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { assertDownloadsExist, EvidenceCard } from "@/components/credibility/evidence";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, Container, Section } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Sample Deliverables for APAC Growth",
  description:
    "The purpose, structure and value of four commercial deliverables: market opportunity, channel assessment, opportunity plan and 90-day dashboard.",
  path: "/resources",
});

/** Published samples for a resource, or a plain statement that none exists yet. */
function SampleSlot({ resource }: { resource: Resource }) {
  const samples = publishedEvidence([resource.sampleKind]);
  if (samples.length === 0) {
    return (
      <div className="flex gap-3 rounded-md border border-dashed border-line-strong bg-canvas p-5">
        <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ink-muted" />
        <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
          <span className="font-semibold text-midnight">Sample forthcoming.</span> No sample report is available to
          download yet.
        </p>
      </div>
    );
  }
  assertDownloadsExist(samples);
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {samples.map((s) => (
        <li key={s.slug}>
          <EvidenceCard item={s} />
        </li>
      ))}
    </ul>
  );
}

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources · Sample deliverables"
        title="What a structured commercial decision should contain."
        intro={
          <p>
            Four deliverables that frame decisions about markets, channels, opportunities and execution. Each is
            described here by purpose, structure and value, and is scoped to the engagement it supports.
          </p>
        }
        crumbs={[{ name: "Resources", path: "/resources" }]}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      <Section tone="canvas" labelledBy="resources-title" className="!pt-14">
        <Container>
          <h2 id="resources-title" className="sr-only">
            Four core deliverables
          </h2>
          <nav aria-label="Deliverables">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 border-y border-line py-5">
              {resources.map((r) => (
                <li key={r.id}>
                  <Link href={`#${r.id}`} className="text-[0.9375rem] font-semibold text-teal-ink hover:underline">
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 space-y-6">
            {resources.map((r, i) => (
              <article
                key={r.id}
                id={r.id}
                aria-labelledby={`${r.id}-title`}
                className="scroll-mt-28 overflow-hidden rounded-lg border border-line bg-white"
              >
                <div className="grid lg:grid-cols-12">
                  <div className="on-dark relative bg-midnight p-8 text-white lg:col-span-5">
                    <div aria-hidden="true" className="bg-grid-dark absolute inset-0 opacity-70" />
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <span className="flex size-12 items-center justify-center rounded-md border border-teal/30 bg-teal/10">
                          <Icon name={r.icon} className="size-6 text-teal" />
                        </span>
                        <span className="label-mono text-white/50">
                          {String(i + 1).padStart(2, "0")} / {String(resources.length).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 id={`${r.id}-title`} className="mt-8 text-2xl leading-tight font-bold">
                        {r.name}
                      </h3>
                      <p className="label-mono mt-7 text-teal">Purpose</p>
                      <p className="mt-2 leading-relaxed text-mist">{r.purpose}</p>
                      <p className="label-mono mt-6 text-teal">Decision it informs</p>
                      <p className="mt-2 text-lg leading-snug font-semibold">{r.question}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-8 p-8 lg:col-span-7">
                    <div>
                      <h4 className="label-mono text-ink-muted">Structure</h4>
                      <ol className="mt-4">
                        {r.structure.map((item, n) => (
                          <li key={item} className="flex gap-4 border-t border-line py-2.5 text-[0.9375rem] text-ink">
                            <span className="label-mono pt-0.5 text-teal-ink">{String(n + 1).padStart(2, "0")}</span>
                            {item}
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <h4 className="label-mono text-teal-ink">Value</h4>
                      <p className="mt-3 leading-relaxed text-ink">{r.value}</p>
                      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                        {r.related.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-teal-ink hover:underline"
                            >
                              {link.label}
                              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <SampleSlot resource={r} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Structures are indicative and agreed for each engagement. Samples will be published only when they exist:
            illustrative samples will be labelled as such, and client material will appear only with written approval.
          </p>
        </Container>
      </Section>

      <CtaBand
        title="Which decision are you working towards?"
        body="Tell us what your leadership team needs to decide about Asia-Pacific, and we will explain which deliverables would support it."
      />
    </>
  );
}
