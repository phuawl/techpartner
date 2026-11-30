import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, serviceHref } from "@/content/services";
import { launchProgramme } from "@/content/launch-programme";
import { generalFaqs } from "@/content/company";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { ServicesOverviewSection } from "@/components/sections/services-overview";
import { ProcessSection } from "@/components/sections/process";
import { IdealVendorsSection } from "@/components/sections/ideal-vendors";
import { LaunchProgrammeSection } from "@/components/sections/launch-programme";
import { FaqSection } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Services: Asia-Pacific Market Entry, Outsourced Sales & Channel Development",
  description:
    "Market validation, fractional APAC sales leadership, channel development and a 90-day launch programme for enterprise technology vendors in Asia-Pacific.",
  path: "/services",
});

const short = (slug: (typeof services)[number]["slug"]) => {
  const svc = services.find((x) => x.slug === slug)!;
  return { label: svc.shortName, href: serviceHref(slug) };
};
const launch = { label: launchProgramme.shortName, href: launchProgramme.href };

const paths = [
  {
    situation: "Considering Asia-Pacific for the first time",
    route: [launch, short("fractional-apac-sales-leadership")],
    note: "Test the market for 90 days, then keep building where the evidence justifies it.",
  },
  {
    situation: "Need evidence before committing any selling effort",
    route: [short("asia-pacific-market-validation"), launch],
    note: "Research and buyer conversations first; active selling once the opportunity is clear.",
  },
  {
    situation: "Already in Asia-Pacific, but short on sales coverage or reach",
    route: [short("fractional-apac-sales-leadership"), short("asia-pacific-channel-development")],
    note: "Add dedicated sales coverage and demand generation, and activate channel partners alongside your existing team.",
  },
  {
    situation: "Regional interest or customers, but no dedicated coverage",
    route: [short("fractional-apac-sales-leadership")],
    note: "Go straight to execution, with a territory plan built during onboarding.",
  },
  {
    situation: "A distributor or partners in place, but little pipeline",
    route: [short("asia-pacific-channel-development"), short("fractional-apac-sales-leadership")],
    note: "Reactivate partners while building direct demand to share with them.",
  },
];

const models = [
  {
    title: "Fixed-scope project",
    body: "Used for market validation and channel strategy work with clearly defined deliverables and timelines.",
  },
  {
    title: "Monthly retainer",
    body: "Used for fractional sales leadership and ongoing partner management, with a defined initial term and review point.",
  },
  {
    title: "Combined programme",
    body: "Validation followed by execution, or direct and channel work managed together under one plan.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Enterprise technology commercialisation, from market validation to regional revenue."
        intro={
          <p>
            We help international technology vendors move from market exploration to customer acquisition, pipeline
            development, closed business and a sustainable regional presence — with direct commercial accountability at every
            stage.
          </p>
        }
        crumbs={[{ name: "Services", path: "/services" }]}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      <IdealVendorsSection tone="canvas" />

      <LaunchProgrammeSection />

      <ServicesOverviewSection
        eyebrow="Core services"
        intro="Three engagements that can be used on their own, in sequence or after the launch programme — from testing whether the market is ready, to building pipeline and closing business, to developing the partners who extend your reach."
      />

      <Section tone="white" labelledBy="paths-title">
        <Container>
          <SectionHeading
            id="paths-title"
            eyebrow="Where to start"
            title="Different starting points, one commercial objective."
            intro="You do not need all three services. Start with one and add others as your regional business develops."
          />
          <div className="mt-12 overflow-hidden rounded-lg border border-line">
            {paths.map((p, i) => (
              <div
                key={p.situation}
                className={`grid gap-4 p-6 sm:p-7 lg:grid-cols-12 lg:items-center ${i > 0 ? "border-t border-line" : ""}`}
              >
                <p className="font-semibold text-midnight lg:col-span-4">{p.situation}</p>
                <div className="flex flex-wrap items-center gap-2 lg:col-span-5">
                  {p.route.map((step, j) => (
                    <span key={step.href} className="flex items-center gap-2">
                      {j > 0 && (
                        <>
                          <ArrowRight aria-hidden="true" className="size-4 text-ink-muted" />
                          <span className="sr-only">then</span>
                        </>
                      )}
                      <Link
                        href={step.href}
                        className="rounded-md border border-line-strong px-3 py-1.5 text-sm font-semibold text-teal-ink hover:border-teal-ink"
                      >
                        {step.label}
                      </Link>
                    </span>
                  ))}
                </div>
                <p className="text-[0.9375rem] leading-relaxed text-ink-muted lg:col-span-3">{p.note}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <ProcessSection />

      <Section tone="canvas" labelledBy="models-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="models-title"
              eyebrow="Engagement structure"
              title="Scoped to your situation, not a price list."
              intro="We do not publish standard pricing. Each engagement is tailored to your commercial maturity, regional objectives and the scope required — and agreed in writing before work begins."
              className="lg:col-span-5"
            />
            <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line lg:col-span-7">
              {models.map((m) => (
                <li key={m.title} className="bg-white p-7">
                  <h3 className="text-lg font-bold text-midnight">{m.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{m.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <FaqSection faqs={generalFaqs} />

      <CtaBand />
    </>
  );
}
