import { siteConfig } from "@/config/site";
import { advantages } from "@/content/company";
import { Icon } from "@/components/ui/icon";
import { Container, MarkerList, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

/**
 * The four competitive advantages. Compact on the homepage; with detail and
 * supporting points on the Why Us page.
 */
export function AdvantagesSection({ detailed = false }: { detailed?: boolean }) {
  return (
    <Section tone="navy" labelledBy="why-title" className="overflow-hidden">
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 opacity-60" />
      <Container className="relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="why-title"
            dark
            eyebrow={`Why ${siteConfig.name}`}
            title="A specialist sales organisation, not a generalist agency."
            className="lg:col-span-7"
          />
          <p className="text-lg leading-relaxed text-mist lg:col-span-5">
            A boutique model trades breadth for depth: dedicated senior sales leadership, one category of software and responsibility
            for the whole sales cycle.
          </p>
        </div>

        <ol className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {advantages.map((a, i) => (
            <li key={a.title} className="border-t border-white/15 pt-7">
              <div className="flex items-center gap-4">
                <span className="font-mono text-3xl font-medium text-teal/80 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon name={a.icon} className="size-5 text-white/50" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">{a.title}</h3>
              <p className="mt-3 leading-relaxed text-mist">{detailed ? a.detail : a.summary}</p>
              {detailed && <MarkerList items={a.points} dark className="mt-5 text-[0.9375rem] text-white/85" />}
            </li>
          ))}
        </ol>

        {!detailed && (
          <TextLink href="/why-us" dark className="mt-12">
            How the boutique model compares
          </TextLink>
        )}
      </Container>
    </Section>
  );
}
