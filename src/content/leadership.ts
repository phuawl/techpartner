import { env } from "@/config/site";

/**
 * Leadership and professional experience.
 *
 * This describes the INDIVIDUAL professional experience of the company's
 * leadership. It is not the company's operating history or track record, and
 * previous employers are not clients, partners or references of the company.
 * Employer names are shown as text only — do not add logos without permission.
 *
 * The model supports more people over time: append to `team` when real
 * people join, and to `regionalRepresentatives` when real country-level
 * representatives are appointed. Both are empty and render nothing until
 * populated. Never add placeholder or illustrative people.
 */

export type CareerEntry = {
  organisation: string;
  /** Neutral, publicly accurate description of what the organisation does. */
  descriptor: string;
  /** Optional role and period, rendered only when set. */
  role: string | null;
  period: string | null;
};

export type LeadershipProfile = {
  /** Optional. Leave null to show the role only. */
  name: string | null;
  title: string;
  linkedin: string | null;
  education: { qualification: string; institution: string } | null;
  engineering: { role: string; organisation: string; organisationFull: string } | null;
  salesExperience: string | null;
  previousEmployers: CareerEntry[];
  domains: string[];
  /** Verified, attributable achievements only. */
  achievements: string[];
};

export const leadership: LeadershipProfile = {
  name: env("NEXT_PUBLIC_LEADERSHIP_NAME"),
  title: env("NEXT_PUBLIC_LEADERSHIP_TITLE") ?? "Founder",
  linkedin: env("NEXT_PUBLIC_LEADERSHIP_LINKEDIN_URL"),
  education: { qualification: "Electrical Engineering degree", institution: "National University of Singapore" },
  engineering: {
    role: "Software engineer",
    organisation: "A*STAR",
    organisationFull: "Agency for Science, Technology and Research",
  },
  salesExperience: "Approximately 14 years",
  previousEmployers: [
    { organisation: "AspenTech", descriptor: "Industrial software", role: null, period: null },
    { organisation: "Autonomy", descriptor: "Enterprise information management software", role: null, period: null },
    { organisation: "CallidusCloud", descriptor: "Sales performance management SaaS", role: null, period: null },
    { organisation: "Oracle", descriptor: "Database, applications and cloud infrastructure", role: null, period: null },
    { organisation: "Sitecore", descriptor: "Digital experience software", role: null, period: null },
    { organisation: "SUSE", descriptor: "Open-source and cloud-native infrastructure", role: null, period: null },
  ],
  domains: ["Enterprise software", "Industrial software", "Open-source technology", "Cloud infrastructure"],
  achievements: [],
};

/** Additional team members. Empty until real people join. */
export const team: LeadershipProfile[] = [];

/** Country-level representatives. Empty until real representatives are appointed. */
export const regionalRepresentatives: { name: string; country: string; summary: string }[] = [];

export const experienceDisclaimer =
  "This describes the leadership's individual professional experience. Previous employers are not clients, partners or references of the company, and this is not the company's operating history.";

/** Short, truthful credibility points used across the site. */
export const leadershipHighlights = [
  { label: "Engineering background", detail: "Electrical engineering and software engineering" },
  { label: "Enterprise sales experience", detail: "Approximately 14 years in enterprise technology sales" },
  { label: "Software industry expertise", detail: "Infrastructure, open-source and industrial software" },
];
