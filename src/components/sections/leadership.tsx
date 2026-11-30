import { ArrowUpRight } from "lucide-react";
import { experienceDisclaimer, leadership, regionalRepresentatives, team } from "@/content/leadership";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";

function Ledger({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {rows.map((r) => (
        <div key={r.label} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
          <dt className="label-mono pt-0.5 text-teal-ink">{r.label}</dt>
          <dd className="text-[0.9375rem] leading-relaxed text-ink">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Concise leadership and professional experience. Deliberately secondary: no
 * photograph is required, and the section describes individual experience, not
 * the company's operating history. Team members and regional representatives
 * render here automatically once real entries are added to the content file.
 */
export function LeadershipSection() {
  const p = leadership;
  const rows = [
    p.name && { label: "Leadership", value: `${p.name}, ${p.title}` },
    p.education && { label: "Education", value: `${p.education.qualification}, ${p.education.institution}` },
    p.engineering && { label: "Engineering", value: `${p.engineering.role}, ${p.engineering.organisation}` },
    p.salesExperience && { label: "Enterprise sales", value: `${p.salesExperience} in enterprise technology sales` },
    p.previousEmployers.length > 0 && {
      label: "Previous employers",
      value: p.previousEmployers.map((c) => c.organisation).join(" · "),
    },
    p.achievements.length > 0 && { label: "Achievements", value: p.achievements.join(" · ") },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <Section tone="white" labelledBy="leadership-title" className="!py-16 sm:!py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              id="leadership-title"
              eyebrow="Leadership"
              title="Engineering and enterprise sales experience."
              intro={
                <p>
                  Our leadership brings an engineering background and approximately 14 years of individual enterprise
                  technology sales experience across infrastructure, open-source and industrial software.
                </p>
              }
            />
            {p.linkedin && (
              <a
                href={p.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-teal-ink hover:underline"
              >
                LinkedIn profile
                <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
          <div className="lg:col-span-7">
            <Ledger rows={rows} />
            <p className="mt-4 rounded-md bg-canvas p-4 text-sm leading-relaxed text-ink-muted">{experienceDisclaimer}</p>
          </div>
        </div>

        {team.length > 0 && (
          <div className="mt-14 border-t border-line pt-10">
            <h3 className="label-mono text-teal-ink">Team</h3>
            <ul className="mt-6 grid gap-8 sm:grid-cols-2">
              {team.map((m, i) => (
                <li key={m.name ?? i}>
                  <p className="font-bold text-midnight">{m.name ?? m.title}</p>
                  <p className="text-sm text-ink-muted">{m.title}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        {regionalRepresentatives.length > 0 && (
          <div className="mt-14 border-t border-line pt-10">
            <h3 className="label-mono text-teal-ink">Regional representatives</h3>
            <ul className="mt-6 grid gap-8 sm:grid-cols-2">
              {regionalRepresentatives.map((r) => (
                <li key={r.name}>
                  <p className="font-bold text-midnight">{r.name}</p>
                  <p className="text-sm text-ink-muted">{r.country}</p>
                  <p className="mt-2 text-[0.9375rem] text-ink">{r.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </Section>
  );
}
