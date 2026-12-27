"use client";

import Link from "next/link";
import { m } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { EASE } from "@/components/motion/config";

const MotionLink = m.create<ComponentProps<typeof Link>, "a">(Link);

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary";
  tone?: "dark" | "cream";
  children: ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
};

const buttonVariants = { rest: { y: 0 }, hover: { y: -2 } };
const arrowVariants = { rest: { x: 0 }, hover: { x: 3 } };

function ArrowIcon() {
  return (
    <m.svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      variants={arrowVariants}
      transition={{ duration: 0.2, ease: EASE }}
    >
      <path d="M4 10h12M11 5l5 5-5 5" />
    </m.svg>
  );
}

export function Button({
  href,
  variant = "primary",
  tone = "dark",
  children,
  className = "",
  type = "button",
  onClick,
  disabled = false,
}: ButtonProps) {
  const variantClass =
    variant === "primary"
      ? tone === "dark"
        ? "bg-accent text-white hover:bg-accent-hover"
        : "bg-primary text-white hover:bg-dark"
      : tone === "dark"
        ? "border border-white/35 text-white hover:border-white/70 hover:bg-white/5"
        : "border border-primary/25 text-primary hover:border-primary/50 hover:bg-primary/5";

  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${variantClass} disabled:cursor-not-allowed disabled:opacity-60 ${className}`;
  const content = (
    <>
      <span>{children}</span>
      <ArrowIcon />
    </>
  );
  const motionProps = {
    "data-motion-static": "",
    className: classes,
    initial: "rest",
    animate: "rest",
    whileHover: disabled ? undefined : "hover",
    variants: buttonVariants,
    transition: { duration: 0.2, ease: EASE },
  } as const;

  if (href) {
    return (
      <MotionLink href={href} {...motionProps}>
        {content}
      </MotionLink>
    );
  }

  return (
    <m.button type={type} onClick={onClick} disabled={disabled} {...motionProps}>
      {content}
    </m.button>
  );
}
