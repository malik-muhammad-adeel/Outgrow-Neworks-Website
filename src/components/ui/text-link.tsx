"use client";

import Link from "next/link";
import { m } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { EASE } from "@/components/motion/config";

const MotionLink = m.create<ComponentProps<typeof Link>, "a">(Link);

const linkVariants = {
  rest: { y: 0 },
  hover: { y: -2 },
};

const underlineVariants = {
  rest: { scaleX: 0 },
  hover: { scaleX: 1 },
};

type TextLinkProps = {
  href: string;
  tone?: "dark" | "cream";
  children: ReactNode;
};

export function TextLink({ href, tone = "dark", children }: TextLinkProps) {
  const textClass =
    tone === "dark"
      ? "text-sage-300 hover:text-sage-200"
      : "text-green-900 hover:text-green-950";
  const lineClass = tone === "dark" ? "bg-sage-300" : "bg-green-900";

  return (
    <MotionLink
      href={href}
      data-motion-static
      className={`inline-flex items-center gap-3 text-sm font-medium ${textClass}`}
      initial="rest"
      animate="rest"
      whileHover="hover"
      variants={linkVariants}
      transition={{ duration: 0.2, ease: EASE }}
    >
      <span aria-hidden="true" className={`h-px w-8 shrink-0 ${lineClass}`} />
      <span className="relative">
        {children}
        <m.span
          aria-hidden="true"
          className={`absolute -bottom-1 left-0 h-px w-full origin-left ${lineClass}`}
          variants={underlineVariants}
          transition={{ duration: 0.2, ease: EASE }}
        />
      </span>
      <svg
        className="h-4 w-4 shrink-0"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 10h12M11 5l5 5-5 5" />
      </svg>
    </MotionLink>
  );
}
