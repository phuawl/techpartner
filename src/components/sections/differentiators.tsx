import { siteConfig } from "@/config/site";
import { differentiators } from "@/content/company";
import { Icon } from "@/components/ui/icon";
import { Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

/** Homepage: differentiation by method. The full set is on the Why Us page. */
export function AdvantagesSection() {
  const items = differentiators.filter((d) => d.home);
  return (
    <Section tone="navy" labelledBy="why-title" className="overflow-hidden">
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 opacity-60" />
      <Container className="relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="why-title"
            dark
            eyebrow="Why us"
            title={`Why work with ${siteConfig.name}?`}
            className="lg:col-span-7"
          />
          <p className="text-lg leading-relaxed text-mist lg:col-span-5">
            A specialist focus, a defined method and deliverables you can examine, applied to enterprise technology
            across five areas.
          </p>
        </div>

        <ol className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {items.map((d, i) => (
            <li key={d.title} className="border-t border-white/15 pt-7">
              <div className="flex items-center gap-4">
                <span className="font-mono text-3xl font-medium text-teal/80 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon name={d.icon} className="size-5 text-white/50" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">{d.title}</h3>
              <p className="mt-3 leading-relaxed text-mist">{d.summary}</p>
            </li>
          ))}
        </ol>

        <TextLink href="/why-us" dark className="mt-12">
          Our method and deliverables
        </TextLink>
      </Container>
    </Section>
  );
}
