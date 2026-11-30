"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { EASE, REVEAL_DISTANCE, REVEAL_DURATION, VIEWPORT } from "./config";

type RevealProps = {
  as?: "div" | "li";
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ as = "div", children, className = "", delay = 0 }: RevealProps) {
  const Component = as === "li" ? m.li : m.div;

  return (
    <Component
      data-motion-reveal
      className={className}
      initial={{ opacity: 0, y: REVEAL_DISTANCE }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: REVEAL_DURATION, ease: EASE, delay }}
    >
      {children}
    </Component>
  );
}
