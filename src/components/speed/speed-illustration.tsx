"use client";

import { useRef, useState } from "react";
import { m, useInView } from "motion/react";
import { EASE } from "@/components/motion/config";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import type { SpeedIllustrationCopy } from "@/content/site";

type Timing = {
  base: number;
  stagger: number;
  duration: number;
  total: number;
};

const FAST_TIMING: Timing = { base: 0.1, stagger: 0.12, duration: 0.22, total: 0.95 };
const SLOW_TIMING: Timing = { base: 0.35, stagger: 0.6, duration: 0.36, total: 3.75 };

type BlockProps = {
  index: number;
  timing: Timing;
  started: boolean;
  reduce: boolean;
  className: string;
};

function RevealBlock({ index, timing, started, reduce, className }: BlockProps) {
  return (
    <m.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={reduce || started ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: timing.duration, delay: timing.base + index * timing.stagger, ease: EASE }
      }
    />
  );
}

function BrowserMock({
  fast,
  started,
  reduce,
}: {
  fast: boolean;
  started: boolean;
  reduce: boolean;
}) {
  const timing = fast ? FAST_TIMING : SLOW_TIMING;

  const block = (index: number, className: string) => (
    <RevealBlock index={index} timing={timing} started={started} reduce={reduce} className={className} />
  );

  return (
    <div aria-hidden="true" className="relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="ml-2 min-w-0 flex-1 truncate text-[10px] text-white/80">{fast ? "Outgrow Networks" : "Fictional example site"}</span>
      </div>

      <div className="relative h-44 px-4 pb-8 pt-4 sm:h-48">
        <div className="flex items-center justify-between">
          {block(0, "h-2 w-10 rounded-full bg-white/25")}
          <div className="flex gap-1.5">
            {block(1, "h-1.5 w-5 rounded-full bg-white/15")}
            {block(1, "h-1.5 w-5 rounded-full bg-white/15")}
          </div>
        </div>

        {block(2, "mt-4 h-3 w-3/4 rounded-full bg-white/75 sm:h-3.5")}
        {block(3, "mt-2 h-2 w-1/2 rounded-full bg-white/25")}

        <div className="mt-4 grid grid-cols-[1.15fr_0.85fr] gap-3">
          <div className="min-w-0 space-y-1.5">
            {block(4, "h-1.5 w-full rounded-full bg-white/20")}
            {block(4, "h-1.5 w-5/6 rounded-full bg-white/20")}
            {block(
              5,
              `mt-2.5 h-6 w-20 rounded-full ${fast ? "bg-[#9EC2F0]" : "bg-white/30"}`,
            )}
          </div>
          {block(5, "h-16 rounded-xl bg-white/12 sm:h-20")}
        </div>

        <div className="absolute inset-x-4 bottom-3 h-1 overflow-hidden rounded-full bg-white/10">
          <m.div
            className={`h-full w-full origin-left rounded-full ${fast ? "bg-[#9EC2F0]" : "bg-white/55"}`}
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: reduce || started ? 1 : 0 }}
            transition={reduce ? { duration: 0 } : { duration: timing.total, ease: EASE }}
          />
        </div>
      </div>
    </div>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-3.5 w-3.5 shrink-0 ${className}`}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
}

function ReplayIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10a6 6 0 1 0 1.9-4.4" />
      <path d="M4 4v3.5h3.5" />
    </svg>
  );
}

export function SpeedIllustration({ copy }: { copy: SpeedIllustrationCopy }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.25 });
  const reduce = usePrefersReducedMotion();
  const [runId, setRunId] = useState(0);
  const started = inView;

  const rows = [
    {
      key: "fast",
      label: copy.fastLabel,
      description: copy.fastDescription,
      fast: true,
      total: FAST_TIMING.total,
    },
    {
      key: "slow",
      label: copy.slowLabel,
      description: copy.slowDescription,
      fast: false,
      total: SLOW_TIMING.total,
    },
  ] as const;

  return (
    <div
      ref={rootRef}
      className="flex h-full flex-col rounded-3xl border border-white/10 bg-primary p-6 text-white shadow-[0_18px_50px_-30px_rgba(16,29,53,0.55)] lg:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#9EC2F0]/40 bg-[#9EC2F0]/10 px-3 py-1 text-eyebrow font-medium uppercase text-[#9EC2F0]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#9EC2F0]" />
            {copy.label}
          </span>
          <h3 className="mt-4 font-serif text-h3 text-white">{copy.title}</h3>
        </div>

        <button
          type="button"
          onClick={() => setRunId((value) => value + 1)}
          aria-label={copy.replayAriaLabel}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
        >
          <ReplayIcon />
          {copy.replayLabel}
        </button>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-white/60">{copy.note}</p>

      <div key={runId} className="mt-6 grid flex-1 content-center gap-5 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.key} className="min-w-0">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-white">{row.label}</p>

              <span aria-hidden="true" className="relative inline-flex h-6 min-w-[4.5rem] items-center justify-end text-xs font-medium">
                {reduce ? (
                  <span className="inline-flex items-center gap-1.5 text-[#9EC2F0]">
                    <CheckIcon />
                    {copy.loadedLabel}
                  </span>
                ) : (
                  <>
                    <m.span
                      className="absolute right-0 inline-flex items-center text-white/60"
                      initial={{ opacity: 1 }}
                      animate={{ opacity: started ? 0 : 1 }}
                      transition={{ duration: 0.2, delay: started ? Math.max(0, row.total - 0.12) : 0 }}
                    >
                      {copy.loadingLabel}
                    </m.span>
                    <m.span
                      className={`inline-flex items-center gap-1.5 ${row.fast ? "text-[#9EC2F0]" : "text-white/80"}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: started ? 1 : 0 }}
                      transition={{ duration: 0.25, delay: started ? row.total : 0 }}
                    >
                      <CheckIcon />
                      {copy.loadedLabel}
                    </m.span>
                  </>
                )}
              </span>
            </div>

            <p className="mt-1 min-h-[2rem] text-xs leading-relaxed text-white/60">{row.description}</p>

            <div className="mt-3">
              <BrowserMock fast={row.fast} started={started} reduce={reduce} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
