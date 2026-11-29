/**
 * Contact form options derived from site content, plus server-side input
 * normalisation. Options are passed to the client form as props.
 */
import { technologyCategories } from "@/content/technology";
import { MESSAGE_MAX, type ContactInput } from "./contact";

export type Option = { value: string; label: string };

export const contactOptions = {
  enquirerType: [
    { value: "vendor", label: "Technology vendor" },
    { value: "partner", label: "Regional partner (reseller, distributor, SI or MSP)" },
    { value: "other", label: "Other" },
  ],
  presence: [
    { value: "none", label: "No presence in Southeast Asia yet" },
    { value: "inbound", label: "Inbound interest, but no dedicated coverage" },
    { value: "customers", label: "Some regional customers, limited sales coverage" },
    { value: "partners", label: "Distributor or partners in place, results below expectations" },
    { value: "team", label: "Established regional team, seeking additional capacity" },
  ],
  technology: [
    ...technologyCategories.map((c) => ({ value: c.id, label: c.name })),
    { value: "other", label: "Other enterprise technology" },
  ],
} satisfies Record<string, Option[]>;

export type ContactOptions = typeof contactOptions;

function str(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function pick(v: unknown, options: Option[]) {
  return typeof v === "string" && options.some((o) => o.value === v) ? v : "";
}

/** Normalises raw input into a clean ContactInput (unknown values are dropped). */
export function normaliseContact(raw: unknown): ContactInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    name: str(r.name, 120),
    email: str(r.email, 254),
    company: str(r.company, 160),
    message: typeof r.message === "string" ? r.message.trim().slice(0, MESSAGE_MAX + 1) : "",
    website: str(r.website, 300),
    jobTitle: str(r.jobTitle, 120),
    enquirerType: pick(r.enquirerType, contactOptions.enquirerType),
    presence: pick(r.presence, contactOptions.presence),
    technology: pick(r.technology, contactOptions.technology),
  };
}

export function labelFor(group: keyof typeof contactOptions, value: string) {
  return contactOptions[group].find((o) => o.value === value)?.label ?? value;
}
