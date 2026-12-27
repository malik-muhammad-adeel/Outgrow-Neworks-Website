import type { ReactNode } from "react";

type SectionVariant = "dark" | "cream" | "cream-alt";

const variantClasses: Record<SectionVariant, string> = {
  dark: "border-white/10 bg-primary text-white",
  cream: "on-light border-border bg-background text-primary",
  "cream-alt": "on-light border-border bg-surface text-primary",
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
