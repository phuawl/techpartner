import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { journeys } from "@/content/company";
import { serviceHref } from "@/content/services";
import { Icon } from "@/components/ui/icon";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";

/** Customer challenges: four starting points, laid out as an open row rather than boxed cards. */
export function JourneysSection() {
  return (
    <Section tone="canvas" labelledBy="journeys-title" className="!py-20 sm:!py-24">
      <Container>
        <SectionHeading
          id="journeys-title"
          eyebrow="Your starting point"
          title="Where are you in your Asia-Pacific growth journey?"
        />
        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {journeys.map((j) => (
            <li key={j.step}>
              <Link href={serviceHref(j.service)} className="group block border-t-2 border-line-strong pt-6 transition-colors hover:border-teal-ink">
                <div className="flex items-center gap-3">
                  <Icon name={j.icon} className="size-5 text-teal-ink" />
                  <span className="label-mono text-ink-muted">{j.step}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-midnight">{j.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{j.description}</p>
                <span className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-teal-ink">
                  {j.cta}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
