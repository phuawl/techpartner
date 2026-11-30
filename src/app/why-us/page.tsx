import type { Metadata } from "next";
import { expectations } from "@/content/company";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { AdvantagesSection } from "@/components/sections/differentiators";
import { OperatingModelSection } from "@/components/sections/operating-model";
import { CtaBand } from "@/components/sections/cta-band";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Why Us: Technology Expertise and Commercial Execution in Asia-Pacific",
  description:
    "Infrastructure software specialisation, direct commercial execution, market intelligence and measurable deliverables across Asia-Pacific.",
  path: "/why-us",
});

const commitments = [
  "We tell you early if we believe a market, a segment or the product is not yet ready.",
  "We work inside your CRM and report against agreed measures every week.",
  "We do not represent directly competing products at the same time.",
  "We report what we have done and what we have learned — and claim credit only for results we produced.",
];

export default function WhyUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Why us"
        title="Technology expertise, commercial execution and regional growth."
        intro={
          <p>
            Asia Technology Partners combines infrastructure software specialisation with direct enterprise selling,
            channel development and market intelligence — so vendors can establish, grow and scale across
            Asia-Pacific with a single accountable partner.
          </p>
        }
        crumbs={[{ name: "Why Us", path: "/why-us" }]}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      <AdvantagesSection detailed />

      <Section tone="white" labelledBy="expect-title">
        <Container>
          <SectionHeading
            id="expect-title"
            eyebrow="What you can expect"
            title="Four things in every engagement."
            intro="Whichever service you start with, the working model is the same: defined deliverables, regular reporting and review points where you decide what happens next."
          />
          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {expectations.map((e) => (
              <li key={e.title} className="border-t-2 border-line-strong pt-6">
                <Icon name={e.icon} className="size-6 text-teal-ink" />
                <h3 className="mt-5 text-lg font-bold text-midnight">{e.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{e.description}</p>
                <MarkerList items={e.points} className="mt-5 text-[0.9375rem] text-ink" />
              </li>
            ))}
          </ol>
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
