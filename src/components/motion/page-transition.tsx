"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "./config";

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <m.div
      data-motion-page=""
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      {children}
    </m.div>
  );
}
