import { env } from "@/config/site";

/**
 * Founder profile.
 *
 * Everything here describes the founder's INDIVIDUAL professional experience.
 * It is not the company's track record, and previous employers are not
 * clients or partners of ASEAN Technology Partners. Employer names are shown
 * as text only — do not add employer logos without permission.
 *
 * Only add facts the founder has confirmed. Optional fields left as null are
 * not rendered, so the profile never shows placeholders.
 */

export type CareerEntry = {
  organisation: string;
  /** Neutral, publicly accurate description of what the organisation does. */
  descriptor: string;
  /** Optional, e.g. "Enterprise Account Manager". Rendered only when set. */
  role: string | null;
  /** Optional, e.g. "2015–2018". Rendered only when set. */
  period: string | null;
};

export const founder = {
  /** Set NEXT_PUBLIC_FOUNDER_NAME or replace null with the name. */
  name: env("NEXT_PUBLIC_FOUNDER_NAME"),
  role: env("NEXT_PUBLIC_FOUNDER_ROLE") ?? "Founder",
  /** Path under /public, e.g. "/images/founder.jpg" (portrait, about 800×960). */
  photo: env("NEXT_PUBLIC_FOUNDER_PHOTO"),
  linkedin: env("NEXT_PUBLIC_FOUNDER_LINKEDIN_URL"),

  education: {
    qualification: "Electrical Engineering degree",
    institution: "National University of Singapore",
  },
  engineering: {
    role: "Software engineer",
    organisation: "A*STAR",
    organisationFull: "Agency for Science, Technology and Research",
  },
  salesExperience: "Approximately 14 years",

  /**
   * Previous enterprise technology employers. Listed alphabetically unless
   * periods are provided, in which case add them in chronological order and
   * the page will present them as a timeline.
   */
  salesCareer: [
    { organisation: "AspenTech", descriptor: "Industrial software", role: null, period: null },
    { organisation: "Autonomy", descriptor: "Enterprise information management software", role: null, period: null },
    { organisation: "CallidusCloud", descriptor: "Sales performance management SaaS", role: null, period: null },
    { organisation: "Oracle", descriptor: "Database, applications and cloud infrastructure", role: null, period: null },
    { organisation: "Sitecore", descriptor: "Digital experience software", role: null, period: null },
    { organisation: "SUSE", descriptor: "Open-source and cloud-native infrastructure", role: null, period: null },
  ] satisfies CareerEntry[],

  /** Technology domains covered across the founder's career. */
  domains: ["Enterprise software", "Industrial software", "Open-source technology", "Cloud infrastructure"],

  /**
   * Additional achievements — add ONLY verified, attributable facts, for
   * example "President's Club, 2019 (Oracle)". Empty by default.
   */
  achievements: [] as string[],
};

export function founderDisplayName() {
  return founder.name ?? "Our founder";
}

export const employerDisclaimer =
  "Previous employers are listed to describe the founder's individual experience. They are not clients, partners or references of ASEAN Technology Partners.";

export function hasCareerPeriods() {
  return founder.salesCareer.every((c) => Boolean(c.period));
}
