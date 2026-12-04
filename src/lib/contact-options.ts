/**
 * Contact form options derived from site content, plus server-side input
 * normalisation. Options are passed to the client form as props.
 */
import { technologyPillars } from "@/content/technology";
import { FIELD_MAX, MESSAGE_MAX, type ContactInput } from "./contact";

export type Option = { value: string; label: string };

export const contactOptions = {
  enquirerType: [
    { value: "vendor", label: "Technology vendor" },
    { value: "partner", label: "Regional partner (reseller, distributor, SI or MSP)" },
    { value: "other", label: "Other" },
  ],
  presence: [
    { value: "none", label: "No presence in Asia-Pacific yet" },
    { value: "inbound", label: "Inbound interest, but no dedicated coverage" },
    { value: "customers", label: "Some regional customers, limited sales coverage" },
    { value: "partners", label: "Distributor or partners in place, results below expectations" },
    { value: "team", label: "Established regional team, seeking additional capacity" },
  ],
  technology: [
    ...technologyPillars.map((c) => ({ value: c.id, label: c.name })),
    { value: "other", label: "Other enterprise technology" },
  ],
} satisfies Record<string, Option[]>;

export type ContactOptions = typeof contactOptions;

/** Control, zero-width and text-direction characters that have no place in a form field. */
const HIDDEN_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B\u200E\u200F\u2028-\u202E\u2066-\u2069\uFEFF]/g;

/** A single-line value: line breaks and tabs collapse to spaces. */
function str(v: unknown, max: number) {
  return typeof v === "string" ? v.replace(HIDDEN_CHARS, "").replace(/\s+/g, " ").trim().slice(0, max) : "";
}

/** Multi-line text keeps its line breaks. */
function multiline(v: unknown, max: number) {
  return typeof v === "string" ? v.replace(/\r\n?/g, "\n").replace(HIDDEN_CHARS, "").trim().slice(0, max) : "";
}

function pick(v: unknown, options: Option[]) {
  return typeof v === "string" && options.some((o) => o.value === v) ? v : "";
}

/** Normalises raw input into a clean ContactInput (unknown values are dropped). */
export function normaliseContact(raw: unknown): ContactInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    name: str(r.name, FIELD_MAX.name),
    // One character over the limit is kept so that validation rejects it rather than silently shortening it.
    email: str(r.email, FIELD_MAX.email + 1),
    company: str(r.company, FIELD_MAX.company),
    message: multiline(r.message, MESSAGE_MAX + 1),
    website: str(r.website, FIELD_MAX.website),
    jobTitle: str(r.jobTitle, FIELD_MAX.jobTitle),
    enquirerType: pick(r.enquirerType, contactOptions.enquirerType),
    presence: pick(r.presence, contactOptions.presence),
    technology: pick(r.technology, contactOptions.technology),
  };
}

export function labelFor(group: keyof typeof contactOptions, value: string) {
  return contactOptions[group].find((o) => o.value === value)?.label ?? value;
}
