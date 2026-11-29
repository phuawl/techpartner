import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { markets } from "@/content/markets";
import { MarketsMap } from "@/components/geo/markets-map";
import { Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

export function GeoFocusSection({ linkToMarketsPage = true }: { linkToMarketsPage?: boolean }) {
  return (
    <Section tone="canvas" labelledBy="geo-title" className="geo-map overflow-hidden">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              id="geo-title"
              eyebrow="Geographic focus"
              title="Singapore‑based. Southeast Asia‑focused."
              intro={
                <>
                  <p>
                    We are headquartered in Singapore and focus on six initial priority markets. These are target
                    markets for our clients — we engage across them as each engagement requires, rather than
                    maintaining offices in every country.
                  </p>
                  <p className="mt-4">
                    Which market comes first depends on your product, customer profile, commercial maturity and
                    regional objectives.
                  </p>
                </>
              }
            />

            <ul className="mt-10 grid grid-cols-2 border-t border-line">
              {markets.map((m) => (
                <li key={m.code} className="border-b border-line odd:border-r odd:pr-4 even:pl-4">
                  <Link
                    href={`/asean-markets#${m.slug}`}
                    data-market={m.code}
                    className="group flex items-center justify-between gap-2 py-4"
                  >
                    <span>
                      <span className="block font-semibold text-midnight">{m.name}</span>
                      <span className="block text-sm text-ink-muted">{m.hub}</span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-ink-muted transition-all group-hover:translate-x-0.5 group-hover:text-teal-ink"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            {linkToMarketsPage && (
              <TextLink href="/asean-markets" className="mt-8">
                Market profiles and how we prioritise
              </TextLink>
            )}
          </div>

          <div className="relative lg:col-span-7">
            <div className="rounded-lg border border-line bg-white p-3 sm:p-5">
              <MarketsMap />
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line px-2 pt-4 text-sm text-ink-muted">
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-3 rounded-sm border border-teal-ink/50 bg-[#bfe6e2]" />
                  Priority market
                </span>
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-3 rounded-sm bg-[#d9e1e8]" />
                  Other ASEAN member state
                </span>
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-3 rounded-full border-[1.5px] border-midnight bg-teal-ink" />
                  Headquarters
                </span>
                <span className="ml-auto font-mono text-xs text-ink-muted/80">Source: Natural Earth</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
