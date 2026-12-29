"use client";

import Link from "next/link";
import { m, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState, type ComponentProps, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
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

const buttonVariants = { rest: {}, hover: {} };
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
  const [magnetic, setMagnetic] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMagnetic(finePointer.matches && !reducedMotion.matches);

    sync();
    finePointer.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      finePointer.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  function handlePointerMove(event: ReactPointerEvent<HTMLAnchorElement | HTMLButtonElement>) {
    if (!magnetic || disabled || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.3;
    rawX.set(Math.max(-8, Math.min(8, dx)));
    rawY.set(Math.max(-6, Math.min(6, dy)));
  }

  function resetMagnetic() {
    rawX.set(0);
    rawY.set(0);
  }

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
    onPointerMove: handlePointerMove,
    onPointerLeave: resetMagnetic,
    onPointerCancel: resetMagnetic,
    onBlur: resetMagnetic,
  } as const;

  if (href) {
    return (
      <MotionLink href={href} {...motionProps} style={{ x, y }}>
        {content}
      </MotionLink>
    );
  }

  return (
    <m.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      {...motionProps}
      style={{ x, y }}
    >
      {content}
    </m.button>
  );
}
