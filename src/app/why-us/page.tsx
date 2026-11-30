import type { Metadata } from "next";
import { X } from "lucide-react";
import { alternativesComparison, boutiqueComparison, whatWeAreNot } from "@/content/company";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { AdvantagesSection } from "@/components/sections/differentiators";
import { OperatingModelSection } from "@/components/sections/operating-model";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Why Us: Outsourced Asia-Pacific Sales with Technical Depth",
  description:
    "Why enterprise technology vendors work with Asia Technology Partners: technology-specialist representation, enterprise sales expertise, direct commercial accountability and channel strategy that complements direct sales.",
  path: "/why-us",
});

const commitments = [
  "We will tell you if we think the market, or your product, is not ready.",
  "We work inside your CRM and report against agreed measures, every week.",
  "We do not represent directly competing products at the same time.",
  "We deliberately limit the number of concurrent engagements.",
  "We do not claim credit for introductions we did not make or results we did not produce.",
];

export default function WhyUsPage() {
  const { columns, rows, note } = alternativesComparison;
  return (
    <>
      <PageHero
        eyebrow="Why us"
        title="A specialist sales organisation for enterprise infrastructure software."
        intro={
          <p>
            Vendors expanding into Asia-Pacific can hire, appoint a distributor, buy meetings or commission a
            strategy. We exist for the gap between them: senior, technically fluent selling that stays accountable
            for the whole sales cycle.
          </p>
        }
        crumbs={[{ name: "Why Us", path: "/why-us" }]}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      <AdvantagesSection detailed />

      <Section tone="white" labelledBy="boutique-title">
        <Container>
          <SectionHeading
            id="boutique-title"
            eyebrow="Boutique or generalist"
            title="Why a specialist, rather than a generalist market-entry agency."
            intro="Generalist agencies offer breadth and scale. A boutique specialist offers depth, seniority and ownership. Which is right depends on your product and what you need first."
          />
          <div className="mt-12 overflow-x-auto rounded-lg border border-line">
            <table className="w-full min-w-[640px] text-left text-[0.9375rem]">
              <caption className="sr-only">Typical generalist agency model compared with a boutique specialist</caption>
              <thead>
                <tr className="border-b border-line-strong">
                  <th scope="col" className="w-[20%] p-5">
                    <span className="sr-only">Dimension</span>
                  </th>
                  <th scope="col" className="p-5 font-bold text-midnight">
                    {boutiqueComparison.columns[0]}
                  </th>
                  <th scope="col" className="bg-midnight p-5 font-bold text-white">
                    {boutiqueComparison.columns[1]}
                  </th>
                </tr>
              </thead>
              <tbody>
                {boutiqueComparison.rows.map((row) => (
                  <tr key={row.dimension} className="border-b border-line last:border-b-0">
                    <th scope="row" className="p-5 align-top font-semibold text-midnight">
                      {row.dimension}
                    </th>
                    <td className="p-5 align-top leading-relaxed text-ink-muted">{row.values[0]}</td>
                    <td className="bg-teal-50 p-5 align-top leading-relaxed font-medium text-ink">{row.values[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-muted">{boutiqueComparison.note}</p>
        </Container>
      </Section>

      <Section tone="white" labelledBy="not-title">
        <Container>
          <SectionHeading
            id="not-title"
            eyebrow="Clear positioning"
            title="What we are not."
            intro="Being precise about what we do not do makes it easier to judge whether we are the right fit."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
            {whatWeAreNot.map((item) => (
              <li key={item.title} className="flex gap-4 bg-white p-7">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-line-strong">
                  <X aria-hidden="true" className="size-3.5 text-ink-muted" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-midnight">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="canvas" labelledBy="compare-title">
        <Container>
          <SectionHeading
            id="compare-title"
            eyebrow="Comparison"
            title="How the common options compare."
            intro="Each option has its place, and many vendors combine more than one. The question is which gives you the most evidence and momentum at your current stage."
          />
          <div className="mt-12 overflow-x-auto rounded-lg border border-line bg-white">
            <table className="w-full min-w-[880px] text-left text-[0.9375rem]">
              <caption className="sr-only">Comparison of regional expansion options</caption>
              <thead>
                <tr className="border-b border-line-strong">
                  <th scope="col" className="w-[16%] p-5">
                    <span className="sr-only">Dimension</span>
                  </th>
                  {columns.map((c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={`p-5 align-bottom font-bold ${i === columns.length - 1 ? "bg-midnight text-white" : "text-midnight"}`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.dimension} className="border-b border-line last:border-b-0">
                    <th scope="row" className="p-5 align-top font-semibold text-midnight">
                      {row.dimension}
                    </th>
                    {row.values.map((v, i) => (
                      <td
                        key={i}
                        className={`p-5 align-top leading-relaxed ${
                          i === row.values.length - 1 ? "bg-teal-50 font-medium text-ink" : "text-ink-muted"
                        }`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-sm text-ink-muted">{note}</p>
        </Container>
      </Section>

      <OperatingModelSection />

      <Section tone="white" labelledBy="commitments-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="commitments-title"
              eyebrow="Our commitments"
              title="How we behave in every engagement."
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
