import { NextResponse, type NextRequest } from "next/server";
import { siteCopy } from "@/content/site";
import { sendLead } from "@/lib/leads";
import { validateLead, type LeadValues } from "@/lib/validation";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const requestHits = new Map<string, number[]>();

function getClientKey(request: NextRequest) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (requestHits.get(key) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    requestHits.set(key, recent);
    return true;
  }

  recent.push(now);
  requestHits.set(key, recent);

  if (requestHits.size > 1000) {
    for (const [storedKey, timestamps] of requestHits) {
      if (timestamps.every((timestamp) => now - timestamp >= WINDOW_MS)) {
        requestHits.delete(storedKey);
      }
    }
  }

  return false;
}

function readValues(body: unknown): LeadValues {
  const values: LeadValues = {};
  const allowed = [
    ...siteCopy.pages.contact.fields.map((field) => field.id),
    siteCopy.pages.contact.honeypotName,
  ];

  if (!body || typeof body !== "object") {
    return values;
  }

  for (const key of allowed) {
    const value = (body as Record<string, unknown>)[key];
    values[key] = typeof value === "string" ? value : "";
  }

  return values;
}

export async function POST(request: NextRequest) {
  const copy = siteCopy.pages.contact;
  const body = await request.json().catch(() => null);
  const values = readValues(body);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, message: copy.error }, { status: 400 });
  }

  if (values[copy.honeypotName]?.trim()) {
    return NextResponse.json({ ok: true });
  }

  const errors = validateLead(values);

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, errors, message: copy.validation.summary },
      { status: 400 },
    );
  }

  if (isRateLimited(getClientKey(request))) {
    return NextResponse.json(
      { ok: false, message: copy.validation.rateLimited },
      { status: 429 },
    );
  }

  try {
    await sendLead({ ...values, receivedAt: new Date().toISOString() });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] sendLead failed", error);
    return NextResponse.json({ ok: false, message: copy.error }, { status: 500 });
  }
}
