/**
 * Contact form options derived from site content, plus server-side input
 * normalisation. Options are passed to the client form as props.
 */
import { technologyCategories } from "@/content/technology";
import { services } from "@/content/services";
import { markets } from "@/content/markets";
import { MESSAGE_MAX, type ContactInput } from "./contact";

export type Option = { value: string; label: string };

export const contactOptions = {
  enquirerType: [
    { value: "vendor", label: "Technology vendor" },
    { value: "partner", label: "Regional partner (reseller, distributor, SI or MSP)" },
    { value: "other", label: "Other" },
  ],
  intent: [
    { value: "discussion", label: "A 30-minute ASEAN expansion discussion" },
    { value: "enquiry", label: "A written response to my enquiry" },
  ],
  presence: [
    { value: "none", label: "No presence in Southeast Asia yet" },
    { value: "inbound", label: "Inbound interest, but no dedicated coverage" },
    { value: "customers", label: "Some regional customers, limited sales coverage" },
    { value: "partners", label: "Distributor or partners in place, results below expectations" },
    { value: "team", label: "Established regional team, seeking additional capacity" },
    { value: "unsure", label: "Not sure / prefer to discuss" },
  ],
  technology: [
    ...technologyCategories.map((c) => ({ value: c.id, label: c.name })),
    { value: "other", label: "Other enterprise technology" },
  ],
  services: [
    ...services.map((s) => ({ value: s.slug, label: s.name })),
    { value: "unsure", label: "Not sure yet" },
  ],
  markets: [
    ...markets.map((m) => ({ value: m.slug, label: m.name })),
    { value: "undecided", label: "Not yet decided" },
  ],
} satisfies Record<string, Option[]>;

export type ContactOptions = typeof contactOptions;

function str(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function pick(v: unknown, options: Option[]) {
  return typeof v === "string" && options.some((o) => o.value === v) ? v : "";
}

function pickMany(v: unknown, options: Option[]) {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.filter((x): x is string => typeof x === "string" && options.some((o) => o.value === x)))];
}

/** Normalises raw input into a clean ContactInput (unknown values are dropped). */
export function normaliseContact(raw: unknown): ContactInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    enquirerType: pick(r.enquirerType, contactOptions.enquirerType) || "vendor",
    intent: pick(r.intent, contactOptions.intent) || "discussion",
    name: str(r.name, 120),
    email: str(r.email, 254),
    company: str(r.company, 160),
    website: str(r.website, 300),
    jobTitle: str(r.jobTitle, 120),
    presence: pick(r.presence, contactOptions.presence),
    technology: pick(r.technology, contactOptions.technology),
    services: pickMany(r.services, contactOptions.services),
    markets: pickMany(r.markets, contactOptions.markets),
    message: typeof r.message === "string" ? r.message.trim().slice(0, MESSAGE_MAX + 1) : "",
  };
}

export function labelFor(group: keyof typeof contactOptions, value: string) {
  return contactOptions[group].find((o) => o.value === value)?.label ?? value;
}

