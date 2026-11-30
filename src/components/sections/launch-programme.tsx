import { Info } from "lucide-react";
import { launchProgramme } from "@/content/launch-programme";
import { primaryCta } from "@/content/navigation";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

/**
 * 90-day timeline: a ruled track with milestone markers at days 30, 60 and 90,
 * and one column per phase. Used on the homepage (compact) and the programme
 * page (full, with deliverables).
 */
export function LaunchTimeline({ detailed = false }: { detailed?: boolean }) {
  const { phases } = launchProgramme;
  return (
    <ol className="relative grid gap-10 md:grid-cols-3 md:gap-0">
      {/* Track (desktop) */}
      <span
        aria-hidden="true"
        className="absolute top-[10px] left-0 hidden h-[3px] w-full origin-left bg-gradient-to-r from-teal-ink via-teal to-teal-ink/40 md:block"
      />
      {phases.map((phase, i) => (
        <li key={phase.days} className={cn("relative md:pt-12 md:pr-8", i > 0 && "md:pl-8")}>
          {/* Day marker */}
          <div className="flex items-center gap-3 md:block">
            <span
              aria-hidden="true"
              className="relative z-10 block size-6 rotate-45 border-2 border-teal-ink bg-white md:absolute md:top-0 md:right-[-12px]"
            />
            <span className="label-mono text-teal-ink">{phase.days}</span>
          </div>
          <h3 className="mt-4 text-xl font-bold text-midnight md:mt-3">{phase.name}</h3>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{phase.activities.join(" · ")}</p>
          <div className="mt-5 rounded-md border border-teal-ink/25 bg-teal-50 p-4">
            <p className="label-mono text-teal-ink">Deliverable · {phase.milestone.day}</p>
            <p className="mt-2 leading-snug font-bold text-midnight">{phase.keyDeliverable.name}</p>
            {detailed && <p className="mt-2 text-sm leading-relaxed text-ink-muted">{phase.keyDeliverable.summary}</p>}
          </div>
          {detailed && (
            <div className="mt-6">
              <p className="label-mono text-ink-muted">Contents</p>
              <ul className="mt-3 space-y-2 text-[0.9375rem] text-ink">
                {phase.deliverables.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-teal-ink" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className={cn("mt-6 border-l-2 border-teal pl-4", !detailed && "mt-5")}>
            <p className="text-sm font-semibold text-midnight">
              {phase.milestone.day}: {phase.milestone.name}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">{phase.milestone.description}</p>
            {detailed && (
              <ul className="mt-3 space-y-1.5 text-sm text-ink">
                {phase.milestone.agenda.map((a) => (
                  <li key={a} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[0.6em] size-1 shrink-0 rotate-45 bg-teal-ink" />
                    {a}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Homepage section introducing the programme. */
export function LaunchProgrammeSection() {
  return (
    <Section tone="white" labelledBy="launch-title">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="launch-title"
            eyebrow={launchProgramme.name}
            title={launchProgramme.headline}
            className="lg:col-span-8"
          />
          <p className="text-lg leading-relaxed text-ink-muted lg:col-span-4">
            For commercially proven vendors who want evidence before committing to hires, partners or an entity.
          </p>
        </div>

        <div className="mt-14">
          <LaunchTimeline />
        </div>

        <div className="mt-14 flex flex-col gap-8 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="flex max-w-2xl gap-3 text-sm leading-relaxed text-ink-muted">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-teal-ink" />
            Illustrative structure. Scope and commercial terms are agreed with each vendor, and we do not guarantee
            meetings, pipeline value or sales results.
          </p>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ButtonLink href={launchProgramme.href} variant="dark">
              Explore the programme
            </ButtonLink>
            <ButtonLink href={primaryCta.href} variant="outline" arrow={false}>
              {primaryCta.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
