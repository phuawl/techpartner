import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { MIN_FILL_MS, validateContact, type ContactInput, type ContactResponse } from "@/lib/contact";
import { normaliseContact } from "@/lib/contact-options";
import { deliverEnquiry, deliveryStatus } from "@/lib/contact-delivery";

/**
 * Best-effort, per-instance rate limit (5 submissions per 10 minutes per IP).
 * For multi-instance or serverless deployments, put a shared limiter (for
 * example at the CDN or with a KV store) in front of this route.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  const limited = recent.length >= MAX_PER_WINDOW;
  if (!limited) recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return limited;
}

/**
 * Duplicate protection. The browser sends an id and time that stay the same
 * while it retries one submission, so the same enquiry always produces the same
 * key: this instance answers repeats from memory, and the email provider uses
 * the key to avoid sending twice across instances.
 */
const recentDeliveries = new Map<string, { at: number; delivered: Promise<boolean> }>();
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function identify(raw: unknown, data: ContactInput) {
  const r = (raw ?? {}) as { submissionId?: unknown; submittedAt?: unknown };
  const now = Date.now();
  const id = typeof r.submissionId === "string" && UUID_RE.test(r.submissionId) ? r.submissionId : randomUUID();
  // The visitor's clock is only trusted if it is close to the server's.
  const claimed = typeof r.submittedAt === "number" ? r.submittedAt : NaN;
  const submittedAt = claimed > now - 60 * 60 * 1000 && claimed < now + 5 * 60 * 1000 ? claimed : now;
  const hash = createHash("sha256").update(JSON.stringify([id, submittedAt, data])).digest("hex");
  return {
    idempotencyKey: `contact-${hash}`,
    reference: `CR-${hash.slice(0, 8).toUpperCase()}`,
    submittedAt: new Date(submittedAt),
  };
}

function deliverOnce(key: string, send: () => Promise<boolean>) {
  const now = Date.now();
  for (const [k, entry] of recentDeliveries) if (now - entry.at >= WINDOW_MS) recentDeliveries.delete(k);
  const existing = recentDeliveries.get(key);
  if (existing) return existing.delivered;
  const delivered = send().then(
    (ok) => {
      if (!ok) recentDeliveries.delete(key); // a failed attempt may be retried
      return ok;
    },
    (error) => {
      recentDeliveries.delete(key);
      throw error;
    },
  );
  recentDeliveries.set(key, { at: now, delivered });
  return delivered;
}

function json(body: ContactResponse, status: number, headers: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

const MAX_BODY_CHARS = 20_000;
const SEND_FAILED = "We could not send your enquiry just now. Please try again shortly.";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, code: "bad_request", message: "Unsupported request format." }, 415);
  }

  // Reject cross-site form posts: the form is only ever submitted from this origin.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  let originHost: string | null = null;
  try {
    originHost = origin ? new URL(origin).host : null;
  } catch {
    originHost = "invalid";
  }
  if (originHost && host && originHost !== host) {
    return json({ ok: false, code: "bad_request", message: "Cross-origin submissions are not accepted." }, 403);
  }

  // Refuse obviously oversized requests before reading them.
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_CHARS * 4) {
    return json({ ok: false, code: "bad_request", message: "The submission is too large." }, 413);
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_CHARS) {
      return json({ ok: false, code: "bad_request", message: "The submission is too large." }, 413);
    }
    raw = JSON.parse(text);
  } catch {
    return json({ ok: false, code: "bad_request", message: "The submission could not be read." }, 400);
  }

  // Honeypot: a hidden field real visitors never see or fill in.
  if (raw && typeof raw === "object" && "fax" in raw && String((raw as { fax: unknown }).fax ?? "").trim() !== "") {
    return json({ ok: false, code: "bad_request", message: "The submission was rejected." }, 400);
  }

  // Time-to-fill check: the form reports how long it was open before submission.
  const elapsed = Number((raw as { elapsedMs?: unknown } | null)?.elapsedMs);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return json(
      { ok: false, code: "bad_request", message: "That was very quick — please wait a moment and submit again." },
      400,
    );
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return json(
      { ok: false, code: "rate_limited", message: "Too many submissions. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(WINDOW_MS / 1000) },
    );
  }

  const data = normaliseContact(raw);
  const errors = validateContact(data);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, code: "validation", message: "Please correct the highlighted fields.", errors }, 422);
  }

  const status = deliveryStatus();
  if (status !== "ready") {
    if (status === "unavailable") console.error("[contact] enquiry not sent: no delivery channel is configured");
    return json(
      {
        ok: false,
        code: "not_configured",
        message:
          status === "development"
            ? "Development mode: no delivery method is configured, so your enquiry was validated but has not been sent."
            : "Online enquiries are temporarily unavailable. Please try again later.",
      },
      503,
    );
  }

  try {
    const { idempotencyKey, reference, submittedAt } = identify(raw, data);
    const delivered = await deliverOnce(idempotencyKey, () =>
      deliverEnquiry({ data, reference, submittedAt }, idempotencyKey),
    );
    if (delivered) return json({ ok: true, delivered: true, reference }, 200);
  } catch (error) {
    console.error("[contact] unexpected delivery error:", error instanceof Error ? error.name : "unknown");
  }
  return json({ ok: false, code: "delivery_failed", message: SEND_FAILED }, 502);
}
