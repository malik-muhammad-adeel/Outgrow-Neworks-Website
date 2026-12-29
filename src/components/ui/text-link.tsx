import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  tone?: "dark" | "cream";
  children: ReactNode;
};

export function TextLink({ href, tone = "dark", children }: TextLinkProps) {
  const textClass =
    tone === "dark" ? "text-[#9EC2F0] hover:text-white" : "text-accent hover:text-accent-hover";
  const lineClass = tone === "dark" ? "bg-[#9EC2F0]" : "bg-accent";

  return (
    <Link
      href={href}
      data-motion-static
      className={`group inline-flex min-h-11 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 items-center gap-3 text-sm font-semibold ${textClass}`}

    >
      <span aria-hidden="true" className={`h-px w-8 shrink-0 ${lineClass}`} />
      <span className="relative">
        {children}
        <span
          aria-hidden="true"
          className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-safe:transition-transform ${lineClass}`}
        />
      </span>
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 10h12M11 5l5 5-5 5" />
      </svg>
    </Link>
  );
}
