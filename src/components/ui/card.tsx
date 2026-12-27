import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  tone?: "dark" | "cream";
  className?: string;
};

export function Card({ children, tone = "cream", className = "" }: CardProps) {
  const toneClass =
    tone === "dark"
      ? "border-white/12 bg-white/5 text-white"
      : "border-border bg-surface text-primary shadow-[0_1px_2px_rgba(16,29,53,0.04)]";
  return <div className={`rounded-3xl border p-6 lg:p-7 ${toneClass} ${className}`}>{children}</div>;
}
