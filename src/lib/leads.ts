import { siteCopy } from "@/content/site";
import type { LeadValues } from "@/lib/validation";

export type LeadPayload = LeadValues & {
  receivedAt: string;
};

type ResendResponse = {
  id?: string;
};

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM = "Outgrow Networks <onboarding@resend.dev>";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildRows(payload: LeadPayload) {
  return siteCopy.pages.contact.fields
    .map((field) => ({
      label: field.label,
      value: payload[field.id]?.trim() ?? "",
    }))
    .filter((row) => row.value.length > 0);
}

export async function sendLead(payload: LeadPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFICATION_EMAIL;

  if (!apiKey || !to) {
    throw new Error(
      "Email delivery is not configured. Set RESEND_API_KEY and NOTIFICATION_EMAIL.",
    );
  }

  const rows = buildRows(payload);
  const from = process.env.EMAIL_FROM || DEFAULT_FROM;
  const subject = `New strategy call request — ${payload.name?.trim() || "Website lead"}`;

  const text = [
    "New strategy call request",
    "",
    ...rows.map((row) => `${row.label}: ${row.value}`),
    "",
    `Received: ${payload.receivedAt}`,
  ].join("\n");

  const html = [
    '<div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#012815;line-height:1.5">',
    '<h1 style="font-size:20px;margin:0 0 16px">New strategy call request</h1>',
    '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%">',
    rows
      .map(
        (row) =>
          `<tr><td style="padding:8px 12px 8px 0;color:#0B4A31;vertical-align:top"><strong>${escapeHtml(
            row.label,
          )}</strong></td><td style="padding:8px 0;white-space:pre-wrap">${escapeHtml(
            row.value,
          )}</td></tr>`,
      )
      .join(""),
    "</table>",
    `<p style="margin:16px 0 0;color:#0B4A31;font-size:12px">Received ${escapeHtml(
      payload.receivedAt,
    )}</p>`,
    "</div>",
  ].join("");

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.email?.trim() ? [payload.email.trim()] : undefined,
      subject,
      text,
      html,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Resend request failed (${response.status}): ${detail.slice(0, 300)}`);
  }

  const data = (await response.json().catch(() => ({}))) as ResendResponse;
  return { ok: true as const, id: data.id };
}
