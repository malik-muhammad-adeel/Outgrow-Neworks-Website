import { NextResponse, type NextRequest } from "next/server";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function keyFor(request: NextRequest) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}
function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) { hits.set(key, recent); return true; }
  recent.push(now); hits.set(key, recent); return false;
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  const email = typeof (body as Record<string, unknown>).email === "string" ? ((body as Record<string, unknown>).email as string).trim() : "";
  const company = typeof (body as Record<string, unknown>).company === "string" ? ((body as Record<string, unknown>).company as string).trim() : "";
  if (company) return NextResponse.json({ ok: true });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, message: "Please enter a valid email address." }, { status: 400 });
  }
  if (limited(keyFor(request))) return NextResponse.json({ ok: false, message: "Too many requests. Please try again shortly." }, { status: 429 });

  const payload = { email, source: "newsletter", receivedAt: new Date().toISOString() };
  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.NEWSLETTER_TO || process.env.NOTIFICATION_EMAIL;

  try {
    if (webhook) {
      const res = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(`Webhook failed: ${res.status}`);
      return NextResponse.json({ ok: true });
    }
    if (resendKey && to) {
      const from = process.env.EMAIL_FROM || "Outgrow Networks <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], subject: "New newsletter signup", text: `New newsletter signup\nEmail: ${email}\nReceived: ${payload.receivedAt}` }),
      });
      if (!res.ok) throw new Error(`Resend failed: ${res.status}`);
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ ok: false, message: "Newsletter delivery is not configured." }, { status: 500 });
  } catch (error) {
    console.error("[newsletter] delivery failed", error);
    return NextResponse.json({ ok: false, message: "Something went wrong. Please try again." }, { status: 500 });
  }
}
