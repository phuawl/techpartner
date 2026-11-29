import { Info } from "lucide-react";
import { processNote, processStages } from "@/content/company";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";

export function ProcessSection() {
  return (
    <Section tone="white" labelledBy="process-title" id="how-we-work">
      <Container>
        <SectionHeading
          id="process-title"
          eyebrow="How we work"
          title="A structured approach to regional growth."
          intro="Every engagement follows the same discipline, whether it starts with validation or goes straight to execution. Each stage ends with something concrete you can review."
        />

        <ol className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          <span aria-hidden="true" className="absolute top-[22px] right-[10%] left-[22px] hidden h-px bg-line-strong lg:block" />
          <span aria-hidden="true" className="absolute top-[22px] bottom-0 left-[22px] w-px bg-line-strong lg:hidden" />
          {processStages.map((stage) => (
            <li key={stage.number} className="relative pl-16 lg:pl-0">
              <span className="absolute top-0 left-0 flex size-11 items-center justify-center rounded-full border border-line-strong bg-white font-mono text-sm font-medium text-teal-ink lg:relative">
                {stage.number}
              </span>
              <h3 className="text-xl font-bold text-midnight lg:mt-7">{stage.name}</h3>
              <p className="mt-3 leading-relaxed text-ink-muted">{stage.description}</p>
              <div className="mt-5 border-t border-line pt-4">
                <p className="label-mono text-ink-muted">Deliverables</p>
                <ul className="mt-3 space-y-2 text-[0.9375rem] text-ink">
                  {stage.deliverables.map((d) => (
                    <li key={d} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-[0.55em] h-px w-3 shrink-0 bg-teal-ink" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-14 flex max-w-3xl gap-3 rounded-md border border-line bg-canvas p-5 text-[0.9375rem] leading-relaxed text-ink">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal-ink" />
          {processNote}
        </p>
      </Container>
    </Section>
  );
}
