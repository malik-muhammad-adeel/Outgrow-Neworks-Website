import type { ReactNode } from "react";

type SectionVariant = "dark" | "cream" | "cream-alt";

const variantClasses: Record<SectionVariant, string> = {
  dark: "border-cream-100/[0.12] bg-ink-950 text-cream-100",
  cream: "on-cream border-green-950/[0.12] bg-cream-100 text-green-950",
  "cream-alt": "on-cream border-green-950/[0.12] bg-cream-200 text-green-950",
};

type SectionProps = {
  variant?: SectionVariant;
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
};

export function Section({
  variant = "dark",
  children,
  className = "",
  id,
  labelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`border-t py-16 lg:py-24 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </section>
  );
}
