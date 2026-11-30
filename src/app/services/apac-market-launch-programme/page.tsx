import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { launchProgramme as lp } from "@/content/launch-programme";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { LaunchTimeline } from "@/components/sections/launch-programme";
import { FaqSection } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";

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

      <Section tone="white" labelledBy="structure-title">
        <Container>
          <SectionHeading
            id="structure-title"
            eyebrow="Illustrative 90-day structure"
            title="Three phases, three review points."
            intro="Each phase ends with a review, so you can adjust markets, accounts or messaging based on what the market is actually saying."
          />
          <div className="mt-14">
            <LaunchTimeline detailed />
          </div>
          <p className="mt-12 flex max-w-3xl gap-3 rounded-md border border-line bg-canvas p-5 text-[0.9375rem] leading-relaxed text-ink">
            <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal-ink" />
            <span>
              {lp.commitment} {lp.terms}
            </span>
          </p>
        </Container>
      </Section>

      <Section tone="canvas" labelledBy="provide-title">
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

      <FaqSection faqs={lp.faqs} title="Questions about the programme" />

      <CtaBand
        title="Ready to test the Asia-Pacific opportunity?"
        body="Start with an introductory call. We will discuss your product, your priority markets and whether a 90-day programme is the right first step."
      />
      <JsonLd data={serviceSchema({ name: lp.name, description: lp.metaDescription, path: lp.href })} />
    </>
  );
}
