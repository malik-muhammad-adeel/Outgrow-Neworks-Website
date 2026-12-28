export type SpeedErrorCode =
  | "empty"
  | "invalidUrl"
  | "rateLimited"
  | "notConfigured"
  | "dailyLimit"
  | "busy"
  | "timeout"
  | "unreachable"
  | "unavailable";

export type SpeedTestResult = {
  url: string;
  score: number;
  lcpMs: number | null;
  lcpDisplay: string | null;
  cls: number | null;
  clsDisplay: string | null;
};

export type SpeedTestResponse =
  | { ok: true; result: SpeedTestResult }
  | { ok: false; code: SpeedErrorCode; message: string };

export type NormalizedSpeedUrl =
  | { ok: true; url: string }
  | { ok: false; code: "empty" | "invalidUrl" };

const MAX_URL_LENGTH = 2048;

export function normalizeSpeedUrl(input: string): NormalizedSpeedUrl {
  const trimmed = typeof input === "string" ? input.trim() : "";

  if (!trimmed) {
    return { ok: false, code: "empty" };
  }

  if (trimmed.length > MAX_URL_LENGTH) {
    return { ok: false, code: "invalidUrl" };
  }

  const candidate = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let parsed: URL;

  try {
    parsed = new URL(candidate);
  } catch {
    return { ok: false, code: "invalidUrl" };
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { ok: false, code: "invalidUrl" };
  }

  if (parsed.username || parsed.password) {
    return { ok: false, code: "invalidUrl" };
  }

  const host = parsed.hostname.toLowerCase();

  if (
    !host ||
    !host.includes(".") ||
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.startsWith(".") ||
    host.endsWith(".")
  ) {
    return { ok: false, code: "invalidUrl" };
  }

  parsed.hash = "";

  if (parsed.href.length > MAX_URL_LENGTH) {
    return { ok: false, code: "invalidUrl" };
  }

  return { ok: true, url: parsed.href };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function parsePageSpeedResponse(payload: unknown, url: string): SpeedTestResult | null {
  if (!isRecord(payload)) {
    return null;
  }

  const lighthouse = payload.lighthouseResult;

  if (!isRecord(lighthouse)) {
    return null;
  }

  const { categories, audits } = lighthouse;

  if (!isRecord(categories) || !isRecord(audits)) {
    return null;
  }

  const performance = categories.performance;

  if (!isRecord(performance) || typeof performance.score !== "number" || !Number.isFinite(performance.score)) {
    return null;
  }

  const score = Math.max(0, Math.min(100, Math.round(performance.score * 100)));
  const lcp = audits["largest-contentful-paint"];
  const cls = audits["cumulative-layout-shift"];
  const lcpAudit = isRecord(lcp) ? lcp : null;
  const clsAudit = isRecord(cls) ? cls : null;

  return {
    url,
    score,
    lcpMs: typeof lcpAudit?.numericValue === "number" && Number.isFinite(lcpAudit.numericValue) ? Math.round(lcpAudit.numericValue) : null,
    lcpDisplay: typeof lcpAudit?.displayValue === "string" ? lcpAudit.displayValue : null,
    cls: typeof clsAudit?.numericValue === "number" && Number.isFinite(clsAudit.numericValue) ? clsAudit.numericValue : null,
    clsDisplay: typeof clsAudit?.displayValue === "string" ? clsAudit.displayValue : null,
  };
}

export function formatLcp(result: SpeedTestResult): string {
  if (result.lcpDisplay) {
    return result.lcpDisplay;
  }

  if (typeof result.lcpMs === "number") {
    return `${(result.lcpMs / 1000).toFixed(1)} s`;
  }

  return "—";
}

export function formatCls(result: SpeedTestResult): string {
  if (result.clsDisplay) {
    return result.clsDisplay;
  }

  if (typeof result.cls === "number") {
    return result.cls < 0.01 ? result.cls.toFixed(3) : result.cls.toFixed(2);
  }

  return "—";
}
