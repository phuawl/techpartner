import type { Metadata } from "next";
import { partnerTypes } from "@/content/company";
import { technologyCategories } from "@/content/technology";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "For Regional Technology Partners: Resellers, Distributors & System Integrators",
  description:
    "ASEAN Technology Partners works with Southeast Asian resellers, distributors, system integrators, MSPs and specialist consultancies as commercial and implementation partners for international enterprise technology vendors.",
  path: "/partners",
});

const offer = [
  "Opportunities to work with international infrastructure, security, data and AI vendors as our engagements create a need for regional partners",
  "Joint pipeline development, with direct demand generation shared with partners rather than competing with them",
  "Coordination of vendor-led sales and technical enablement",
  "Clear rules of engagement agreed with each vendor, including deal registration",
  "A single point of contact for the vendor relationship in the region",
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
            Many Southeast Asian enterprises buy and deploy technology through local partners. We see resellers,
            distributors, system integrators and service providers as essential to every vendor we work with — and we
            aim to bring them real opportunities, not just new line cards.
          </p>
        }
        crumbs={[{ name: "For Regional Partners", path: "/partners" }]}
      >
        <ButtonLink href="/contact#enquiry">Register your interest</ButtonLink>
      </PageHero>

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
              <SectionHeading id="offer-title" eyebrow="What partners can expect" title="Why work with us." />
              <MarkerList items={offer} className="mt-8 text-ink" />
            </div>
            <div className="rounded-lg border border-line bg-white p-8">
              <h2 className="text-2xl font-bold text-midnight">What we look for</h2>
              <MarkerList items={lookFor} className="mt-6 text-ink" />
              <p className="mt-8 border-t border-line pt-6 text-sm leading-relaxed text-ink-muted">
                Partner opportunities depend on the vendors we work with at any given time. We will be clear about which
                vendors and categories are relevant to you, and we do not ask partners for fees to be considered.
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
            {technologyCategories.map((c) => (
              <li key={c.id} className="border-t border-line pt-3 font-semibold text-midnight">
                {c.name}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand
        title="Building a specialist practice in Southeast Asia?"
        body="Tell us about your customers, capabilities and the categories you focus on. We will be in touch when there is a relevant vendor opportunity."
        primary={{ label: "Register your interest", href: "/contact#enquiry" }}
        secondary={null}
        aside="partner"
      />
    </>
  );
}
