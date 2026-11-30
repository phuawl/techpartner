import type { Metadata } from "next";
import { Info } from "lucide-react";
import {
  commercialModel,
  markets,
  partnerLedMarkets,
  prioritisationCriteria,
  selectiveMarkets,
  tiers,
} from "@/content/markets";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { GeoFocusSection } from "@/components/sections/geo-focus";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Asia-Pacific Markets: A Singapore-Based Regional Commercial Model",
  description:
    "How a Singapore-based enterprise technology sales organisation develops Asia-Pacific markets for international vendors: Southeast Asia as the initial focus, selective opportunities in Australia, New Zealand, India, Hong Kong and Taiwan, and partner-led routes for Japan and South Korea.",
  path: "/asia-pacific-markets",
});

export default function MarketsPage() {
  return (
    <>
      <PageHero
        eyebrow="Asia-Pacific markets"
        title="One Singapore base. A sequenced route into Asia-Pacific."
        intro={
          <p>
            Asia-Pacific is not a single market. Buyers, languages, procurement norms, partner ecosystems and price
            expectations differ from country to country — so the order and the method of entry matter as much as the
            decision to enter.
          </p>
        }
        crumbs={[{ name: "Markets", path: "/asia-pacific-markets" }]}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      {/* Regional model */}
      <Section tone="white" labelledBy="model-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="model-title"
              eyebrow="Regional commercial model"
              title="Direct and partner-led development, chosen per vendor."
              intro="A single Singapore base, with the method of reaching each market set by your technology, your target customers and your commercial objectives."
              className="lg:col-span-5"
            />
            <ol className="lg:col-span-7">
              {commercialModel.map((m, i) => (
                <li key={m.title} className={`grid gap-2 py-6 sm:grid-cols-[3rem_1fr] sm:gap-6 ${i > 0 ? "border-t border-line" : ""}`}>
                  <span className="label-mono pt-1 text-teal-ink">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-lg font-bold text-midnight">{m.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-muted">{m.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <GeoFocusSection linkToMarketsPage={false} />

      {/* Tier definitions */}
      <Section tone="white" labelledBy="tiers-title" className="!py-16">
        <Container>
          <h2 id="tiers-title" className="sr-only">
            What each tier means
          </h2>
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
            {(["focus", "selective", "partner"] as const).map((t) => (
              <div key={t} className="bg-white p-7">
                <p className="label-mono text-teal-ink">{tiers[t].short}</p>
                <h3 className="mt-3 text-lg font-bold text-midnight">{tiers[t].name}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">{tiers[t].description}</p>
                <p className="mt-4 border-t border-line pt-4 text-[0.9375rem] leading-relaxed text-ink">
                  <span className="font-semibold text-midnight">Model: </span>
                  {tiers[t].model}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="canvas" labelledBy="prioritisation-title" id="prioritisation">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="prioritisation-title"
              eyebrow="How we prioritise"
              title="Market selection is a commercial decision, not a map exercise."
              intro="We recommend markets based on evidence about your product and your customers. Six factors usually decide the sequence."
              className="lg:col-span-5"
            />
            <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
              {prioritisationCriteria.map((c, i) => (
                <li key={c.title} className="border-t-2 border-line-strong pt-5">
                  <span className="label-mono text-teal-ink">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-bold text-midnight">{c.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{c.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* Profiles */}
      <Section tone="white" labelledBy="profiles-title">
        <Container>
          <SectionHeading
            id="profiles-title"
            eyebrow="Market profiles"
            title="What vendors should know about each market."
            intro="General commercial observations to inform an initial conversation. During an engagement, we validate the specifics for your category, buyers and competitors."
          />

          <h3 className="label-mono mt-14 text-teal-ink">{tiers.focus.name}</h3>
          <div className="mt-6 space-y-6">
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
                    <h4 id={`${m.slug}-title`} className="mt-3 text-2xl font-bold text-midnight">
                      {m.name}
                    </h4>
                    <p className="mt-2 font-semibold text-ink">{m.role}</p>
                    <p className="mt-4 leading-relaxed text-ink-muted">{m.summary}</p>
                  </div>
                  <div className="lg:col-span-4">
                    <h5 className="label-mono text-ink-muted">Typical enterprise buyers</h5>
                    <MarkerList items={m.buyers} className="mt-4 text-[0.9375rem] text-ink" />
                  </div>
                  <div className="lg:col-span-4">
                    <h5 className="label-mono text-ink-muted">Go-to-market considerations</h5>
                    <MarkerList items={m.considerations} className="mt-4 text-[0.9375rem] text-ink" />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <h3 className="label-mono mt-16 text-teal-ink">{tiers.selective.name}</h3>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-muted">{tiers.selective.description}</p>
          <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
            {selectiveMarkets.map((m) => (
              <article key={m.code} id={m.slug} aria-labelledby={`${m.slug}-title`} className="scroll-mt-28 bg-white p-7">
                <p className="label-mono text-teal-ink">
                  {m.code} · {m.hub}
                </p>
                <h4 id={`${m.slug}-title`} className="mt-3 text-xl font-bold text-midnight">
                  {m.name}
                </h4>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">{m.summary}</p>
                <p className="mt-4 border-t border-line pt-4 text-[0.9375rem] leading-relaxed text-ink">
                  <span className="font-semibold text-midnight">When it fits: </span>
                  {m.whenItFits}
                </p>
              </article>
            ))}
          </div>

          <h3 className="label-mono mt-16 text-teal-ink">{tiers.partner.name}</h3>
          <div className="mt-6 grid gap-6 rounded-lg border border-dashed border-line-strong bg-canvas p-7 sm:p-9 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-2xl font-bold text-midnight">
                {partnerLedMarkets.map((m) => m.name).join(" and ")}
              </p>
              <p className="label-mono mt-3 text-ink-muted">Not currently covered</p>
            </div>
            <p className="leading-relaxed text-ink-muted lg:col-span-8">
              Japan and South Korea are large, sophisticated enterprise markets where language, business practice and
              established partner ecosystems make a partner-led route the realistic one. We do not sell directly in
              either market today. Where a vendor wants to explore them, the starting point is identifying and
              qualifying capable local partners, as part of{" "}
              <a href="/services/asia-pacific-channel-development" className="font-semibold text-teal-ink underline underline-offset-4">
                Asia-Pacific Channel Development
              </a>
              , rather than any claim of existing relationships.
            </p>
          </div>

          <p className="mt-10 flex max-w-3xl gap-3 rounded-md border border-line bg-canvas p-5 text-[0.9375rem] leading-relaxed text-ink-muted">
            <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal-ink" />
            <span>
              These are target markets for our clients, covered from Singapore. Outside Singapore, coverage is through
              direct engagement on specific accounts or through partners agreed for each engagement; we do not
              currently operate offices elsewhere. Regulatory points are prompts for your own legal and compliance
              review, not legal advice.
            </span>
          </p>
        </Container>
      </Section>

      <CtaBand
        title="Not sure which market to start with?"
        body="That is a common question, and a good one to answer before you invest. A short call is usually enough to identify the markets worth validating first."
      />
    </>
  );
}
