"use client";

import Link from "next/link";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";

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

function ArrowIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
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
  function handlePointerMove(event: ReactPointerEvent<HTMLAnchorElement | HTMLButtonElement>) {
    if (disabled || event.pointerType === "touch" ||
        !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const dx = Math.max(-8, Math.min(8, (event.clientX - rect.left - rect.width / 2) * 0.22));
    const dy = Math.max(-6, Math.min(6, (event.clientY - rect.top - rect.height / 2) * 0.3));
    element.style.transform = "translate(" + dx + "px, " + dy + "px)";
  }

  function resetMagnetic(event: { currentTarget: HTMLElement }) {
    event.currentTarget.style.removeProperty("transform");
  }

  const variantClass =
    variant === "primary"
      ? tone === "dark"
        ? "bg-accent text-white hover:bg-accent-hover"
        : "bg-primary text-white hover:bg-dark"
      : tone === "dark"
        ? "border border-white/35 text-white hover:border-white/70 hover:bg-white/5"
        : "border border-primary/25 text-primary hover:border-primary/50 hover:bg-primary/5";

  const classes = `group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-[transform,background-color,border-color,color] ${variantClass} disabled:cursor-not-allowed disabled:opacity-60 ${className}`;
  const content = (
    <>
      <span>{children}</span>
      <ArrowIcon />
    </>
  );
  const motionProps = {
    "data-motion-static": "",
    className: classes,
    onPointerMove: handlePointerMove,
    onPointerLeave: resetMagnetic,
    onPointerCancel: resetMagnetic,
    onBlur: resetMagnetic,
  } as const;

  if (href) {
    return (
      <Link prefetch={false} href={href} {...motionProps}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      {...motionProps}
    >
      {content}
    </button>
  );
}
