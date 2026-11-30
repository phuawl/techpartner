import Image from "next/image";
import { siteConfig } from "@/config/site";
import { employerDisclaimer, founder } from "@/content/founder";
import { Container, Eyebrow, TextLink } from "@/components/ui/primitives";

/** Credential ledger shared by the homepage band and the About page. */
export function FounderLedger({ compact = false }: { compact?: boolean }) {
  const rows = [
    {
      label: "Education",
      value: `${founder.education.qualification}, ${founder.education.institution}`,
    },
    {
      label: "Engineering",
      value: `${founder.engineering.role}, ${founder.engineering.organisation}`,
    },
    { label: "Enterprise sales", value: `${founder.salesExperience} in enterprise technology sales` },
    {
      label: "Previous employers",
      value: founder.salesCareer.map((c) => c.organisation).join(" · "),
    },
  ];
  return (
    <div>
      <dl className="divide-y divide-line border-y border-line">
        {rows.map((r) => (
          <div key={r.label} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:py-5">
            <dt className="label-mono pt-0.5 text-teal-ink">{r.label}</dt>
            <dd className={compact ? "text-[0.9375rem] text-ink" : "text-base text-ink sm:text-lg"}>{r.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-ink-muted">{employerDisclaimer}</p>
    </div>
  );
}

/** Condensed founder credibility section for the homepage. */
export function FounderBand() {
  return (
    <section aria-labelledby="founder-band-title" className="border-b border-line bg-white py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-5">Founder-led</Eyebrow>
            <h2 id="founder-band-title" className="text-3xl leading-[1.12] font-bold text-midnight sm:text-4xl">
              Senior enterprise sales experience, applied personally to your territory.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">
              {founder.name ? `${founder.name}, our founder,` : "Our founder"} trained as an electrical engineer,
              worked as a software engineer at A*STAR and has spent around 14 years selling enterprise technology.
              Every engagement is run personally.
            </p>
            {founder.photo && (
              <div className="mt-7 flex items-center gap-4">
                <Image
                  src={founder.photo}
                  alt={founder.name ?? founder.role}
                  width={64}
                  height={64}
                  className="size-16 rounded-full object-cover"
                />
                <div>
                  {founder.name && <p className="font-semibold text-midnight">{founder.name}</p>}
                  <p className="text-sm text-ink-muted">{founder.role}, {siteConfig.name}</p>
                </div>
              </div>
            )}
            <TextLink href="/about" className="mt-7">
              About the founder
            </TextLink>
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <FounderLedger />
          </div>
        </div>
      </Container>
    </section>
  );
}
