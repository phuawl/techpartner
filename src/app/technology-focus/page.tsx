import type { Metadata } from "next";
import Link from "next/link";
import { technologyCategories } from "@/content/technology";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Technology Focus: AI Infrastructure, Cybersecurity, Cloud-Native & Data",
  description:
    "We specialise in Asia-Pacific commercial development for AI infrastructure and LLMOps, cybersecurity and DevSecOps, cloud-native infrastructure, DevOps, observability, data infrastructure and cloud cost optimisation vendors.",
  path: "/technology-focus",
});

const principles = [
  {
    title: "Qualify technical fit early",
    body: "Understanding architectures, integration points and deployment constraints means poor-fit opportunities are identified before they consume your solutions engineers' time.",
  },
  {
    title: "Hold credible conversations with technical buyers",
    body: "Platform teams, architects and security leaders expect a seller who understands their environment. Technical fluency earns the second meeting.",
  },
  {
    title: "Translate capability into business value",
    body: "Infrastructure decisions are approved by executives and procurement. The business case — risk, cost, speed, resilience — has to be made in their terms.",
  },
  {
    title: "Never overpromise",
    body: "Knowing where a product does not fit is as important as knowing where it does. Accurate representation protects your reputation in a region where references travel.",
  },
];

export default function TechnologyFocusPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology focus"
        title="Specialists in the software that runs modern enterprises."
        intro={
          <p>
            We focus on infrastructure, security, data and AI software — categories where the buyer is often an
            engineer, an architect or a CISO as well as an executive, and where representing the product well requires
            genuine technical understanding.
          </p>
        }
        crumbs={[{ name: "Technology Focus", path: "/technology-focus" }]}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      <Section tone="white" labelledBy="principles-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="principles-title"
              eyebrow="Why specialisation matters"
              title="Complex products need technically fluent representation."
              intro="Our founder's background in electrical engineering and software engineering shapes how we sell: with an understanding of how the product works, who uses it and what it replaces."
              className="lg:col-span-5"
            />
            <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:col-span-7">
              {principles.map((p, i) => (
                <li key={p.title} className="bg-white p-7">
                  <span className="label-mono text-teal-ink">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-lg font-bold text-midnight">{p.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="canvas" labelledBy="categories-title" className="!pb-12">
        <Container>
          <SectionHeading
            id="categories-title"
            eyebrow="Seven areas of focus"
            title="Where we concentrate."
            intro="These are areas of specialisation — not products we currently represent, and not implementation services we provide."
          />
          <nav aria-label="Technology categories" className="mt-10">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 border-y border-line py-5">
              {technologyCategories.map((c) => (
                <li key={c.id}>
                  <Link href={`#${c.id}`} className="text-[0.9375rem] font-semibold text-teal-ink hover:underline">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </Section>

      <div className="bg-canvas pb-24">
        <Container>
          <div className="space-y-6">
            {technologyCategories.map((c, i) => (
              <article
                key={c.id}
                id={c.id}
                aria-labelledby={`${c.id}-title`}
                className="scroll-mt-28 overflow-hidden rounded-lg border border-line bg-white"
              >
                <div className="grid lg:grid-cols-12">
                  <div className="on-dark relative bg-midnight p-8 text-white lg:col-span-4">
                    <div aria-hidden="true" className="bg-grid-dark absolute inset-0 opacity-70" />
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <span className="flex size-12 items-center justify-center rounded-md border border-teal/30 bg-teal/10">
                          <Icon name={c.icon} className="size-6 text-teal" />
                        </span>
                        <span className="label-mono text-white/50">{String(i + 1).padStart(2, "0")} / 07</span>
                      </div>
                      <h2 id={`${c.id}-title`} className="mt-8 text-2xl leading-tight font-bold">
                        {c.name}
                      </h2>
                      <p className="mt-4 leading-relaxed text-mist">{c.summary}</p>
                    </div>
                  </div>
                  <div className="grid gap-8 p-8 lg:col-span-8 lg:grid-cols-2">
                    <div>
                      <h3 className="label-mono text-ink-muted">Includes</h3>
                      <MarkerList items={c.areas} className="mt-4 text-[0.9375rem] text-ink" />
                    </div>
                    <div className="space-y-6">
                      <div>
                        <h3 className="label-mono text-ink-muted">Typical regional buyers</h3>
                        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink">{c.buyers}</p>
                      </div>
                      <div>
                        <h3 className="label-mono text-teal-ink">How we help vendors</h3>
                        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink">{c.howWeHelp}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Buyer descriptions are general observations about where demand for each category typically sits. They are
            not claims about existing customer relationships.
          </p>
        </Container>
      </div>

      <CtaBand
        title="Building in one of these categories?"
        body="Tell us about your product and your regional ambitions. We will give you a candid view of the opportunity and whether we are the right partner to pursue it."
      />
    </>
  );
}
