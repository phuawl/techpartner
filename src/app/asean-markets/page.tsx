import type { Metadata } from "next";
import { Info } from "lucide-react";
import { markets, prioritisationCriteria } from "@/content/markets";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { GeoFocusSection } from "@/components/sections/geo-focus";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "ASEAN Markets: Singapore, Malaysia, Indonesia, Thailand, Vietnam & the Philippines",
  description:
    "How enterprise technology vendors can prioritise Southeast Asian markets. Commercial profiles of Singapore, Malaysia, Indonesia, Thailand, Vietnam and the Philippines, and the criteria we use to sequence market entry.",
  path: "/asean-markets",
});

export default function MarketsPage() {
  return (
    <>
      <PageHero
        eyebrow="ASEAN markets"
        title="Six priority markets. One sequenced plan."
        intro={
          <p>
            Southeast Asia is not a single market. Buyers, procurement norms, partner ecosystems and price expectations
            differ from country to country — so the order in which you enter matters as much as the decision to enter.
          </p>
        }
        crumbs={[{ name: "ASEAN Markets", path: "/asean-markets" }]}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      <GeoFocusSection linkToMarketsPage={false} />

      <Section tone="white" labelledBy="prioritisation-title" id="prioritisation">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="prioritisation-title"
              eyebrow="How we prioritise"
              title="Market selection is a commercial decision, not a map exercise."
              intro="We recommend markets based on evidence about your product and your customers. Six factors usually decide the sequence."
              className="lg:col-span-5"
            />
            <ol className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:col-span-7">
              {prioritisationCriteria.map((c, i) => (
                <li key={c.title} className="bg-white p-7">
                  <span className="label-mono text-teal-ink">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-bold text-midnight">{c.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{c.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="canvas" labelledBy="profiles-title">
        <Container>
          <SectionHeading
            id="profiles-title"
            eyebrow="Market profiles"
            title="What vendors should know about each market."
            intro="General commercial observations to inform an initial conversation. During an engagement, we validate the specifics for your category, buyers and competitors."
          />

          <div className="mt-14 space-y-6">
            {markets.map((m) => (
              <article
                key={m.code}
                id={m.slug}
                aria-labelledby={`${m.slug}-title`}
                className="scroll-mt-28 rounded-lg border border-line bg-white p-7 sm:p-9"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="label-mono text-teal-ink">
                      {m.code} · {m.hub}
                    </p>
                    <h3 id={`${m.slug}-title`} className="mt-3 text-2xl font-bold text-midnight">
                      {m.name}
                    </h3>
                    <p className="mt-2 font-semibold text-ink">{m.role}</p>
                    <p className="mt-4 leading-relaxed text-ink-muted">{m.summary}</p>
                  </div>
                  <div className="lg:col-span-4">
                    <h4 className="label-mono text-ink-muted">Typical enterprise buyers</h4>
                    <MarkerList items={m.buyers} className="mt-4 text-[0.9375rem] text-ink" />
                  </div>
                  <div className="lg:col-span-4">
                    <h4 className="label-mono text-ink-muted">Go-to-market considerations</h4>
                    <MarkerList items={m.considerations} className="mt-4 text-[0.9375rem] text-ink" />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-line bg-white p-7">
              <h3 className="text-lg font-bold text-midnight">Beyond the six priority markets</h3>
              <p className="mt-3 leading-relaxed text-ink-muted">
                Opportunities in other ASEAN member states can be considered case by case, usually through partners and
                where a vendor&apos;s existing customers or regional objectives make it worthwhile.
              </p>
            </div>
            <p className="flex gap-3 rounded-lg border border-line bg-white p-7 leading-relaxed text-ink-muted">
              <Info aria-hidden="true" className="mt-1 size-5 shrink-0 text-teal-ink" />
              <span>
                These are target markets for our clients. We are based in Singapore and do not maintain offices or
                dedicated personnel in each country. Regulatory points are general prompts for your own legal and
                compliance review, not legal advice.
              </span>
            </p>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Not sure which market to start with?"
        body="That is a common question, and a good one to answer before you invest. A short conversation is usually enough to identify the markets worth validating first."
      />
    </>
  );
}
