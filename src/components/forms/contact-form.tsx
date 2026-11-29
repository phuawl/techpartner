"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertTriangle, CircleCheck, Info, LoaderCircle } from "lucide-react";
import {
  emptyContact,
  MESSAGE_MAX,
  validateContact,
  validateField,
  validatedFields,
  type ContactErrors,
  type ContactField,
  type ContactInput,
  type ContactResponse,
} from "@/lib/contact";
import type { ContactOptions, Option } from "@/lib/contact-options";
import { trackEvent } from "@/lib/analytics";
import { buttonClasses } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "not_configured"; message: string }
  | { kind: "error"; message: string };

const fieldLabels: Record<ContactField, string> = {
  enquirerType: "I am a",
  intent: "I would like",
  name: "Name",
  email: "Work email",
  company: "Company name",
  website: "Company website",
  jobTitle: "Job title",
  presence: "Current ASEAN presence",
  technology: "Technology category",
  services: "Services of interest",
  markets: "Target markets",
  message: "Message",
};

const inputBase =
  "block w-full rounded-md border bg-white px-3.5 py-2.5 text-[0.9375rem] text-ink placeholder:text-ink-muted/70 transition-colors focus:border-teal-ink focus:outline-2 focus:outline-offset-0 focus:outline-teal-ink";

export function ContactForm({
  options,
  deliveryConfigured,
  contactEmail,
}: {
  options: ContactOptions;
  deliveryConfigured: boolean;
  contactEmail: string | null;
}) {
  const formId = useId();
  const [values, setValues] = useState<ContactInput>(emptyContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const [submitAttempted, setSubmitAttempted] = useState(false);
  // Move focus after React has committed the summary or status message.
  const [focusRequest, setFocusRequest] = useState<{ target: "summary" | "status"; n: number } | null>(null);
  useEffect(() => {
    if (!focusRequest) return;
    (focusRequest.target === "summary" ? summaryRef : statusRef).current?.focus();
  }, [focusRequest]);
  const requestFocus = (target: "summary" | "status") => setFocusRequest((prev) => ({ target, n: (prev?.n ?? 0) + 1 }));
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const id = (field: string) => `${formId}-${field}`;

  function update<K extends ContactField>(field: K, value: ContactInput[K]) {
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

  function toggle(field: "services" | "markets", value: string, checked: boolean) {
    const current = values[field];
    update(field, checked ? [...current, value] : current.filter((v) => v !== value));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "submitting") return;

    const trimmed: ContactInput = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      website: values.website.trim(),
      jobTitle: values.jobTitle.trim(),
      message: values.message.trim(),
    };
    const found = validateContact(trimmed);
    setSubmitAttempted(true);
    setErrors(found);
    setTouched(Object.fromEntries(validatedFields.map((f) => [f, true])));
    if (Object.keys(found).length > 0) {
      setStatus({ kind: "idle" });
      requestFocus("summary");
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...trimmed, fax: honeypot }),
      });
      const body = (await res.json().catch(() => null)) as ContactResponse | null;

      if (res.ok && body?.ok && body.delivered) {
        setStatus({ kind: "success" });
        setValues(emptyContact);
        setTouched({});
        setSubmitAttempted(false);
        trackEvent("contact_submitted", { intent: trimmed.intent, type: trimmed.enquirerType });
      } else if (body && !body.ok && body.code === "validation" && body.errors) {
        setErrors(body.errors);
        setStatus({ kind: "idle" });
        requestFocus("summary");
        return;
      } else if (body && !body.ok && body.code === "not_configured") {
        setStatus({ kind: "not_configured", message: body.message });
      } else {
        setStatus({
          kind: "error",
          message: body && !body.ok ? body.message : "Something went wrong and your enquiry was not sent.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "We could not reach the server, so your enquiry was not sent. Check your connection and try again.",
      });
    }
    requestFocus("status");
  }

  const errorList = validatedFields.filter((f) => errors[f]);
  const showSummary = submitAttempted && errorList.length > 0;

  if (status.kind === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-lg border border-teal-ink/30 bg-teal-50 p-8 outline-none"
      >
        <CircleCheck aria-hidden="true" className="size-8 text-teal-ink" />
        <h3 className="mt-4 text-xl font-bold text-midnight">Thank you — your enquiry has been sent.</h3>
        <p className="mt-3 leading-relaxed text-ink">
          We will review it and reply by email to arrange next steps. If you asked for a discussion, we will propose
          some times that suit your time zone.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-6 text-sm font-semibold text-teal-ink underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={`${id("required")} ${id("privacy")}`} className="space-y-10">
      {!deliveryConfigured && (
        <div className="flex gap-3 rounded-md border border-warning/30 bg-warning-50 p-4 text-sm leading-relaxed text-ink">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-warning" />
          <p>
            <strong className="font-semibold">Development mode.</strong> Form delivery has not been configured on this
            deployment, so submissions are validated but not sent.
            {contactEmail && (
              <>
                {" "}
                Please email{" "}
                <a href={`mailto:${contactEmail}`} className="font-semibold underline">
                  {contactEmail}
                </a>{" "}
                instead.
              </>
            )}
          </p>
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

      <p id={id("required")} className="text-sm text-ink-muted">
        Fields marked <span className="font-semibold text-danger">*</span> are required. Everything else is optional.
      </p>

      <Fieldset legend="About your enquiry">
        <RadioGroup
          name="enquirerType"
          legend={fieldLabels.enquirerType}
          options={options.enquirerType}
          value={values.enquirerType}
          onChange={(v) => update("enquirerType", v)}
          idPrefix={id("enquirerType")}
        />
        <RadioGroup
          name="intent"
          legend={fieldLabels.intent}
          options={options.intent}
          value={values.intent}
          onChange={(v) => update("intent", v)}
          idPrefix={id("intent")}
        />
      </Fieldset>

      <Fieldset legend="About you">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            id={id("name")}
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
            label={fieldLabels.email}
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            value={values.email}
            error={errors.email}
            onChange={(v) => update("email", v)}
            onBlur={() => blur("email")}
          />
          <TextField
            id={id("company")}
            label={fieldLabels.company}
            required
            autoComplete="organization"
            value={values.company}
            error={errors.company}
            onChange={(v) => update("company", v)}
            onBlur={() => blur("company")}
          />
          <TextField
            id={id("website")}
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
            label={fieldLabels.jobTitle}
            autoComplete="organization-title"
            value={values.jobTitle}
            onChange={(v) => update("jobTitle", v)}
            onBlur={() => blur("jobTitle")}
          />
        </div>
      </Fieldset>

      <Fieldset legend="Your ASEAN plans">
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            id={id("presence")}
            label={fieldLabels.presence}
            options={options.presence}
            value={values.presence}
            onChange={(v) => update("presence", v)}
          />
          <SelectField
            id={id("technology")}
            label={fieldLabels.technology}
            options={options.technology}
            value={values.technology}
            onChange={(v) => update("technology", v)}
          />
        </div>
        <CheckboxGroup
          legend={fieldLabels.services}
          options={options.services}
          values={values.services}
          onToggle={(v, c) => toggle("services", v, c)}
          idPrefix={id("services")}
        />
        <CheckboxGroup
          legend={fieldLabels.markets}
          options={options.markets}
          values={values.markets}
          onToggle={(v, c) => toggle("markets", v, c)}
          idPrefix={id("markets")}
          columns={3}
        />
      </Fieldset>

      <Fieldset legend="Your message">
        <div>
          <Label htmlFor={id("message")} required>
            {fieldLabels.message}
          </Label>
          <p id={id("message-hint")} className="mt-1 text-sm text-ink-muted">
            Your product, current traction and what you would like to achieve in Southeast Asia.
          </p>
          <textarea
            id={id("message")}
            name="message"
            rows={6}
            required
            aria-required="true"
            maxLength={MESSAGE_MAX}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={cn(id("message-hint"), errors.message && id("message-error"))}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            onBlur={() => blur("message")}
            className={cn(inputBase, "mt-2.5 resize-y", errors.message ? "border-danger" : "border-line-strong")}
          />
          <FieldError id={id("message-error")} message={errors.message} />
        </div>
      </Fieldset>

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

      <div className="space-y-5 border-t border-line pt-8">
        <p id={id("privacy")} className="text-sm leading-relaxed text-ink-muted">
          We use the details you provide only to respond to your enquiry and to discuss a potential engagement. We do not
          sell your information or add you to marketing lists without your consent. See our{" "}
          <Link href="/privacy" className="font-semibold text-teal-ink underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>

        <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
          {status.kind === "not_configured" && (
            <div role="alert" className="flex gap-3 rounded-md border border-warning/40 bg-warning-50 p-4 text-sm leading-relaxed">
              <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-warning" />
              <p>
                <strong className="font-semibold">Your enquiry was not sent.</strong> {status.message}
                {contactEmail && (
                  <>
                    {" "}
                    Please email{" "}
                    <a href={`mailto:${contactEmail}`} className="font-semibold underline">
                      {contactEmail}
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
          )}
          {status.kind === "error" && (
            <div role="alert" className="flex gap-3 rounded-md border border-danger/40 bg-danger-50 p-4 text-sm leading-relaxed">
              <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-danger" />
              <p>
                <strong className="font-semibold text-danger">Your enquiry was not sent.</strong> {status.message}
              </p>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={status.kind === "submitting"}
          aria-disabled={status.kind === "submitting"}
          className={buttonClasses("dark", "w-full sm:w-auto")}
        >
          {status.kind === "submitting" ? (
            <>
              <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
              Sending…
            </>
          ) : values.intent === "discussion" ? (
            "Request a discussion"
          ) : (
            "Send enquiry"
          )}
        </button>
      </div>
    </form>
  );
}

/* ── Field components ───────────────────────────────────────── */

function Fieldset({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="space-y-6">
      <legend className="label-mono mb-6 w-full border-b border-line pb-3 text-teal-ink">{legend}</legend>
      {children}
    </fieldset>
  );
}

function Label({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block text-[0.9375rem] font-semibold text-midnight">
      {children}
      {required ? (
        <span className="ml-1 text-danger" aria-hidden="true">
          *
        </span>
      ) : (
        <span className="ml-1.5 text-sm font-normal text-ink-muted">(optional)</span>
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
  onChange,
  onBlur,
}: {
  id: string;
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

function RadioGroup({
  name,
  legend,
  options,
  value,
  onChange,
  idPrefix,
}: {
  name: string;
  legend: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  idPrefix: string;
}) {
  return (
    <fieldset>
      <legend className="text-[0.9375rem] font-semibold text-midnight">{legend}</legend>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {options.map((o) => (
          <label
            key={o.value}
            htmlFor={`${idPrefix}-${o.value}`}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-md border p-3.5 text-[0.9375rem] leading-snug transition-colors",
              value === o.value ? "border-teal-ink bg-teal-50" : "border-line-strong bg-white hover:border-ink-muted",
            )}
          >
            <input
              id={`${idPrefix}-${o.value}`}
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="mt-0.5 size-4 shrink-0 accent-teal-ink"
            />
            <span className="text-ink">{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function CheckboxGroup({
  legend,
  options,
  values,
  onToggle,
  idPrefix,
  columns = 2,
}: {
  legend: string;
  options: Option[];
  values: string[];
  onToggle: (value: string, checked: boolean) => void;
  idPrefix: string;
  columns?: 2 | 3;
}) {
  return (
    <fieldset>
      <legend className="text-[0.9375rem] font-semibold text-midnight">
        {legend}
        <span className="ml-1.5 text-sm font-normal text-ink-muted">(optional — select any)</span>
      </legend>
      <div className={cn("mt-3 grid gap-x-6 gap-y-2.5", columns === 3 ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-2")}>
        {options.map((o) => (
          <label key={o.value} htmlFor={`${idPrefix}-${o.value}`} className="flex cursor-pointer items-start gap-3 text-[0.9375rem] text-ink">
            <input
              id={`${idPrefix}-${o.value}`}
              type="checkbox"
              value={o.value}
              checked={values.includes(o.value)}
              onChange={(e) => onToggle(o.value, e.target.checked)}
              className="mt-0.5 size-4 shrink-0 rounded-sm accent-teal-ink"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
