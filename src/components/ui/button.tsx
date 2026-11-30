import Link from "next/link";
import type { ReactNode } from "react";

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
        ? "bg-sage-300 text-ink-950 hover:bg-sage-200"
        : "bg-green-900 text-cream-100 hover:bg-green-800"
      : tone === "dark"
        ? "border border-cream-100/30 text-cream-100 hover:border-cream-100/60"
        : "border border-green-950/30 text-green-950 hover:border-green-950/60";

  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium ${variantClass} disabled:cursor-not-allowed disabled:opacity-60 ${className}`;
  const content = (
    <>
      <span>{children}</span>
      <ArrowIcon />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}
