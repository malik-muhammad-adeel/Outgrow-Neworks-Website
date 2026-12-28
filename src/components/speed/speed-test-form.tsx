"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { SpeedTestCopy } from "@/content/site";
import {
  formatCls,
  formatLcp,
  normalizeSpeedUrl,
  type SpeedErrorCode,
  type SpeedTestResponse,
  type SpeedTestResult,
} from "@/lib/speed";

type Status = "idle" | "loading" | "success" | "error";

type SpeedTestFormProps = {
  copy: SpeedTestCopy;
  errors: Record<SpeedErrorCode, string>;
};

const CLIENT_TIMEOUT_MS = 100_000;

function SpinnerIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`motion-safe:animate-spin ${className}`}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="10" cy="10" r="7" strokeOpacity="0.25" />
      <path d="M17 10a7 7 0 0 0-7-7" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg
      aria-hidden="true"
      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 6.5v4.5" />
      <path d="M10 13.75h.01" />
    </svg>
  );
}

function ScoreRing({
  score,
  unitLabel,
  ariaLabel,
}: {
  score: number;
  unitLabel: string;
  ariaLabel: string;
}) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const offset = circumference * (1 - clamped / 100);

  return (
    <div role="img" aria-label={ariaLabel} className="relative grid h-28 w-28 shrink-0 place-items-center">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="currentColor" strokeWidth="10" className="text-border" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-accent"
        />
      </svg>
      <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-serif text-[2.35rem] leading-none text-primary">{clamped}</span>
        <span className="mt-1 text-[0.68rem] font-medium leading-none text-text-muted">{unitLabel}</span>
      </div>
    </div>
  );
}

function Metric({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface px-4 py-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">{label}</p>
        <p className="font-serif text-2xl leading-none text-primary">{value}</p>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-text-muted">{hint}</p>
    </div>
  );
}

export function SpeedTestForm({ copy, errors }: SpeedTestFormProps) {
  const baseId = useId();
  const inputId = `${baseId}-url`;
  const hintId = `${baseId}-hint`;
  const errorId = `${baseId}-error`;

  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [fieldError, setFieldError] = useState("");
  const [errorCode, setErrorCode] = useState<SpeedErrorCode | null>(null);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<SpeedTestResult | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      controllerRef.current?.abort();
    };
  }, []);

  const fieldIsInvalid = Boolean(fieldError) || errorCode === "empty" || errorCode === "invalidUrl";
  const describedBy = `${hintId}${fieldError ? ` ${errorId}` : ""}`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "loading") {
      return;
    }

    const normalized = normalizeSpeedUrl(url);

    if (!normalized.ok) {
      setFieldError(normalized.code === "empty" ? errors.empty : errors.invalidUrl);
      setErrorCode(null);
      setMessage("");
      setStatus("idle");
      return;
    }

    setFieldError("");
    setErrorCode(null);
    setMessage("");
    setResult(null);
    setStatus("loading");

    const controller = new AbortController();
    controllerRef.current = controller;
    let didTimeout = false;
    const timeoutId = window.setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, CLIENT_TIMEOUT_MS);

    try {
      const response = await fetch("/api/speed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: normalized.url }),
        signal: controller.signal,
      });
      const data = (await response.json().catch(() => null)) as SpeedTestResponse | null;

      if (!data) {
        setStatus("error");
        setErrorCode("unavailable");
        setMessage(errors.unavailable);
        return;
      }

      if (response.ok && data.ok) {
        setResult(data.result);
        setStatus("success");
        return;
      }

      const code: SpeedErrorCode = data.ok ? "unavailable" : data.code;
      setStatus("error");
      setErrorCode(code);
      setMessage(!data.ok && data.message ? data.message : errors.unavailable);
    } catch {
      if (controller.signal.aborted && !didTimeout) {
        return;
      }

      const code: SpeedErrorCode = didTimeout ? "timeout" : "unavailable";
      setStatus("error");
      setErrorCode(code);
      setMessage(errors[code]);
    } finally {
      window.clearTimeout(timeoutId);
      if (controllerRef.current === controller) {
        controllerRef.current = null;
      }
    }
  }

  return (
    <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 shadow-[0_1px_2px_rgba(16,29,53,0.04)] lg:p-8">
      <h3 className="font-serif text-h3 text-primary">{copy.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-primary/72">{copy.body}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6" aria-busy={status === "loading"}>
        <label htmlFor={inputId} className="text-sm font-medium text-primary">
          {copy.urlLabel}
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            id={inputId}
            name="url"
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={2048}
            value={url}
            disabled={status === "loading"}
            onChange={(event) => {
              setUrl(event.target.value);
              if (fieldError) {
                setFieldError("");
              }
              if (status === "error" && (errorCode === "empty" || errorCode === "invalidUrl")) {
                setStatus("idle");
                setErrorCode(null);
                setMessage("");
              }
            }}
            placeholder={copy.placeholder}
            aria-invalid={fieldIsInvalid || undefined}
            aria-describedby={describedBy}
            className={`min-h-11 w-full flex-1 rounded-2xl border bg-surface px-4 py-3 text-sm text-primary outline-none transition-colors placeholder:text-text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent disabled:opacity-60 ${
              fieldIsInvalid ? "border-accent-hover" : "border-border"
            }`}
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-dark disabled:cursor-wait disabled:opacity-70"
          >
            {status === "loading" ? (
              <>
                <SpinnerIcon />
                {copy.loadingLabel}
              </>
            ) : (
              copy.submitLabel
            )}
          </button>
        </div>

        <p id={hintId} className="mt-2 text-xs leading-relaxed text-text-muted">
          {copy.hint}
        </p>
        {fieldError ? (
          <p id={errorId} role="alert" className="mt-2 text-xs font-medium text-accent-hover">
            {fieldError}
          </p>
        ) : null}
      </form>

      {status === "loading" ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-background p-4"
        >
          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center text-accent">
            <SpinnerIcon className="h-5 w-5" />
          </span>
          <p className="text-sm leading-relaxed text-primary/78">{copy.loadingNote}</p>
        </div>
      ) : null}

      {status === "error" && message ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-accent/35 bg-background p-4"
        >
          <AlertIcon />
          <p className="text-sm leading-relaxed text-primary">{message}</p>
        </div>
      ) : null}

      {status === "success" && result ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-2xl border border-border bg-background p-5"
        >
          <div className="flex flex-col gap-1">
            <h4 className="text-eyebrow font-semibold uppercase tracking-[0.14em] text-accent">
              {copy.resultTitle}
            </h4>
            <p className="break-all text-xs leading-relaxed text-text-muted">
              <span className="font-medium text-primary">{copy.testedLabel}:</span> {result.url}
            </p>
          </div>

          <div className="mt-5 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="flex flex-col items-center gap-2 self-center sm:self-auto">
              <ScoreRing
                score={result.score}
                unitLabel={copy.scoreUnitLabel}
                ariaLabel={`${copy.scoreLabel}: ${result.score} ${copy.scoreUnitLabel}`}
              />
              <p className="text-eyebrow font-medium uppercase text-text-muted">{copy.scoreLabel}</p>
            </div>

            <div className="w-full min-w-0 flex-1 space-y-3">
              <Metric label={copy.lcpLabel} value={formatLcp(result)} hint={copy.lcpHint} />
              <Metric label={copy.clsLabel} value={formatCls(result)} hint={copy.clsHint} />
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-text-muted">{copy.sourceNote}</p>
        </div>
      ) : null}

      {status === "success" && result ? null : (
        <div className="mt-auto border-t border-border pt-5">
          <p className="text-eyebrow font-medium uppercase text-text-muted">{copy.previewLabel}</p>
          <ul className="mt-3 space-y-2.5">
            {[
              { label: copy.scoreLabel, hint: copy.scoreHint },
              { label: copy.lcpLabel, hint: copy.lcpHint },
              { label: copy.clsLabel, hint: copy.clsHint },
            ].map((item) => (
              <li key={item.label} className="flex items-start gap-3 text-sm">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <p className="min-w-0">
                  <span className="font-medium text-primary">{item.label}</span>
                  <span className="block text-xs leading-relaxed text-text-muted">{item.hint}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
