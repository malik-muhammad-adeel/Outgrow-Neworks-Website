import { NextResponse, type NextRequest } from "next/server";
import { siteCopy } from "@/content/site";
import {
  normalizeSpeedUrl,
  parsePageSpeedResponse,
  type SpeedErrorCode,
  type SpeedTestResponse,
} from "@/lib/speed";

export const maxDuration = 120;

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const UPSTREAM_TIMEOUT_MS = 90_000;
const PAGESPEED_ENDPOINT = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";

const requestHits = new Map<string, number[]>();

function getClientKey(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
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

function failure(code: SpeedErrorCode, status: number) {
  return NextResponse.json<SpeedTestResponse>(
    { ok: false, code, message: siteCopy.home.speed.errors[code] },
    { status },
  );
}

function readUpstreamError(payload: unknown) {
  if (!payload || typeof payload !== "object") {
    return { status: "", reasons: [] as string[], message: "" };
  }

  const error = (payload as { error?: unknown }).error;

  if (!error || typeof error !== "object") {
    return { status: "", reasons: [] as string[], message: "" };
  }

  const record = error as { status?: unknown; message?: unknown; errors?: unknown };
  const reasons: string[] = [];

  if (Array.isArray(record.errors)) {
    for (const item of record.errors) {
      if (item && typeof item === "object" && typeof (item as { reason?: unknown }).reason === "string") {
        reasons.push(((item as { reason: string }).reason).toLowerCase());
      }
    }
  }

  return {
    status: typeof record.status === "string" ? record.status : "",
    reasons,
    message: typeof record.message === "string" ? record.message : "",
  };
}

function mapUpstreamFailure(status: number, payload: unknown) {
  const info = readUpstreamError(payload);
  const reasonText = info.reasons.join(" ");
  const message = info.message.toLowerCase();
  const isQuotaReason = info.reasons.some((reason) =>
    ["dailylimitexceeded", "quotaexceeded", "ratelimitexceeded", "userratelimitexceeded"].includes(reason),
  );
  const mentionsDaily = message.includes("per day") || message.includes("daily");
  const isKeyProblem =
    reasonText.includes("keyinvalid") ||
    reasonText.includes("apikeyinvalid") ||
    info.reasons.includes("accessnotconfigured") ||
    message.includes("api key") ||
    message.includes("not valid") ||
    message.includes("not enabled");

  console.error("[speed] PageSpeed upstream error", status, info.status, info.reasons.join(",") || "no-reason");

  if (status === 429 || status === 403) {
    if (isQuotaReason || mentionsDaily || info.status === "RESOURCE_EXHAUSTED") {
      return failure(mentionsDaily || info.reasons.includes("dailylimitexceeded") ? "dailyLimit" : "busy", 429);
    }

    if (status === 403 && isKeyProblem) {
      return failure("notConfigured", 503);
    }

    return failure("busy", 429);
  }

  if (status === 400) {
    if (isKeyProblem) {
      return failure("notConfigured", 503);
    }

    return failure("unreachable", 400);
  }

  return failure("unavailable", 502);
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as { url?: unknown } | null;

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return failure("invalidUrl", 400);
  }

  const normalized = normalizeSpeedUrl(typeof body.url === "string" ? body.url : "");

  if (!normalized.ok) {
    return failure(normalized.code, 400);
  }

  if (isRateLimited(getClientKey(request))) {
    return failure("rateLimited", 429);
  }

  const apiKey = process.env.PAGE_SPEED_API_KEY?.trim() || process.env.PAGESPEED_API_KEY?.trim();

  if (!apiKey) {
    console.error("[speed] PAGE_SPEED_API_KEY is not configured");
    return failure("notConfigured", 503);
  }

  const endpoint = new URL(PAGESPEED_ENDPOINT);
  endpoint.searchParams.set("url", normalized.url);
  endpoint.searchParams.set("strategy", "mobile");
  endpoint.searchParams.set("category", "performance");
  endpoint.searchParams.set("key", apiKey);

  let upstream: Response;

  try {
    upstream = await fetch(endpoint, {
      method: "GET",
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
  } catch (error) {
    const name = error instanceof Error ? error.name : "";

    if (name === "TimeoutError" || name === "AbortError") {
      console.error("[speed] PageSpeed request timed out");
      return failure("timeout", 504);
    }

    console.error("[speed] PageSpeed request failed", error instanceof Error ? error.message : "unknown error");
    return failure("unavailable", 502);
  }

  const payload: unknown = await upstream.json().catch(() => null);

  if (!upstream.ok) {
    return mapUpstreamFailure(upstream.status, payload);
  }

  const result = parsePageSpeedResponse(payload, normalized.url);

  if (!result) {
    console.error("[speed] PageSpeed response was missing Lighthouse data");
    return failure("unavailable", 502);
  }

  return NextResponse.json<SpeedTestResponse>({ ok: true, result });
}
