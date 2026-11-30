"use client";

import { m } from "motion/react";
import { EASE, VIEWPORT } from "./config";

type DrawPathProps = {
  d: string;
  viewBox: string;
  className?: string;
  strokeWidth?: number;
  delay?: number;
  preserveAspectRatio?: string;
};

export function DrawPath({
  d,
  viewBox,
  className = "",
  strokeWidth = 1,
  delay = 0,
  preserveAspectRatio,
}: DrawPathProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
    >
      <m.path
        data-motion-draw
        d={d}
        initial={{ opacity: 0, pathLength: 0 }}
        whileInView={{ opacity: 1, pathLength: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.8, ease: EASE, delay }}
      />
    </svg>
  );
}
