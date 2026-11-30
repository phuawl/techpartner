import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { technologyPillars, technologyHref } from "@/content/technology";
import { Icon } from "@/components/ui/icon";
import { Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

/** Homepage technology focus: a statement column beside five concise pillars. */
export function TechnologyGridSection() {
  return (
    <Section tone="dark" labelledBy="technology-title" className="overflow-hidden">
      <div aria-hidden="true" className="bg-grid-dark mask-fade-b absolute inset-0" />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="technology-title"
                dark
                eyebrow="Technology focus"
                title="Built for companies shaping the future of enterprise technology."
                intro="We focus on commercially proven, differentiated enterprise technology: sophisticated products, technical buyers and complex sales cycles that reward specialist commercial execution."
              />
              <TextLink href="/technology-focus" dark className="mt-8">
                Technology areas in detail
              </TextLink>
              <p className="mt-8 text-sm text-white/50">
                Areas of commercial focus — not vendor relationships or authorised product portfolios.
              </p>
            </div>
          </div>
          <ul className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
            {technologyPillars.map((p) => (
              <li key={p.id}>
                <Link
                  href={technologyHref(p.id)}
                  className="group grid grid-cols-[auto_1fr_auto] items-start gap-5 py-5 transition-colors"
                >
                  <Icon name={p.icon} className="mt-1 size-5 text-teal" />
                  <span>
                    <span className="block text-lg font-semibold text-white group-hover:text-teal-300">{p.name}</span>
                    <span className="mt-1.5 hidden font-mono text-xs leading-relaxed tracking-wide text-white/50 sm:block">
                      {p.areas.slice(0, 4).join(" · ")} · …
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 size-4 text-white/40 transition-colors group-hover:text-teal"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
