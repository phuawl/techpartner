/**
 * The enquiry notification sent to the CrestRelay inbox: subject, HTML and
 * plain-text versions. Every submitted value is untrusted and is escaped before
 * it reaches the HTML.
 */
import { absoluteUrl, siteConfig } from "@/config/site";
import type { ContactInput } from "./contact";
import { labelFor } from "./contact-options";

export type Submission = {
  data: ContactInput;
  /** Short identifier shared by the email, the webhook and the visitor's confirmation. */
  reference: string;
  submittedAt: Date;
};

const NOT_PROVIDED = "Not provided";
const FONT = "Arial, Helvetica, sans-serif";

/** For example "4 December 2026, 18:38 SGT (UTC+8)". */
export function singaporeTime(date: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Singapore",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return `${parts.day} ${parts.month} ${parts.year}, ${parts.hour}:${parts.minute} SGT (UTC+8)`;
}

/** Submitted fields (other than the message) with their display values. */
export function detailRows(data: ContactInput): [label: string, value: string][] {
  const option = (group: "enquirerType" | "presence" | "technology", v: string) => (v ? labelFor(group, v) : "");
  const rows: [string, string][] = [
    ["Full name", data.name],
    ["Work email", data.email],
    ["Company", data.company],
    ["Company website", data.website],
    ["Job title", data.jobTitle],
    ["Enquirer type", option("enquirerType", data.enquirerType)],
    ["Presence in Asia-Pacific", option("presence", data.presence)],
    ["Technology category", option("technology", data.technology)],
  ];
  return rows.map(([label, value]) => [label, value || NOT_PROVIDED]);
}

export function emailSubject(data: ContactInput) {
  return `[${siteConfig.name}] New Website Enquiry — ${data.company.replace(/\s+/g, " ").slice(0, 80)}`;
}

export function emailText({ data, reference, submittedAt }: Submission) {
  return [
    `${siteConfig.name} — New website enquiry`,
    "",
    `Reference: ${reference}`,
    `Submitted: ${singaporeTime(submittedAt)}`,
    "",
    ...detailRows(data).map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    data.message,
    "",
    "--",
    `Reply to this email to answer ${data.name} directly.`,
    `Sent by the enquiry form at ${absoluteUrl("/contact")}`,
  ].join("\n");
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

/** Table layout with inline styles, so it renders consistently in Gmail and Outlook. */
export function emailHtml({ data, reference, submittedAt }: Submission) {
  const text = (size: number, colour: string, extra = "") =>
    `font-family:${FONT}; font-size:${size}px; line-height:1.5; color:${colour};${extra}`;
  const rows = detailRows(data)
    .map(
      // Label above value: long addresses stay readable on narrow screens.
      ([label, value]) => `<tr><td style="padding:9px 0; border-bottom:1px solid #DFE5EB; word-break:break-word;">
<div style="${text(12, "#596B7C")}">${escapeHtml(label)}</div>
<div style="${text(14, value === NOT_PROVIDED ? "#596B7C" : "#142332")}">${escapeHtml(value)}</div>
</td></tr>`,
    )
    .join("\n");
  const message = escapeHtml(data.message).replace(/\n/g, "<br>");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(emailSubject(data))}</title>
</head>
<body style="margin:0; padding:0; background:#F6F8FA;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#F6F8FA">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="max-width:600px; background:#FFFFFF; border:1px solid #DFE5EB; text-align:left;">
<tr><td style="padding:22px 28px 18px; border-bottom:3px solid #0F766E;">
<img src="${escapeHtml(absoluteUrl("/brand/crestrelay-email-logo.png"))}" width="160" height="25" alt="${escapeHtml(siteConfig.name)}" style="display:block; border:0; ${text(18, "#0B192B", " font-weight:bold;")}">
</td></tr>
<tr><td style="padding:24px 28px 0;">
<h1 style="margin:0; ${text(20, "#0B192B")}">New website enquiry</h1>
<p style="margin:4px 0 0; ${text(15, "#142332")}">${escapeHtml(data.name)} · ${escapeHtml(data.company)}</p>
<p style="margin:12px 0 0; ${text(12, "#596B7C")}">Reference <strong style="color:#0B192B;">${escapeHtml(reference)}</strong><br>Submitted ${escapeHtml(singaporeTime(submittedAt))}</p>
</td></tr>
<tr><td style="padding:16px 28px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${rows}
</table>
</td></tr>
<tr><td style="padding:22px 28px 0;">
<p style="margin:0 0 8px; ${text(13, "#0F766E", " font-weight:bold;")}">Message</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr><td bgcolor="#F6F8FA" style="padding:14px 16px; background:#F6F8FA; border-left:3px solid #0F766E; word-break:break-word; ${text(14, "#142332")}">${message}</td></tr>
</table>
</td></tr>
<tr><td style="padding:22px 28px 24px;">
<p style="margin:0; ${text(12, "#596B7C")}">Reply to this email to answer ${escapeHtml(data.name)} directly.<br>Sent by the enquiry form on the ${escapeHtml(siteConfig.name)} website · ${escapeHtml(siteConfig.descriptor)}</p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>
`;
}
