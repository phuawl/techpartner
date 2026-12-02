import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, serviceHref } from "@/content/services";
import { launchProgramme } from "@/content/launch-programme";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

/** Homepage services: an editorial list of three rows, with the flagship row emphasised. */
export function ServicesRowsSection() {
  return (
    <Section tone="white" labelledBy="services-title">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Core services"
            title="From market opportunity to commercial execution."
            className="lg:col-span-7"
          />
          <p className="text-lg leading-relaxed text-ink-muted lg:col-span-5">
            The value goes beyond introductions, contact lists and booked meetings: tested demand, progressed
            opportunities and productive partners. Use one service or combine them.
          </p>
        </div>

        <ul className="mt-12 border-t border-line">
          {services.map((s, i) => (
            <li key={s.slug} className="border-b border-line">
              <Link
                href={serviceHref(s.slug)}
                className={cn(
                  "group grid items-center gap-x-8 gap-y-3 px-5 py-8 transition-colors sm:px-8 md:grid-cols-12",
                  s.flagship ? "on-dark bg-midnight text-white hover:bg-navy" : "hover:bg-canvas",
                )}
              >
                <span className={cn("label-mono md:col-span-1", s.flagship ? "text-teal" : "text-ink-muted")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="md:col-span-4">
                  <span className={cn("block text-xl font-bold sm:text-2xl", s.flagship ? "text-white" : "text-midnight")}>
                    {s.name}
                  </span>
                  {s.flagship && <span className="label-mono mt-2 block text-teal">Flagship service</span>}
                </span>
                <span className={cn("leading-relaxed md:col-span-6", s.flagship ? "text-mist" : "text-ink-muted")}>
                  {s.summary}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className={cn(
                    "size-5 transition-transform duration-200 group-hover:translate-x-1 md:col-span-1 md:justify-self-end",
                    s.flagship ? "text-teal" : "text-teal-ink",
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[0.9375rem] text-ink-muted">
          New to the region?{" "}
          <Link href={launchProgramme.href} className="font-semibold text-teal-ink underline-offset-4 hover:underline">
            Start with the 90-day {launchProgramme.name}
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}
