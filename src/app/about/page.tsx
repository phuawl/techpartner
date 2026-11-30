import type { Metadata } from "next";
import { mission, vision } from "@/content/company";
import { primaryCta } from "@/content/navigation";
import { launchProgramme } from "@/content/launch-programme";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { LeadershipSection } from "@/components/sections/leadership";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink, Container, MarkerList, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "About: Enterprise Technology Commercialisation in Asia-Pacific",
  description:
    "Asia Technology Partners is a Singapore-based enterprise technology commercialisation company. We help global infrastructure software vendors enter new markets, win enterprise customers and build channels across Asia-Pacific.",
  path: "/about",
});

const methodology = [
  { title: "Structured engagement", body: "A defined sequence — discover, validate, develop, execute, scale — with a review point at each stage." },
  { title: "Market and technology intelligence", body: "Account research, competitive analysis and buyer feedback, captured and reported rather than left in anyone's head." },
  { title: "Direct commercial accountability", body: "Agreed measures, weekly reporting and a single accountable lead for every engagement." },
  { title: "Direct and partner-led reach", body: "Enterprise selling and partner development managed together, chosen per vendor and per market." },
];

const today = [
  "Asia-Pacific market validation",
  "Fractional sales leadership for enterprise technology vendors",
  "Channel development with regional partners",
  "A structured 90-day market launch programme",
];

const overTime = [
  "Regional representation as the team grows",
  "Technology partnerships and distribution",
  "Solutions and technical advisory",
  "Market intelligence products",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="An enterprise technology commercialisation company, based in Singapore."
        intro={
          <p>
            {siteConfig.name} helps international infrastructure, security, data and AI software companies build
            revenue across Asia-Pacific — from validating the opportunity to winning enterprise customers and
            developing regional partners.
          </p>
        }
        crumbs={[{ name: "About", path: "/about" }]}
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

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
                Asia-Pacific enterprises are investing in the same infrastructure, security and AI technologies as
                their peers elsewhere. Between them and international vendors sits a gap that is easy to underestimate:
                distance, time zones, unfamiliar buying processes and partner ecosystems that reward incumbents.
              </p>
              <p>
                Vendors usually try to bridge it with a distributor, a single regional hire or a strategy project. Each
                can work; each leaves a gap of its own. We exist to fill it with technically fluent, accountable selling
                that is built around a repeatable commercial method.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Method */}
      <Section tone="canvas" labelledBy="method-title">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              id="method-title"
              eyebrow="How we operate"
              title="A commercial method, not a personality."
              className="lg:col-span-7"
            />
            <p className="text-lg leading-relaxed text-ink-muted lg:col-span-5">
              Our value comes from the way engagements are structured and run, so results do not depend on any one
              individual&apos;s contacts or memory.
            </p>
          </div>
          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {methodology.map((m, i) => (
              <li key={m.title} className="border-t-2 border-line-strong pt-6">
                <span className="label-mono text-teal-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold text-midnight">{m.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-muted">{m.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            <TextLink href={launchProgramme.href}>The {launchProgramme.name}</TextLink>
            <TextLink href="/services">All services</TextLink>
            <TextLink href="/insights">Technology intelligence</TextLink>
          </div>
        </Container>
      </Section>

      {/* Today vs over time */}
      <Section tone="white" labelledBy="direction-title">
        <Container>
          <SectionHeading
            id="direction-title"
            eyebrow="Today and over time"
            title="Focused today. Built to grow."
            intro="We are clear about what we do now and what we hope to build. Nothing in the second column is a current offering."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
            <div className="bg-white p-8">
              <p className="label-mono text-teal-ink">What we do today</p>
              <MarkerList items={today} className="mt-6 text-ink" />
              <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-ink-muted">
                Technical architecture, deployment, implementation and support remain with each vendor or its appointed
                implementation partners.
              </p>
            </div>
            <div className="bg-canvas p-8">
              <p className="label-mono text-ink-muted">Ambition — not currently offered</p>
              <MarkerList items={overTime} className="mt-6 text-ink-muted" />
              <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-ink-muted">
                We will add capabilities only when they are commercially justified and we can deliver them well.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <LeadershipSection />

      <Section tone="canvas" labelledBy="history-title" className="!py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <SectionHeading
              id="history-title"
              eyebrow="Transparency"
              title="Leadership experience is not corporate history."
              className="lg:col-span-5"
            />
            <p className="text-lg leading-relaxed text-ink-muted lg:col-span-7">
              {siteConfig.name} is a newly established company. We do not present the leadership&apos;s earlier
              experience as the company&apos;s operating history, and we do not publish client names, testimonials or
              results we have not earned. Case studies and research will appear on our{" "}
              <TextLink href="/insights" className="inline-flex">
                Insights page
              </TextLink>{" "}
              as genuine, approved material becomes available.
            </p>
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
