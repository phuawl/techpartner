import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { technologyCategories, technologyHref } from "@/content/technology";
import { Icon } from "@/components/ui/icon";
import { Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

export function TechnologyGridSection() {
  return (
    <Section tone="dark" labelledBy="technology-title" className="overflow-hidden">
      <div aria-hidden="true" className="bg-grid-dark mask-fade-b absolute inset-0" />
      <Container className="relative">
        <SectionHeading
          id="technology-title"
          dark
          eyebrow="Technology focus"
          title="Built for companies shaping the future of enterprise technology."
          intro="We specialise in infrastructure, security, data and AI software — the categories where buyers are engineers and architects as well as executives."
        />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 xl:grid-cols-4">
          {technologyCategories.map((c) => (
            <li key={c.id} className="bg-midnight">
              <Link
                href={technologyHref(c.id)}
                className="group flex h-full flex-col p-7 transition-colors hover:bg-navy"
              >
                <span className="flex size-11 items-center justify-center rounded-md border border-teal/30 bg-teal/10">
                  <Icon name={c.icon} className="size-5 text-teal" />
                </span>
                <h3 className="mt-6 text-lg font-bold text-white">{c.name}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-mist">{c.summary}</p>
                <p className="mt-5 font-mono text-xs leading-relaxed tracking-wide text-white/50">
                  {c.areas.slice(0, 4).join(" · ")}
                  {c.areas.length > 4 && " · …"}
                </p>
                <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-teal opacity-80 transition-opacity group-hover:opacity-100">
                  How we help
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
          <li className="flex flex-col justify-between bg-navy p-7 sm:col-span-2 xl:col-span-1">
            <div>
              <p className="label-mono text-teal">Why it matters</p>
              <p className="mt-5 text-lg leading-snug font-semibold text-white">
                Complex products need commercial representatives who understand technical buyers.
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-mist">
                Qualifying technical fit early, holding a credible conversation with an architect and translating
                capability into business value — without overpromising — is what moves infrastructure deals forward.
              </p>
            </div>
            <TextLink href="/technology-focus" dark className="mt-8">
              Our technology focus
            </TextLink>
          </li>
        </ul>
        <p className="mt-6 text-sm text-white/50">
          Areas of specialisation. These are not products we currently represent or implementation services we
          provide.
        </p>
      </Container>
    </Section>
  );
}
