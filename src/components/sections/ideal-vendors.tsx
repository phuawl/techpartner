import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { idealVendors } from "@/content/company";
import { Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";

/**
 * Who we are positioned to serve, including vendors already present in
 * Asia-Pacific that need more coverage, demand generation, channel
 * development or geographic reach.
 */
export function IdealVendorsSection({ tone = "white" }: { tone?: "white" | "canvas" }) {
  const { profile, entering, present } = idealVendors;
  return (
    <Section tone={tone} labelledBy="ideal-title" className="!py-20 sm:!py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading id="ideal-title" eyebrow="Who we serve" title="Technology vendors ready to grow in Asia-Pacific." />
            <MarkerList items={profile} className="mt-8 text-[0.9375rem] text-ink" />
          </div>
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:col-span-7">
            <div className="flex flex-col bg-white p-7">
              <p className="label-mono text-teal-ink">Starting out</p>
              <h3 className="mt-3 text-xl font-bold text-midnight">{entering.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">{entering.body}</p>
              <Link
                href={entering.href}
                className="group mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-teal-ink hover:underline"
              >
                {entering.cta}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="bg-white p-7">
              <p className="label-mono text-teal-ink">Expanding</p>
              <h3 className="mt-3 text-xl font-bold text-midnight">{present.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-muted">{present.body}</p>
              <ul className="mt-5 divide-y divide-line border-t border-line">
                {present.needs.map((n) => (
                  <li key={n.label}>
                    <Link href={n.href} className="group flex items-center justify-between gap-3 py-2.5 text-[0.9375rem] font-semibold text-midnight hover:text-teal-ink">
                      {n.label}
                      <ArrowRight aria-hidden="true" className="size-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-teal-ink" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
