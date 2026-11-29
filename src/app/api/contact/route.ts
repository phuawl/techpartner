import { NextResponse } from "next/server";
import { MIN_FILL_MS, validateContact, type ContactResponse } from "@/lib/contact";
import { normaliseContact } from "@/lib/contact-options";
import { deliverEnquiry, isDeliveryConfigured } from "@/lib/contact-delivery";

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
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return recent.length > MAX_PER_WINDOW;
}

function json(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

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

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > 20_000) {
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
    );
  }

  const data = normaliseContact(raw);
  const errors = validateContact(data);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, code: "validation", message: "Please correct the highlighted fields.", errors }, 422);
  }

  if (!isDeliveryConfigured()) {
    return json(
      {
        ok: false,
        code: "not_configured",
        message:
          "Development mode: no delivery method is configured, so your enquiry was validated but has not been sent.",
      },
      503,
    );
  }

  const result = await deliverEnquiry(data);
  if (!result.delivered) {
    return json(
      {
        ok: false,
        code: "delivery_failed",
        message: "We could not send your enquiry just now. Please try again shortly.",
      },
      502,
    );
  }

  return json({ ok: true, delivered: true }, 200);
}
