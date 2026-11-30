import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { employerDisclaimer, founder, hasCareerPeriods } from "@/content/founder";
import { LogoMark } from "@/components/layout/logo";
import { Container, Eyebrow, MarkerList, Section } from "@/components/ui/primitives";

/**
 * Full founder profile for the About page: portrait (or a credentials panel
 * when no photo is configured), narrative, career path and any verified
 * achievements. Nothing incomplete is rendered — optional fields are omitted.
 */
export function FounderProfile() {
  const timeline = hasCareerPeriods();

  return (
    <Section tone="white" labelledBy="founder-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <figure className="lg:sticky lg:top-28">
              {founder.photo ? (
                <Image
                  src={founder.photo}
                  alt={founder.name ? `${founder.name}, ${founder.role}` : founder.role}
                  width={800}
                  height={960}
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="aspect-[5/6] w-full rounded-lg object-cover"
                />
              ) : (
                <div className="on-dark relative flex aspect-[5/4] flex-col justify-between overflow-hidden rounded-lg bg-midnight p-8 lg:aspect-[5/6]">
                  <div aria-hidden="true" className="bg-grid-dark absolute inset-0" />
                  <LogoMark className="relative size-14" />
                  <p className="relative text-2xl leading-snug font-bold text-white">
                    Engineer by training.
                    <br />
                    <span className="text-teal">Enterprise seller by profession.</span>
                  </p>
                </div>
              )}
              {(founder.name || founder.linkedin) && (
                <figcaption className="mt-4">
                  {founder.name && <span className="block text-lg font-bold text-midnight">{founder.name}</span>}
                  <span className="block text-ink-muted">{founder.role}, {siteConfig.name}</span>
                  {founder.linkedin && (
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-teal-ink hover:underline"
                    >
                      LinkedIn profile
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                </figcaption>
              )}
            </figure>
          </div>

          <div className="lg:col-span-8">
            <Eyebrow className="mb-5">The founder</Eyebrow>
            <h2 id="founder-title" className="text-3xl leading-[1.12] font-bold text-midnight sm:text-4xl">
              Technical understanding. Commercial experience. Regional focus.
            </h2>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink-muted">
              <p>
                {founder.name ?? "Our founder"} holds an {founder.education.qualification} from the{" "}
                {founder.education.institution}, worked as a {founder.engineering.role.toLowerCase()} at{" "}
                {founder.engineering.organisation} ({founder.engineering.organisationFull}), and has spent{" "}
                {founder.salesExperience.toLowerCase()} in enterprise technology sales.
              </p>
              <p>
                That career has covered {founder.domains.join(", ").toLowerCase().replace(/, ([^,]*)$/, " and $1")} —
                selling to technical and business stakeholders through long, multi-stakeholder cycles with technical
                evaluations and formal procurement.
              </p>
              <p>
                The combination matters when the buyer is an architect, a platform team or a CISO. Understanding how a
                product works — and where it does not fit — makes it possible to qualify honestly, hold credible
                technical conversations and build a business case procurement will accept.
              </p>
            </div>

            <h3 className="mt-14 text-xl font-bold text-midnight">Career path</h3>
            <ol className="mt-6 border-l border-line-strong">
              <CareerStep label="Education" title={founder.education.institution} detail={founder.education.qualification} />
              <CareerStep
                label="Engineering"
                title={`${founder.engineering.organisation} — ${founder.engineering.organisationFull}`}
                detail={founder.engineering.role}
              />
              <li className="relative pb-10 pl-8">
                <Marker />
                <p className="label-mono text-teal-ink">Enterprise technology sales · {founder.salesExperience}</p>
                <ul className={timeline ? "mt-4 space-y-4" : "mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2"}>
                  {founder.salesCareer.map((c) => (
                    <li key={c.organisation}>
                      <p className="font-semibold text-midnight">
                        {c.organisation}
                        {c.period && <span className="ml-2 font-mono text-sm font-normal text-ink-muted">{c.period}</span>}
                      </p>
                      <p className="text-[0.9375rem] text-ink-muted">
                        {c.role ? `${c.role} · ` : ""}
                        {c.descriptor}
                      </p>
                    </li>
                  ))}
                </ul>
                {!timeline && (
                  <p className="mt-4 text-sm text-ink-muted">Listed alphabetically.</p>
                )}
              </li>
              <CareerStep label="Today" title={siteConfig.name} detail={`${founder.role}, Singapore`} last />
            </ol>
            <p className="mt-6 rounded-md bg-canvas p-4 text-sm leading-relaxed text-ink-muted">{employerDisclaimer}</p>

            {founder.achievements.length > 0 && (
              <>
                <h3 className="mt-12 text-xl font-bold text-midnight">Selected achievements</h3>
                <MarkerList items={founder.achievements} className="mt-5 text-ink" />
              </>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Marker() {
  return (
    <span aria-hidden="true" className="absolute top-1 -left-[7px] size-[13px] rotate-45 border-2 border-teal-ink bg-white" />
  );
}

function CareerStep({ label, title, detail, last }: { label: string; title: string; detail: string; last?: boolean }) {
  return (
    <li className={`relative pl-8 ${last ? "" : "pb-10"}`}>
      <Marker />
      <p className="label-mono text-teal-ink">{label}</p>
      <p className="mt-2 font-semibold text-midnight">{title}</p>
      <p className="text-[0.9375rem] text-ink-muted">{detail}</p>
    </li>
  );
}
