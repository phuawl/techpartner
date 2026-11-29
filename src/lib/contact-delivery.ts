/**
 * Server-only delivery of contact enquiries.
 *
 * Two channels are supported out of the box, with no SDK dependencies:
 *   • Email via the Resend HTTP API        (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL)
 *   • A JSON webhook for CRMs / automation  (CONTACT_WEBHOOK_URL, optional CONTACT_WEBHOOK_SECRET)
 *
 * If neither is configured, the API reports `not_configured` and the form
 * clearly tells the visitor their message was NOT sent.
 */
import type { ContactInput } from "./contact";
import { labelFor } from "./contact-options";

type Channel = "email" | "webhook";

function env(name: string) {
  const v = process.env[name];
  return v && v.trim() ? v.trim() : null;
}

export function configuredChannels(): Channel[] {
  const channels: Channel[] = [];
  if (env("RESEND_API_KEY") && env("CONTACT_TO_EMAIL") && env("CONTACT_FROM_EMAIL")) channels.push("email");
  if (env("CONTACT_WEBHOOK_URL")) channels.push("webhook");
  return channels;
}

export function isDeliveryConfigured() {
  return configuredChannels().length > 0;
}

function summarise(data: ContactInput) {
  const list = (group: "services" | "markets", values: string[]) =>
    values.length ? values.map((v) => labelFor(group, v)).join(", ") : "—";
  return {
    enquirerType: labelFor("enquirerType", data.enquirerType),
    intent: labelFor("intent", data.intent),
    name: data.name,
    email: data.email,
    company: data.company,
    website: data.website || "—",
    jobTitle: data.jobTitle || "—",
    presence: data.presence ? labelFor("presence", data.presence) : "—",
    technology: data.technology ? labelFor("technology", data.technology) : "—",
    services: list("services", data.services),
    markets: list("markets", data.markets),
    message: data.message,
  };
}

function plainTextEmail(data: ContactInput, submittedAt: string) {
  const s = summarise(data);
  return [
    `New enquiry from ${s.name} (${s.company})`,
    "",
    `Requested:          ${s.intent}`,
    `Enquirer type:      ${s.enquirerType}`,
    `Name:               ${s.name}`,
    `Work email:         ${s.email}`,
    `Company:            ${s.company}`,
    `Website:            ${s.website}`,
    `Job title:          ${s.jobTitle}`,
    `ASEAN presence:     ${s.presence}`,
    `Technology:         ${s.technology}`,
    `Services:           ${s.services}`,
    `Target markets:     ${s.markets}`,
    "",
    "Message:",
    s.message,
    "",
    `Submitted: ${submittedAt}`,
  ].join("\n");
}

async function sendEmail(data: ContactInput, submittedAt: string) {
  const subjectName = data.company.replace(/[\r\n]+/g, " ").slice(0, 80);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env("CONTACT_FROM_EMAIL"),
      to: env("CONTACT_TO_EMAIL")!.split(",").map((e) => e.trim()),
      reply_to: data.email,
      subject: `Website enquiry: ${subjectName}`,
      text: plainTextEmail(data, submittedAt),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Email provider responded ${res.status}`);
}

async function sendWebhook(data: ContactInput, submittedAt: string) {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const secret = env("CONTACT_WEBHOOK_SECRET");
  if (secret) headers["X-Webhook-Secret"] = secret;
  const res = await fetch(env("CONTACT_WEBHOOK_URL")!, {
    method: "POST",
    headers,
    body: JSON.stringify({
      type: "contact_enquiry",
      source: "website",
      submittedAt,
      data,
      labels: summarise(data),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

/**
 * Sends the enquiry through every configured channel. Succeeds if at least
 * one channel accepted it; failures are logged server-side without the
 * enquiry contents.
 */
export async function deliverEnquiry(data: ContactInput): Promise<{ delivered: boolean; channels: Channel[] }> {
  const channels = configuredChannels();
  const submittedAt = new Date().toISOString();
  const results = await Promise.allSettled(
    channels.map((c) => (c === "email" ? sendEmail(data, submittedAt) : sendWebhook(data, submittedAt))),
  );
  const delivered: Channel[] = [];
  results.forEach((r, i) => {
    if (r.status === "fulfilled") delivered.push(channels[i]);
    else console.error(`[contact] ${channels[i]} delivery failed:`, r.reason instanceof Error ? r.reason.message : r.reason);
  });
  return { delivered: delivered.length > 0, channels: delivered };
}
