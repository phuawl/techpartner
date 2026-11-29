import type { Metadata } from "next";
import { mission, vision } from "@/content/company";
import { primaryCta } from "@/content/navigation";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { FounderProfile } from "@/components/sections/founder";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "About: Founder-Led Enterprise Technology Sales in Southeast Asia",
  description:
    "ASEAN Technology Partners is a founder-led, Singapore-based enterprise technology sales organisation. Meet the founder: NUS Electrical Engineering, former A*STAR software engineer and around 14 years in enterprise technology sales.",
  path: "/about",
});

const principles = [
  {
    title: "Accountable for revenue, not activity",
    body: "We measure progress by real opportunities and partnerships, and report on it transparently every week.",
  },
  {
    title: "Candid from the first conversation",
    body: "If a market, a segment or a product is not ready, we say so — even when it means not taking on an engagement.",
  },
  {
    title: "Technically informed, commercially focused",
    body: "We understand the technology well enough to represent it accurately, and keep the focus on the commercial outcome.",
  },
  {
    title: "Built to complement, not replace",
    body: "We work alongside your sales, technical and channel teams and your regional partners, never around them.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A founder-led enterprise technology sales organisation, based in Singapore."
        intro={
          <p>
            We help international infrastructure, security, data and AI software companies build revenue in Southeast
            Asia — from validating the opportunity to closing business and developing regional partners.
          </p>
        }
        crumbs={[{ name: "About", path: "/about" }]}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      <FounderProfile />

      <Section tone="canvas" labelledBy="transparency-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <SectionHeading
              id="transparency-title"
              eyebrow="Transparency"
              title="Individual experience, not a corporate track record."
              className="lg:col-span-5"
            />
            <div className="space-y-5 text-lg leading-relaxed text-ink-muted lg:col-span-7">
              <p>
                ASEAN Technology Partners is a newly established company. The experience described above belongs to
                the founder as an individual. We do not present it as the company&apos;s history, and we do not
                publish client names, testimonials or results we have not earned.
              </p>
              <p>
                Today we provide commercial representation, revenue development and channel development. Technical
                architecture, deployment, implementation and support remain with each vendor or its appointed
                implementation partners.
              </p>
              <p>
                Our long-term ambition is larger: to build a leading Southeast Asian enterprise technology
                commercialisation company. We will add capabilities only when they are commercially justified and when
                we can deliver them well.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white" labelledBy="mission-title">
        <Container>
          <h2 id="mission-title" className="sr-only">
            Mission and vision
          </h2>
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-2">
            <div className="bg-white p-8 sm:p-10">
              <p className="label-mono text-teal-ink">Mission</p>
              <p className="mt-5 text-2xl leading-snug font-bold text-midnight sm:text-[1.75rem]">{mission}</p>
            </div>
            <div className="on-dark bg-midnight p-8 text-white sm:p-10">
              <p className="label-mono text-teal">Long-term vision</p>
              <p className="mt-5 text-2xl leading-snug font-bold sm:text-[1.75rem]">{vision}</p>
            </div>
          </div>

          <div className="mt-20 grid gap-12 lg:grid-cols-12">
            <SectionHeading
              eyebrow="Why we exist"
              title="Good technology does not sell itself across borders."
              className="lg:col-span-5"
            />
            <div className="space-y-5 text-lg leading-relaxed text-ink-muted lg:col-span-7">
              <p>
                Southeast Asia&apos;s enterprises are investing in the same infrastructure, security and AI
                technologies as their peers elsewhere. Between them and international vendors sits a gap that is easy
                to underestimate: distance, time zones, unfamiliar buying processes and partner ecosystems that reward
                incumbents.
              </p>
              <p>
                Vendors usually try to bridge it with a distributor, a single regional hire or a strategy project. Each
                can work; each leaves a gap of its own. We exist to fill it — with senior, technically fluent selling
                that stays accountable for building revenue.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="canvas" labelledBy="principles-title">
        <Container>
          <SectionHeading id="principles-title" eyebrow="Principles" title="How we work." />
          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <li key={p.title} className="border-t-2 border-line-strong pt-6">
                <span className="label-mono text-teal-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold text-midnight">{p.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{p.body}</p>
              </li>
            ))}
          </ol>
          <TextLink href="/partners" className="mt-12">
            Information for regional technology partners
          </TextLink>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
