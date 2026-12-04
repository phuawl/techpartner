/**
 * Server-only delivery of contact enquiries.
 *
 * Two channels are supported out of the box, with no SDK dependencies:
 *   • Email via the Resend HTTP API        (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL)
 *   • A JSON webhook for CRMs / automation  (CONTACT_WEBHOOK_URL, optional CONTACT_WEBHOOK_SECRET)
 *
 * If neither is configured, the API reports `not_configured` and the form
 * tells the visitor their message was NOT sent.
 */
import type { DeliveryStatus } from "./contact";
import { detailRows, emailHtml, emailSubject, emailText, type Submission } from "./contact-email";

type Channel = "email" | "webhook";

function env(name: string) {
  const v = process.env[name];
  return v && v.trim() ? v.trim() : null;
}

function recipients() {
  return (env("CONTACT_TO_EMAIL") ?? "")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
}

export function configuredChannels(): Channel[] {
  const channels: Channel[] = [];
  if (env("RESEND_API_KEY") && recipients().length > 0 && env("CONTACT_FROM_EMAIL")) channels.push("email");
  if (env("CONTACT_WEBHOOK_URL")) channels.push("webhook");
  return channels;
}

export function isDeliveryConfigured() {
  return configuredChannels().length > 0;
}

export function deliveryStatus(): DeliveryStatus {
  if (isDeliveryConfigured()) return "ready";
  return process.env.NODE_ENV === "production" ? "unavailable" : "development";
}

/** Resolves only when Resend has accepted the message and returned its id. */
async function sendEmail(submission: Submission, idempotencyKey: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
      // A retry of the same submission within 24 hours is not sent twice.
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify({
      from: env("CONTACT_FROM_EMAIL"),
      to: recipients(),
      reply_to: submission.data.email,
      subject: emailSubject(submission.data),
      html: emailHtml(submission),
      text: emailText(submission),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  const body = (await res.json().catch(() => null)) as { id?: unknown; name?: unknown } | null;
  if (!res.ok || typeof body?.id !== "string") {
    // Log the provider's error code only: its messages can quote addresses.
    const code = typeof body?.name === "string" ? ` (${body.name})` : "";
    throw new Error(`Email provider responded ${res.status}${code}`);
  }
}

async function sendWebhook({ data, reference, submittedAt }: Submission, idempotencyKey: string) {
  const headers: Record<string, string> = { "Content-Type": "application/json", "Idempotency-Key": idempotencyKey };
  const secret = env("CONTACT_WEBHOOK_SECRET");
  if (secret) headers["X-Webhook-Secret"] = secret;
  const res = await fetch(env("CONTACT_WEBHOOK_URL")!, {
    method: "POST",
    headers,
    body: JSON.stringify({
      type: "contact_enquiry",
      source: "website",
      reference,
      submittedAt: submittedAt.toISOString(),
      data,
      labels: Object.fromEntries(detailRows(data)),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

/**
 * Sends the enquiry through every configured channel. When email is configured,
 * the enquiry counts as delivered only if the email provider accepted it;
 * otherwise the webhook decides. Failures are logged without enquiry contents.
 */
export async function deliverEnquiry(submission: Submission, idempotencyKey: string): Promise<boolean> {
  const channels = configuredChannels();
  const results = await Promise.allSettled(
    channels.map((c) =>
      c === "email" ? sendEmail(submission, idempotencyKey) : sendWebhook(submission, idempotencyKey),
    ),
  );
  results.forEach((r, i) => {
    if (r.status === "rejected") {
      const reason = r.reason instanceof Error ? r.reason.message : "unknown error";
      console.error(`[contact] ${submission.reference}: ${channels[i]} delivery failed: ${reason}`);
    }
  });
  // "email" is listed first, so the first result is the deciding channel.
  return results[0]?.status === "fulfilled";
}
