import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { siteCopy } from "@/content/site";

function CardArrow() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

export function ServicesOverview() {
  const { services } = siteCopy.home;

  return (
    <Section variant="cream-alt" labelledBy="services-title">
      <Container>
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-accent">{services.eyebrow}</p>
            <AccentHeading
              id="services-title"
              copy={services.heading}
              tone="cream"
              className="mt-5"
            />
          </div>
          <TextLink href={services.linkHref} tone="cream">
            {services.linkLabel}
          </TextLink>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.cards.map((card, index) => (
            <Reveal as="li" key={card.title} className="h-full" delay={0.08}>
              <TiltCard className="h-full rounded-3xl border border-border bg-surface transition-colors hover:border-primary/30 hover:bg-background">
                <Link
                  href={card.href}
                  className="group flex h-full flex-col rounded-3xl p-6 lg:p-7"
                >
                  <p className="text-eyebrow font-medium text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-6 font-serif text-h3 text-primary">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary/72">{card.body}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
                    {services.cardLinkLabel}
                    <CardArrow />
                  </span>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

