import { Reveal } from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { ReactNode } from "react";
import type { FaqCopy, HeadingCopy } from "@/content/site";

type FaqSectionProps = {
  id: string;
  variant?: "cream" | "cream-alt" | "dark";
  eyebrow?: string;
  heading: HeadingCopy;
  items: readonly FaqCopy[];
  className?: string;
  children?: ReactNode;
};

export function FaqSection({
  id,
  variant = "cream",
  eyebrow,
  heading,
  items,
  className = "",
  children,
}: FaqSectionProps) {
  const titleId = `${id}-title`;
  const isDark = variant === "dark";

  return (
    <Section id={id} variant={variant} labelledBy={titleId} className={className}>
      <Container>
        <Reveal className="max-w-[44rem]">
          {eyebrow ? (
            <p className={`text-eyebrow font-medium uppercase ${isDark ? "text-[#9EC2F0]" : "text-accent"}`}>
              {eyebrow}
            </p>
          ) : null}
          <AccentHeading
            id={titleId}
            copy={heading}
            tone={isDark ? "dark" : "cream"}
            className={eyebrow ? "mt-5" : ""}
          />
        </Reveal>
        <Reveal className="mt-10 max-w-[52rem]" delay={0.08}>
          <Accordion items={items} />
        </Reveal>
        {children ? <Reveal className="mt-8">{children}</Reveal> : null}
      </Container>
    </Section>
  );
}
