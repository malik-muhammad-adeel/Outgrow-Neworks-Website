import Link from "next/link";
import type { ReactNode } from "react";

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
    <Link href={href} className={`group inline-flex items-center gap-3 text-sm font-medium ${textClass}`}>
      <span aria-hidden="true" className={`h-px w-8 shrink-0 ${lineClass}`} />
      <span>{children}</span>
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
    </Link>
  );
}
