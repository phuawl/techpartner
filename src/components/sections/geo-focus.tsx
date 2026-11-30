import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { markets, partnerLedMarkets, selectiveMarkets, tiers, type MarketTier } from "@/content/markets";
import { MarketsMap } from "@/components/geo/markets-map";
import { Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

const tierSwatch: Record<MarketTier, string> = {
  focus: "border-teal-ink/60 bg-[#a8ddd8]",
  selective: "border-teal-ink/35 bg-[#d6efec]",
  partner: "border-dashed border-ink-muted bg-[repeating-linear-gradient(45deg,#eef1f5,#eef1f5_2px,#9aa8b6_2px,#9aa8b6_3px)]",
};

function MarketLink({ code, name, sub, href }: { code: string; name: string; sub?: string; href?: string }) {
  const inner = (
    <>
      <span>
        <span className="block font-semibold text-midnight">{name}</span>
        {sub && <span className="block text-sm text-ink-muted">{sub}</span>}
      </span>
      {href && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 shrink-0 text-ink-muted transition-all group-hover:translate-x-0.5 group-hover:text-teal-ink"
        />
      )}
    </>
  );
  return href ? (
    <Link href={href} data-market={code} className="group flex items-center justify-between gap-2 py-3.5">
      {inner}
    </Link>
  ) : (
    <span data-market={code} className="flex items-center justify-between gap-2 py-3.5">
      {inner}
    </span>
  );
}

/** Homepage and markets-page section: a tiered map plus the markets in each tier. */
export function GeoFocusSection({ linkToMarketsPage = true }: { linkToMarketsPage?: boolean }) {
  return (
    <Section tone="canvas" labelledBy="geo-title" className="geo-map overflow-hidden">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              id="geo-title"
              eyebrow="Regional coverage"
              title="Singapore‑based. Asia‑Pacific in view."
              intro={
                <p>
                  We work from Singapore, and Southeast Asia is where we operate today. Other Asia-Pacific markets are
                  taken on selectively, and some are future, partner-led routes. These are target markets for our
                  clients — we do not maintain offices elsewhere.
                </p>
              }
            />

            <div className="mt-10 space-y-8">
              <div>
                <h3 className="flex items-center gap-3 text-[0.9375rem] font-bold text-midnight">
                  <span aria-hidden="true" className={cn("size-3.5 rounded-sm border", tierSwatch.focus)} />
                  {tiers.focus.name}
                </h3>
                <ul className="mt-2 grid grid-cols-2 gap-x-6 border-t border-line">
                  {markets.map((m) => (
                    <li key={m.code} className="border-b border-line">
                      <MarketLink code={m.code} name={m.name} href={`/asia-pacific-markets#${m.slug}`} />
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="flex items-center gap-3 text-[0.9375rem] font-bold text-midnight">
                  <span aria-hidden="true" className={cn("size-3.5 rounded-sm border", tierSwatch.selective)} />
                  {tiers.selective.name}
                </h3>
                <ul className="mt-2 grid grid-cols-2 gap-x-6 border-t border-line">
                  {selectiveMarkets.map((m) => (
                    <li key={m.code} className="border-b border-line">
                      <MarketLink code={m.code} name={m.name} href={`/asia-pacific-markets#${m.slug}`} />
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="flex items-center gap-3 text-[0.9375rem] font-bold text-midnight">
                  <span aria-hidden="true" className={cn("size-3.5 rounded-sm border", tierSwatch.partner)} />
                  {tiers.partner.name}
                </h3>
                <ul className="mt-2 grid grid-cols-2 gap-x-6 border-t border-line">
                  {partnerLedMarkets.map((m) => (
                    <li key={m.code} className="border-b border-line">
                      <MarketLink code={m.code} name={m.name} sub="Not currently covered" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {linkToMarketsPage && (
              <TextLink href="/asia-pacific-markets" className="mt-8">
                Our regional model and market profiles
              </TextLink>
            )}
          </div>

          <div className="relative lg:col-span-7">
            <div className="rounded-lg border border-line bg-white p-3 sm:p-5 lg:sticky lg:top-28">
              <MarketsMap />
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line px-2 pt-4 text-sm text-ink-muted">
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className={cn("size-3 rounded-sm border", tierSwatch.focus)} />
                  Initial focus
                </span>
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className={cn("size-3 rounded-sm border", tierSwatch.selective)} />
                  Selective
                </span>
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className={cn("size-3 rounded-sm border", tierSwatch.partner)} />
                  Partner-led, future
                </span>
                <span className="ml-auto font-mono text-xs text-ink-muted">Source: Natural Earth</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
