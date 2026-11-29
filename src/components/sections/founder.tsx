import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { LogoMark } from "@/components/layout/logo";
import { Container, Section, SectionHeading, TextLink } from "@/components/ui/primitives";

export function FounderSection({ showAboutLink = true }: { showAboutLink?: boolean }) {
  const { founder } = siteConfig;

  return (
    <Section tone="white" labelledBy="founder-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <figure className="relative overflow-hidden rounded-lg border border-line bg-midnight">
              {founder.photo ? (
                <Image
                  src={founder.photo}
                  alt={founder.name ? `${founder.name}, ${founder.role}` : `${founder.role}, ${siteConfig.name}`}
                  width={800}
                  height={960}
                  className="aspect-[5/6] w-full object-cover"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              ) : (
                <div className="on-dark relative flex aspect-[5/6] flex-col justify-between p-8 sm:aspect-[4/3] lg:aspect-[5/6]">
                  <div aria-hidden="true" className="bg-grid-dark absolute inset-0" />
                  <LogoMark className="relative size-14" />
                  <dl className="relative space-y-5">
                    {founder.credentials.map((c) => (
                      <div key={c.label} className="border-t border-white/10 pt-4">
                        <dt className="label-mono text-teal">{c.label}</dt>
                        <dd className="mt-1.5 text-[0.9375rem] leading-snug text-white">{c.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              {(founder.name || founder.photo) && (
                <figcaption className="border-t border-line bg-white px-6 py-4">
                  <span className="block font-semibold text-midnight">{founder.name ?? founder.role}</span>
                  <span className="block text-sm text-ink-muted">
                    {founder.name ? `${founder.role}, ${siteConfig.name}` : siteConfig.name}
                  </span>
                </figcaption>
              )}
            </figure>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              id="founder-title"
              eyebrow="Founder-led"
              title="Technical understanding. Commercial experience. Regional focus."
            />
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink-muted">
              <p>
                ASEAN Technology Partners is a founder-led business.
                {founder.name ? ` ${founder.name}` : " Our founder"} holds an Electrical Engineering degree from the
                National University of Singapore, started out as a software engineer, and has since spent
                approximately 14 years in enterprise technology sales — across enterprise software, industrial
                software, open-source technology and cloud infrastructure.
              </p>
              <p>
                That combination matters when the buyer is an architect, a platform team or a CISO. Understanding how
                a product works — and where it does not fit — makes it possible to qualify opportunities honestly,
                hold credible technical conversations and translate capability into a business case that procurement
                will accept.
              </p>
              <p>
                Every engagement is led personally by the founder. The experience described here is individual
                professional experience: ASEAN Technology Partners is a newly established company, and we intend to
                build its track record transparently, one engagement at a time.
              </p>
            </div>
            {founder.photo && (
              <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-line pt-6 sm:grid-cols-2">
                {founder.credentials.map((c) => (
                  <div key={c.label}>
                    <dt className="label-mono text-teal-ink">{c.label}</dt>
                    <dd className="mt-1 text-[0.9375rem] text-ink">{c.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              {showAboutLink && <TextLink href="/about">About the company</TextLink>}
              {founder.linkedin && (
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-teal-ink hover:underline"
                >
                  Founder on LinkedIn
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
