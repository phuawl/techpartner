import type { Metadata } from "next";
import { differentiators } from "@/content/company";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { OperatingModelSection } from "@/components/sections/operating-model";
import { CtaBand } from "@/components/sections/cta-band";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, Container, MarkerList, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Why Us: Method and Deliverables",
  description:
    "Specialist enterprise technology commercialisation: technical understanding, complex sales execution, demand generation and channel development, run to a method.",
  path: "/why-us",
});

const commitments = [
  "We tell you early if we believe a market, a segment or the product is not yet ready.",
  "We work inside your CRM and report against agreed measures every week.",
  "We state which conclusions rest on evidence and which are informed judgement.",
  "We report what we have done and what we have learned, and claim credit only for results we produced.",
];

export default function WhyUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Why us"
        title="Specialist commercialisation for complex technology, run to a method."
        intro={
          <p>
            Technically sophisticated products need more than introductions. We combine technical understanding with
            full-cycle enterprise sales, direct demand generation and channel development, with defined deliverables at
            each step.
          </p>
        }
        crumbs={[{ name: "Why Us", path: "/why-us" }]}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      <Section tone="white" labelledBy="difference-title">
        <Container>
          <SectionHeading
            id="difference-title"
            eyebrow="How we differ"
            title="Seven things you can examine."
            intro="For each, the way we work and what you receive. Deliverables are scoped to the service you engage."
          />
          <ol className="mt-14 border-b border-line">
            {differentiators.map((d, i) => (
              <li key={d.title} className="grid gap-8 border-t border-line py-10 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="label-mono text-teal-ink">{String(i + 1).padStart(2, "0")}</span>
                    <Icon name={d.icon} className="size-5 text-teal-ink" />
                  </div>
                  <h3 className="mt-4 text-xl leading-snug font-bold text-midnight sm:text-2xl">{d.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-muted">{d.summary}</p>
                </div>
                <div className="lg:col-span-4">
                  <h4 className="label-mono text-ink-muted">Method</h4>
                  <MarkerList items={d.method} className="mt-4 text-[0.9375rem] text-ink" />
                </div>
                <div className="self-start rounded-md border border-teal-ink/25 bg-teal-50 p-5 lg:col-span-3">
                  <h4 className="label-mono text-teal-ink">What you receive</h4>
                  <ul className="mt-4 space-y-3 text-[0.9375rem] leading-snug font-semibold text-midnight">
                    {d.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <TextLink href="/resources" className="mt-10">
            See how our core deliverables are structured
          </TextLink>
        </Container>
      </Section>

      <OperatingModelSection />

      <Section tone="white" labelledBy="commitments-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="commitments-title"
              eyebrow="Our commitments"
              title="How we work in every engagement."
              className="lg:col-span-5"
            />
            <div className="lg:col-span-7">
              <MarkerList items={commitments} className="text-lg text-ink" />
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
