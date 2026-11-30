import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { technologyPillars, technologyPositioning } from "@/content/technology";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Five Areas of Technology Focus",
  description:
    "Differentiated enterprise technology we commercialise in Asia-Pacific: AI and automation, security, cloud and IT operations, data and applications, industrial.",
  path: "/technology-focus",
});

const principles = [
  {
    title: "Qualify technical fit early",
    body: "Understanding architectures, integration points and deployment constraints means poor-fit opportunities are identified before they consume your solutions engineers' time.",
  },
  {
    title: "Hold credible conversations with technical buyers",
    body: "Architects, platform teams, security leaders and engineers expect a seller who understands their environment. Technical fluency earns the second meeting.",
  },
  {
    title: "Translate capability into business value",
    body: "Enterprise technology decisions are approved by executives and procurement. The business case — risk, cost, speed, resilience — has to be made in their terms.",
  },
  {
    title: "Represent the product accurately",
    body: "Knowing where a product does not fit is as important as knowing where it does. Accurate representation protects your reputation in a region where references travel.",
  },
];

export default function TechnologyFocusPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology focus"
        title="Differentiated enterprise technology, commercialised with technical depth."
        intro={
          <p>
            We focus on technically sophisticated enterprise software and technology solutions: products with technical
            buyers, multi-stakeholder evaluations and complex sales cycles. Five areas of commercial focus cover where
            we are positioned to help vendors establish and grow in Asia-Pacific.
          </p>
        }
        crumbs={[{ name: "Technology Focus", path: "/technology-focus" }]}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      <Section tone="white" labelledBy="criteria-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="criteria-title"
              eyebrow="What we look for"
              title="Specialised, not limited to one category."
              intro={technologyPositioning.statement}
              className="lg:col-span-5"
            />
            <div className="lg:col-span-7">
              <MarkerList items={technologyPositioning.criteria} className="text-lg text-ink" />
              <p className="mt-8 flex gap-3 rounded-md border border-line bg-canvas p-5 text-[0.9375rem] leading-relaxed text-ink-muted">
                <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal-ink" />
                <span>{technologyPositioning.scope}</span>
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="canvas" labelledBy="principles-title" className="!pb-12">
        <Container>
          <SectionHeading
            id="principles-title"
            eyebrow="Why it matters"
            title="Complex products need technically fluent representation."
            intro="Our leadership's engineering and software background shapes how we sell: with an understanding of how the product works, who uses it and what it replaces."
          />
          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <li key={p.title} className="border-t-2 border-line-strong pt-6">
                <span className="label-mono text-teal-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold text-midnight">{p.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{p.body}</p>
              </li>
            ))}
          </ol>
          <nav aria-label="Technology areas" className="mt-14">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 border-y border-line py-5">
              {technologyPillars.map((c) => (
                <li key={c.id}>
                  <Link href={`#${c.id}`} className="text-[0.9375rem] font-semibold text-teal-ink hover:underline">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </Section>

      <div className="bg-canvas pb-24">
        <Container>
          <h2 className="sr-only">Five areas of commercial focus</h2>
          <div className="space-y-6">
            {technologyPillars.map((c, i) => (
              <article
                key={c.id}
                id={c.id}
                aria-labelledby={`${c.id}-title`}
                className="scroll-mt-28 overflow-hidden rounded-lg border border-line bg-white"
              >
                <div className="grid lg:grid-cols-12">
                  <div className="on-dark relative bg-midnight p-8 text-white lg:col-span-4">
                    <div aria-hidden="true" className="bg-grid-dark absolute inset-0 opacity-70" />
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <span className="flex size-12 items-center justify-center rounded-md border border-teal/30 bg-teal/10">
                          <Icon name={c.icon} className="size-6 text-teal" />
                        </span>
                        <span className="label-mono text-white/50">
                          {String(i + 1).padStart(2, "0")} / {String(technologyPillars.length).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 id={`${c.id}-title`} className="mt-8 text-2xl leading-tight font-bold">
                        {c.name}
                      </h3>
                      <p className="mt-4 leading-relaxed text-mist">{c.summary}</p>
                    </div>
                  </div>
                  <div className="grid gap-8 p-8 lg:col-span-8 lg:grid-cols-2">
                    <div>
                      <h4 className="label-mono text-ink-muted">Areas of focus</h4>
                      <MarkerList items={c.areas} className="mt-4 text-[0.9375rem] text-ink" />
                    </div>
                    <div className="space-y-6">
                      <div>
                        <h4 className="label-mono text-ink-muted">Typical regional buyers</h4>
                        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink">{c.buyers}</p>
                      </div>
                      <div>
                        <h4 className="label-mono text-teal-ink">How we help vendors</h4>
                        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink">{c.howWeHelp}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Buyer descriptions are general observations about where demand for each area typically sits. They are not
            claims about existing customer relationships.
          </p>
        </Container>
      </div>

      <CtaBand
        title="Building in one of these areas?"
        body="Tell us about your product and your regional ambitions, and we will explain where we see the opportunity and how we can help."
      />
    </>
  );
}
