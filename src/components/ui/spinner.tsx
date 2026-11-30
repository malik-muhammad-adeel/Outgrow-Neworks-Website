"use client";

import { m } from "motion/react";

type SpinnerProps = {
  label: string;
  reducedLabel: string;
  tone?: "dark" | "cream";
  className?: string;
};

export function Spinner({
  label,
  reducedLabel,
  tone = "dark",
  className = "",
}: SpinnerProps) {
  const ringClass = tone === "dark" ? "text-sage-300" : "text-green-900";
  const markClass = tone === "dark" ? "text-cream-100" : "text-green-950";

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <m.span
        aria-hidden="true"
        data-motion-static
        className={`inline-flex ${ringClass}`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1.4, ease: "linear", repeat: Infinity }}
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
          <path
            d="M21 12a9 9 0 0 1-9 9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M8 7v7l3-3 2.4 4.8 2.1-1-2.3-4.6H18L8 7Z"
            className={markClass}
            fill="currentColor"
          />
        </svg>
      </m.span>
      <span className="sr-only">{label}</span>
      <span className="hidden motion-reduce:inline">{reducedLabel}</span>
    </span>
  );
}
