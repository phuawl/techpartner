import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { launchProgramme as lp } from "@/content/launch-programme";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { LaunchTimeline } from "@/components/sections/launch-programme";
import { FaqSection } from "@/components/sections/faq";
import { EvidenceSection } from "@/components/credibility/evidence";
import { sampleKinds } from "@/content/evidence";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, Container, MarkerList, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: lp.metaTitle,
  description: lp.metaDescription,
  path: lp.href,
  hasOwnImage: true,
});

export default function LaunchProgrammePage() {
  return (
    <>
      <PageHero
        eyebrow={lp.name}
        title={lp.headline}
        intro={<p>{lp.summary}</p>}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: lp.name, path: lp.href },
        ]}
        aside={
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-7">
            <p className="label-mono text-teal">Designed for</p>
            <ul className="mt-5 space-y-3.5">
              {lp.forWhom.map((f) => (
                <li key={f} className="flex gap-3 text-[0.9375rem] leading-relaxed text-white/85">
                  <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      <section aria-label="Programme at a glance" className="border-b border-line bg-canvas">
        <Container>
          <dl className="grid divide-line sm:grid-cols-2 lg:grid-cols-5 lg:divide-x">
            {lp.atAGlance.map((g, i) => (
              <div key={g.label} className={`py-6 lg:px-6 ${i === 0 ? "lg:pl-0" : ""}`}>
                <dt className="label-mono text-teal-ink">{g.label}</dt>
                <dd className="mt-2 text-[0.9375rem] leading-snug font-semibold text-midnight">{g.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section tone="white" labelledBy="structure-title">
        <Container>
          <SectionHeading
            id="structure-title"
            eyebrow="Illustrative 90-day structure"
            title="Three phases, three named deliverables."
            intro="Each phase ends with a named deliverable and a review, so you can adjust markets, accounts or messaging based on what the market is saying."
          />
          <div className="mt-14">
            <LaunchTimeline detailed />
          </div>
          <TextLink href="/resources" className="mt-10">
            How our core deliverables are structured
          </TextLink>
          <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
            <div className="bg-white p-7">
              <p className="label-mono text-teal-ink">What we commit to</p>
              <p className="mt-2 text-sm text-ink-muted">Activities and deliverables, reported weekly.</p>
              <ul className="mt-5 space-y-3">
                {lp.weCommitTo.map((c) => (
                  <li key={c} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-teal-ink" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-canvas p-7">
              <p className="label-mono text-ink-muted">What we do not guarantee</p>
              <p className="mt-2 text-sm text-ink-muted">
                These depend on product–market fit, pricing, competition and buyer timing.
              </p>
              <ul className="mt-5 space-y-3">
                {lp.notGuaranteed.map((c) => (
                  <li key={c} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-muted">
                    <X aria-hidden="true" className="mt-1 size-4 shrink-0 text-ink-muted" />
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-ink-muted">{lp.terms}</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" labelledBy="package-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="package-title"
              eyebrow="At day 90"
              title="What you will have."
              intro="A complete, documented picture of the market and your pipeline in it — ready for your leadership team to act on."
              className="lg:col-span-5"
            />
            <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
              {lp.day90Package.map((d, i) => (
                <li key={d} className="flex gap-4 border-t border-line py-4">
                  <span className="label-mono pt-0.5 text-teal-ink">{String(i + 1).padStart(2, "0")}</span>
                  <span className="leading-snug font-semibold text-midnight">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="canvas" labelledBy="start-title">
        <Container>
          <SectionHeading id="start-title" eyebrow="How to start" title="From first call to day 1." />
          <ol className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {lp.howToStart.map((h) => (
              <li key={h.step} className="border-t-2 border-teal pt-5">
                <span className="label-mono text-teal-ink">{h.step}</span>
                <h3 className="mt-3 text-lg font-bold text-midnight">{h.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{h.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <ButtonLink href={primaryCta.href} variant="dark">
              {primaryCta.label}
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <Section tone="white" labelledBy="provide-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading id="provide-title" eyebrow="Working together" title="What we need from you." />
              <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                The programme moves fastest when your team treats it as part of your own sales organisation.
              </p>
              <MarkerList items={lp.vendorProvides} className="mt-8 text-ink" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-midnight">After day 90</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {lp.afterward.map((a) => (
                  <li key={a.title} className="py-5">
                    {a.href ? (
                      <Link href={a.href} className="group flex items-start justify-between gap-6">
                        <span>
                          <span className="block font-bold text-midnight">{a.title}</span>
                          <span className="mt-1 block leading-relaxed text-ink-muted">{a.body}</span>
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          className="mt-1 size-5 shrink-0 text-teal-ink transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    ) : (
                      <>
                        <span className="block font-bold text-midnight">{a.title}</span>
                        <span className="mt-1 block leading-relaxed text-ink-muted">{a.body}</span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <EvidenceSection kinds={sampleKinds} eyebrow="Sample deliverables" title="See what a deliverable looks like." tone="canvas" />

      <FaqSection faqs={lp.faqs} title="Questions about the programme" />

      <CtaBand
        title="Ready to test the Asia-Pacific opportunity?"
        body="Start with an introductory call. We will discuss your product, your priority markets and whether a 90-day programme is the right first step."
      />
      <JsonLd data={serviceSchema({ name: lp.name, description: lp.metaDescription, path: lp.href })} />
    </>
  );
}
