import { differentiators } from "@/content/company";
import { Icon } from "@/components/ui/icon";
import { Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

export function DifferentiatorsSection({ showLink = true }: { showLink?: boolean }) {
  return (
    <Section tone="navy" labelledBy="why-title" className="overflow-hidden">
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 opacity-60" />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="why-title"
                dark
                eyebrow="Why ASEAN Technology Partners"
                title="Commercial execution, with technical depth."
                intro="We combine a technical understanding of sophisticated enterprise software with regional market knowledge and direct enterprise sales execution — and we stay accountable for building revenue, not just opening doors."
              />
              {showLink && (
                <TextLink href="/why-us" dark className="mt-8">
                  How we compare with the alternatives
                </TextLink>
              )}
            </div>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-8">
            {differentiators.map((d, i) => (
              <li
                key={d.title}
                className={`bg-navy p-7 ${i === differentiators.length - 1 ? "sm:col-span-2" : ""}`}
              >
                <Icon name={d.icon} className="size-6 text-teal" />
                <h3 className="mt-5 text-lg font-bold text-white">{d.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-mist">{d.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
