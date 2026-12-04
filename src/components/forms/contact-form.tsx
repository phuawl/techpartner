"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertTriangle, ChevronDown, CircleCheck, Info, LoaderCircle } from "lucide-react";
import {
  emptyContact,
  FIELD_MAX,
  MESSAGE_MAX,
  validateContact,
  validateField,
  validatedFields,
  type ContactErrors,
  type ContactField,
  type ContactInput,
  type ContactResponse,
  type DeliveryStatus,
} from "@/lib/contact";
import type { ContactOptions, Option } from "@/lib/contact-options";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { buttonClasses } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; reference: string }
  | { kind: "not_configured"; message: string }
  /** `unconfirmed`: the server's answer never arrived, so delivery is unknown. */
  | { kind: "error"; message: string; unconfirmed?: boolean };

/** Identifies one submission, so that retrying it cannot send it twice. */
type Attempt = { submissionId?: string; submittedAt: number; content: string };

const NO_ANSWER =
  "Check your connection and try again. Your details are still in the form, and retrying will not send them twice.";

const fieldLabels: Record<ContactField, string> = {
  name: "Full name",
  email: "Work email",
  company: "Company",
  message: "How can we help?",
  website: "Company website",
  jobTitle: "Job title",
  enquirerType: "I am a",
  presence: "Current presence in Asia-Pacific",
  technology: "Technology category",
};

const inputBase =
  "block w-full rounded-md border bg-white px-3.5 py-2.5 text-[0.9375rem] text-ink placeholder:text-ink-muted/70 transition-colors focus:border-teal-ink focus:outline-2 focus:outline-offset-0 focus:outline-teal-ink";

/**
 * Primary enquiry form. Four required fields; optional context is collapsed.
 * Success is shown only when the server confirms the message was accepted.
 */
export function ContactForm({
  options,
  deliveryStatus,
  contactEmail,
  responseTime,
}: {
  options: ContactOptions;
  deliveryStatus: DeliveryStatus;
  contactEmail: string | null;
  responseTime: string;
}) {
  const formId = useId();
  const [values, setValues] = useState<ContactInput>(emptyContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const startedAt = useRef<number | null>(null);
  const sending = useRef(false);
  const attempt = useRef<Attempt | null>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // Move focus after React has committed the summary or status message.
  const [focusRequest, setFocusRequest] = useState<{ target: "summary" | "status"; n: number } | null>(null);
  useEffect(() => {
    if (!focusRequest) return;
    (focusRequest.target === "summary" ? summaryRef : statusRef).current?.focus();
  }, [focusRequest]);
  const requestFocus = (target: "summary" | "status") => setFocusRequest((prev) => ({ target, n: (prev?.n ?? 0) + 1 }));

  const id = (field: string) => `${formId}-${field}`;

  function update(field: ContactField, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field] && validatedFields.includes(field)) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, next) }));
    }
  }

  function blur(field: ContactField) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (validatedFields.includes(field)) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, values) }));
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;

    const trimmed = Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v]),
    ) as ContactInput;
    const found = validateContact(trimmed);
    setSubmitAttempted(true);
    setErrors(found);
    setTouched(Object.fromEntries(validatedFields.map((f) => [f, true])));
    if (Object.keys(found).length > 0) {
      setStatus({ kind: "idle" });
      requestFocus("summary");
      return;
    }

    const content = JSON.stringify(trimmed);
    if (attempt.current?.content !== content) {
      // randomUUID needs a secure context; the server copes without it.
      attempt.current = { submissionId: crypto.randomUUID?.(), submittedAt: Date.now(), content };
    }
    const { submissionId, submittedAt } = attempt.current;

    sending.current = true;
    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...trimmed,
          submissionId,
          submittedAt,
          fax: honeypot,
          elapsedMs: startedAt.current ? Date.now() - startedAt.current : 0,
        }),
      });
      const body = (await res.json().catch(() => null)) as ContactResponse | null;

      if (res.ok && body?.ok && body.delivered) {
        attempt.current = null;
        setStatus({ kind: "success", reference: body.reference });
        setValues(emptyContact);
        setTouched({});
        setSubmitAttempted(false);
        trackEvent("contact_submitted", { type: trimmed.enquirerType || "unspecified" });
      } else if (body && !body.ok && body.code === "validation" && body.errors) {
        setErrors(body.errors);
        setStatus({ kind: "idle" });
        requestFocus("summary");
        return;
      } else if (body && !body.ok && body.code === "not_configured") {
        setStatus({ kind: "not_configured", message: body.message });
      } else if (body && !body.ok) {
        setStatus({ kind: "error", message: body.message });
      } else {
        setStatus({ kind: "error", unconfirmed: true, message: NO_ANSWER });
      }
    } catch {
      setStatus({ kind: "error", unconfirmed: true, message: NO_ANSWER });
    } finally {
      sending.current = false;
    }
    requestFocus("status");
  }

  const errorList = validatedFields.filter((f) => errors[f]);
  const showSummary = submitAttempted && errorList.length > 0;
  const emailFallback = contactEmail ? (
    <>
      {" "}
      You can also email{" "}
      <a href={`mailto:${contactEmail}`} className="font-semibold underline">
        {contactEmail}
      </a>
      .
    </>
  ) : null;

  if (status.kind === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-lg border border-teal-ink/30 bg-teal-50 p-8 outline-none">
        <CircleCheck aria-hidden="true" className="size-8 text-teal-ink" />
        <h3 className="mt-4 text-xl font-bold text-midnight">Thank you — your message has been sent.</h3>
        <p className="mt-3 leading-relaxed text-ink">
          {siteConfig.name} will reply by email {responseTime} to arrange a time that suits your time zone.
        </p>
        <p className="mt-3 text-sm text-ink-muted">
          Your reference: <span className="font-mono font-medium text-midnight">{status.reference}</span>
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-6 text-sm font-semibold text-teal-ink underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={id("privacy")} className="space-y-6">
      {deliveryStatus !== "ready" && (
        <div className="flex gap-3 rounded-md border border-warning/30 bg-warning-50 p-4 text-sm leading-relaxed text-ink">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-warning" />
          {deliveryStatus === "development" ? (
            <p>
              <strong className="font-semibold">Development mode.</strong> Form delivery has not been configured on
              this development server, so messages are validated but not sent.{emailFallback}
            </p>
          ) : (
            <p>
              <strong className="font-semibold">Online enquiries are temporarily unavailable.</strong> Messages sent
              through this form cannot be delivered at the moment. Please try again later.{emailFallback}
            </p>
          )}
        </div>
      )}

      {showSummary && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby={id("summary-title")}
          className="rounded-md border border-danger/40 bg-danger-50 p-5 outline-none"
        >
          <h3 id={id("summary-title")} className="flex items-center gap-2 font-semibold text-danger">
            <AlertTriangle aria-hidden="true" className="size-5" />
            Please correct {errorList.length === 1 ? "1 field" : `${errorList.length} fields`}
          </h3>
          <ul className="mt-3 space-y-1.5 pl-7 text-sm">
            {errorList.map((f) => (
              <li key={f}>
                <a href={`#${id(f)}`} className="text-danger underline underline-offset-2">
                  {fieldLabels[f]}: {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id={id("name")}
          maxLength={FIELD_MAX.name}
          label={fieldLabels.name}
          required
          autoComplete="name"
          value={values.name}
          error={errors.name}
          onChange={(v) => update("name", v)}
          onBlur={() => blur("name")}
        />
        <TextField
          id={id("email")}
          maxLength={FIELD_MAX.email}
          label={fieldLabels.email}
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@company.com"
          value={values.email}
          error={errors.email}
          onChange={(v) => update("email", v)}
          onBlur={() => blur("email")}
        />
      </div>
      <TextField
        id={id("company")}
        maxLength={FIELD_MAX.company}
        label={fieldLabels.company}
        required
        autoComplete="organization"
        value={values.company}
        error={errors.company}
        onChange={(v) => update("company", v)}
        onBlur={() => blur("company")}
      />
      <div>
        <Label htmlFor={id("message")} required>
          {fieldLabels.message}
        </Label>
        <textarea
          id={id("message")}
          name="message"
          rows={5}
          required
          aria-required="true"
          maxLength={MESSAGE_MAX}
          placeholder="Your product, current traction and what you would like to achieve in Asia-Pacific."
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? id("message-error") : undefined}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          onBlur={() => blur("message")}
          className={cn(inputBase, "mt-2 resize-y", errors.message ? "border-danger" : "border-line-strong")}
        />
        <FieldError id={id("message-error")} message={errors.message} />
      </div>

      <details className="group rounded-md border border-line" open={Boolean(errors.website)}>
        <summary className="flex items-center justify-between gap-4 px-4 py-3.5 text-[0.9375rem] font-semibold text-midnight">
          <span>
            Add context <span className="font-normal text-ink-muted">(optional)</span>
          </span>
          <ChevronDown aria-hidden="true" className="size-4 text-ink-muted transition-transform group-open:rotate-180" />
        </summary>
        <div className="grid gap-5 border-t border-line p-4 sm:grid-cols-2">
          <TextField
            id={id("website")}
            maxLength={FIELD_MAX.website}
            label={fieldLabels.website}
            autoComplete="url"
            inputMode="url"
            placeholder="company.com"
            value={values.website}
            error={errors.website}
            onChange={(v) => update("website", v)}
            onBlur={() => blur("website")}
          />
          <TextField
            id={id("jobTitle")}
            maxLength={FIELD_MAX.jobTitle}
            label={fieldLabels.jobTitle}
            autoComplete="organization-title"
            value={values.jobTitle}
            onChange={(v) => update("jobTitle", v)}
            onBlur={() => blur("jobTitle")}
          />
          <SelectField
            id={id("enquirerType")}
            label={fieldLabels.enquirerType}
            options={options.enquirerType}
            value={values.enquirerType}
            onChange={(v) => update("enquirerType", v)}
          />
          <SelectField
            id={id("technology")}
            label={fieldLabels.technology}
            options={options.technology}
            value={values.technology}
            onChange={(v) => update("technology", v)}
          />
          <div className="sm:col-span-2">
            <SelectField
              id={id("presence")}
              label={fieldLabels.presence}
              options={options.presence}
              value={values.presence}
              onChange={(v) => update("presence", v)}
            />
          </div>
        </div>
      </details>

      {/* Honeypot — hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("fax")}>Leave this field empty</label>
        <input
          id={id("fax")}
          name="fax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status.kind === "not_configured" && (
          <div role="alert" className="flex gap-3 rounded-md border border-warning/40 bg-warning-50 p-4 text-sm leading-relaxed">
            <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-warning" />
            <p>
              <strong className="font-semibold">Your message was not sent.</strong> {status.message}
              {emailFallback}
            </p>
          </div>
        )}
        {status.kind === "error" && (
          <div role="alert" className="flex gap-3 rounded-md border border-danger/40 bg-danger-50 p-4 text-sm leading-relaxed">
            <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-danger" />
            <p>
              <strong className="font-semibold text-danger">
                {status.unconfirmed ? "We could not confirm that your message was sent." : "Your message was not sent."}
              </strong>{" "}
              {status.message}
              {emailFallback}
            </p>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={status.kind === "submitting"}
        aria-disabled={status.kind === "submitting"}
        className={buttonClasses("dark", "w-full py-3.5")}
      >
        {status.kind === "submitting" ? (
          <>
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          "Request an introductory call"
        )}
      </button>

      <p id={id("privacy")} className="text-sm leading-relaxed text-ink-muted">
        All fields marked <span className="text-danger">*</span> are required. We use your details only to respond and
        to discuss a potential engagement, and never add you to mailing lists without consent. See our{" "}
        <Link href="/privacy" className="font-semibold text-teal-ink underline underline-offset-2">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}

/* ── Field components ───────────────────────────────────────── */

function Label({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block text-[0.9375rem] font-semibold text-midnight">
      {children}
      {required && (
        <span className="ml-1 text-danger" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-sm text-danger">
      <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {message}
    </p>
  );
}

function TextField({
  id,
  label,
  value,
  error,
  required,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
  maxLength,
  onChange,
  onBlur,
}: {
  id: string;
  maxLength?: number;
  label: string;
  value: string;
  error?: string;
  required?: boolean;
  type?: "text" | "email";
  autoComplete?: string;
  inputMode?: "email" | "url" | "text";
  placeholder?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
}) {
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <input
        id={id}
        type={type}
        value={value}
        maxLength={maxLength}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        spellCheck={type === "email" ? false : undefined}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={cn(inputBase, "mt-2", error ? "border-danger" : "border-line-strong")}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function SelectField({
  id,
  label,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(inputBase, "mt-2 border-line-strong pr-8")}
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
