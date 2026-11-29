import type { Metadata } from "next";
import { mission, vision } from "@/content/company";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { FounderSection } from "@/components/sections/founder";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "About: A Singapore Technology Commercialisation Partner",
  description:
    "ASEAN Technology Partners is a founder-led, Singapore-based company helping global enterprise technology companies establish and accelerate sustainable revenue growth across Southeast Asia.",
  path: "/about",
});

const principles = [
  {
    title: "Accountable for revenue, not activity",
    body: "We measure ourselves on the progress of real opportunities and partnerships, and report on it transparently.",
  },
  {
    title: "Candid from the first conversation",
    body: "If a market, a segment or a product is not ready, we say so — even when it means not taking on an engagement.",
  },
  {
    title: "Technically informed, commercially focused",
    body: "We understand the technology well enough to represent it accurately, and we keep the focus on the commercial outcome.",
  },
  {
    title: "Built to complement, not replace",
    body: "We work alongside your sales, technical and channel teams and your regional partners, never around them.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A Singapore-based partner for enterprise technology growth in Southeast Asia."
        intro={
          <p>
            ASEAN Technology Partners helps international enterprise technology companies build revenue in Southeast
            Asia — from validating the opportunity to building pipeline, closing business and developing regional
            partners.
          </p>
        }
        crumbs={[{ name: "About", path: "/about" }]}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      <Section tone="white" labelledBy="mission-title">
        <Container>
          <h2 id="mission-title" className="sr-only">
            Mission and vision
          </h2>
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-2">
            <div className="bg-white p-8 sm:p-10">
              <p className="label-mono text-teal-ink">Mission</p>
              <p className="mt-5 text-2xl leading-snug font-bold text-midnight sm:text-[1.75rem]">{mission}</p>
            </div>
            <div className="on-dark bg-midnight p-8 text-white sm:p-10">
              <p className="label-mono text-teal">Long-term vision</p>
              <p className="mt-5 text-2xl leading-snug font-bold sm:text-[1.75rem]">{vision}</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="canvas" labelledBy="story-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="story-title"
              eyebrow="Why we exist"
              title="Good technology does not sell itself across borders."
              className="lg:col-span-5"
            />
            <div className="space-y-5 text-lg leading-relaxed text-ink-muted lg:col-span-7">
              <p>
                Many of the most innovative infrastructure, security, data and AI companies are built in the United
                States, Europe, Israel and Australia. Southeast Asia&apos;s enterprises are investing in the same
                technologies — but between the two sits a gap that is easy to underestimate: distance, time zones,
                unfamiliar buying processes, partner ecosystems that reward incumbents, and sales cycles that need
                someone on the ground to sustain them.
              </p>
              <p>
                Vendors usually try to bridge that gap with a distributor, a single regional hire or a strategy
                project. Each can work. Each also leaves a gap of its own — demand that no one creates, a hire who must
                do everything alone, or a plan that no one executes.
              </p>
              <p>
                ASEAN Technology Partners was founded to fill that gap: an outsourced ASEAN revenue organisation that
                combines technical understanding, regional knowledge and direct enterprise sales execution, and stays
                accountable for building revenue over time.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <FounderSection showAboutLink={false} />

      <Section tone="canvas" labelledBy="principles-title">
        <Container>
          <SectionHeading id="principles-title" eyebrow="Principles" title="How we work." />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => (
              <li key={p.title} className="bg-white p-7">
                <h3 className="text-lg font-bold text-midnight">{p.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="white" labelledBy="today-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="today-title"
              eyebrow="Today and tomorrow"
              title="Focused today. Built to grow."
              className="lg:col-span-5"
            />
            <div className="space-y-5 text-lg leading-relaxed text-ink-muted lg:col-span-7">
              <p>
                Today, we provide commercial representation, revenue development and channel development services.
                Technical architecture, deployment, implementation and ongoing support are handled by the technology
                vendor or by appropriately contracted implementation partners.
              </p>
              <p>
                Our long-term ambition is larger: to build a leading Southeast Asian enterprise technology
                commercialisation company that connects innovative global technologies with the region&apos;s
                enterprises. We will grow toward it deliberately, adding capabilities only when they are commercially
                justified and when we can deliver them well.
              </p>
              <TextLink href="/partners">Information for regional technology partners</TextLink>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
