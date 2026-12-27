import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  tone?: "dark" | "cream";
  className?: string;
};

export function Eyebrow({ children, tone = "dark", className = "" }: EyebrowProps) {
  const color = tone === "dark" ? "text-[#9EC2F0]" : "text-accent";
  return <p className={`text-eyebrow font-semibold uppercase ${color} ${className}`}>{children}</p>;
}
