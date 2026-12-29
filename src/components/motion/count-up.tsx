"use client";

import { useInView } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

type ParsedValue = {
  prefix: string;
  suffix: string;
  target: number;
  useGrouping: boolean;
};

function parseValue(value: string): ParsedValue | null {
  const match = value.match(/^(\D*)(\d[\d,]*)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const target = Number(digits.replaceAll(",", ""));
  if (!Number.isFinite(target)) return null;
  return { prefix, suffix, target, useGrouping: digits.includes(",") };
}

function formatNumber(value: number, useGrouping: boolean) {
  return useGrouping ? value.toLocaleString("en-US") : String(value);
}

type CountUpProps = {
  value: string;
  className?: string;
  duration?: number;
};

export function CountUp({ value, className = "", duration = 900 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = usePrefersReducedMotion();
  const parsed = useMemo(() => parseValue(value), [value]);
  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!parsed || !inView || reduceMotion || startedRef.current) return;

    startedRef.current = true;
    let start: number | null = null;
    let frame = 0;

    const tick = (now: number) => {
      if (start === null) start = now;
      const progress = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(parsed.target * eased);
      setDisplay(`${parsed.prefix}${formatNumber(current, parsed.useGrouping)}${parsed.suffix}`);

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frame = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(frame);
  }, [duration, inView, parsed, reduceMotion, value]);

  if (!parsed) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span
      ref={ref}
      data-count-up=""
      className={`block tabular-nums ${className}`}
    >
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
