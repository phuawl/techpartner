import type { Metadata } from "next";
import { partnerTypes } from "@/content/company";
import { technologyPillars } from "@/content/technology";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "For Regional Technology Partners",
  description:
    "For resellers, distributors, system integrators and MSPs: channel development, commercial collaboration and joint enterprise revenue generation.",
  path: "/partners",
});

const engagement = [
  {
    title: "Channel development",
    body: "Identifying where a partner's customers, capabilities and portfolio fit a vendor's product, and what activation would require.",
  },
  {
    title: "Commercial collaboration",
    body: "Aligning on target segments, roles, margins and rules of engagement before effort is committed on either side.",
  },
  {
    title: "Joint enterprise revenue",
    body: "Working named accounts together, with joint account plans, shared pipeline and regular reviews.",
  },
];

const offer = [
  "Introductions to relevant international vendor opportunities as engagements create a need for regional partners",
  "Joint pipeline development, with direct demand generation shared with partners rather than competing with them",
  "Coordination of vendor-led sales and technical enablement",
  "Clear rules of engagement agreed with each vendor, including deal registration",
  "A single point of contact for coordinating with the vendor in the region",
];

const lookFor = [
  "Genuine enterprise customer relationships in one or more priority markets",
  "Technical pre-sales and delivery capability in relevant categories",
  "Commitment to a focused number of vendors, rather than the widest possible portfolio",
  "Willingness to build joint account plans and review progress regularly",
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="For regional partners"
        title="Partners in delivery, not competitors for the deal."
        intro={
          <p>
            Many Asia-Pacific enterprises buy and deploy technology through local partners. We engage resellers,
            distributors, system integrators and service providers to support channel development, commercial
            collaboration and joint enterprise revenue generation, building relationships around real opportunities
            rather than new line cards.
          </p>
        }
        crumbs={[{ name: "For Regional Partners", path: "/partners" }]}
      >
        <ButtonLink href="/contact#enquiry">Register your interest</ButtonLink>
      </PageHero>

      <Section tone="white" labelledBy="engagement-title" className="!pb-0">
        <Container>
          <h2 id="engagement-title" className="sr-only">
            How we work with partners
          </h2>
          <ol className="grid gap-x-10 gap-y-10 md:grid-cols-3">
            {engagement.map((e, i) => (
              <li key={e.title} className="border-t-2 border-line-strong pt-6">
                <span className="label-mono text-teal-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold text-midnight">{e.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{e.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="white" labelledBy="types-title">
        <Container>
          <SectionHeading
            id="types-title"
            eyebrow="Who we work with"
            title="Commercial and implementation partners across the region."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {partnerTypes.map((p) => (
              <li key={p.title} className="bg-white p-7">
                <h3 className="text-lg font-bold text-midnight">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{p.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="canvas" labelledBy="offer-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading id="offer-title" eyebrow="Working together" title="What partners can expect." />
              <MarkerList items={offer} className="mt-8 text-ink" />
            </div>
            <div className="rounded-lg border border-line bg-white p-8">
              <h2 className="text-2xl font-bold text-midnight">What we look for</h2>
              <MarkerList items={lookFor} className="mt-6 text-ink" />
              <p className="mt-8 border-t border-line pt-6 text-sm leading-relaxed text-ink-muted">
                We are building partner relationships as vendor engagements require them. Opportunities depend on those
                engagements, we will be clear about what is relevant to you, and we do not ask partners for fees to be
                considered.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" labelledBy="categories-title">
        <Container>
          <SectionHeading
            id="categories-title"
            eyebrow="Categories"
            title="The technology areas we focus on."
            intro="If your practice is active in any of these areas, we would like to hear from you."
          />
          <ul className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {technologyPillars.map((c) => (
              <li key={c.id} className="border-t border-line pt-3 font-semibold text-midnight">
                {c.name}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand
        title="Building a specialist practice in Asia-Pacific?"
        body="Tell us about your customers, capabilities and the categories you focus on. We will be in touch when there is a relevant vendor opportunity."
        primary={{ label: "Register your interest", href: "/contact#enquiry" }}
        secondary={null}
        aside="partner"
      />
    </>
  );
}
