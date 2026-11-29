import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { journeys } from "@/content/company";
import { serviceHref } from "@/content/services";
import { Icon } from "@/components/ui/icon";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";

export function JourneysSection() {
  return (
    <Section tone="white" labelledBy="journeys-title">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="journeys-title"
            eyebrow="Your starting point"
            title="Where are you in your ASEAN growth journey?"
            className="lg:col-span-7"
          />
          <p className="text-lg leading-relaxed text-ink-muted lg:col-span-5">
            Some vendors are evaluating the region for the first time. Others already have customers or partners
            here but not the coverage to grow. Each starting point needs a different first move.
          </p>
        </div>

        <ol className="mt-14 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          {journeys.map((j) => (
            <li key={j.step} className="border-r border-b border-line">
              <Link
                href={serviceHref(j.service)}
                className="group relative flex h-full flex-col p-7 transition-colors hover:bg-canvas sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-teal transition-transform duration-300 group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between">
                  <span className="label-mono text-ink-muted">{j.step}</span>
                  <Icon name={j.icon} className="size-6 text-teal-ink" />
                </div>
                <h3 className="mt-10 text-xl font-bold text-midnight">{j.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{j.description}</p>
                <span className="mt-auto flex items-center gap-1.5 pt-8 text-sm font-semibold text-teal-ink">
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
