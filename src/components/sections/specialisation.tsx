import { specialisation } from "@/content/company";
import { Icon } from "@/components/ui/icon";
import { Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

/** Homepage: why enterprise technology needs specialist commercialisation. */
export function SpecialisationSection() {
  return (
    <Section tone="dark" labelledBy="specialisation-title" className="overflow-hidden">
      <div aria-hidden="true" className="bg-grid-dark mask-fade-b absolute inset-0 opacity-70" />
      <Container className="relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="specialisation-title"
            dark
            eyebrow="Our specialisation"
            title={specialisation.title}
            className="lg:col-span-7"
          />
          <p className="text-lg leading-relaxed text-mist lg:col-span-5">{specialisation.intro}</p>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {specialisation.capabilities.map((c) => (
            <li key={c.title} className="bg-midnight p-7">
              <Icon name={c.icon} className="size-6 text-teal" />
              <h3 className="mt-6 text-lg leading-snug font-bold text-white">{c.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-mist">{c.description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-white/60">{specialisation.scope}</p>
          <TextLink href="/technology-focus" dark className="shrink-0">
            Our five areas of technology focus
          </TextLink>
        </div>
      </Container>
    </Section>
  );
}
