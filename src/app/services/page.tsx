import Link from "next/link";
import { Fragment } from "react";
import { STAGGER } from "@/components/motion/config";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { FinalCta } from "@/components/sections/final-cta";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { servicesByGroup } from "@/content/services";
import { siteCopy } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";

const copy = siteCopy.pages.services;

export const metadata = createPageMetadata("/services", copy.seo);

function groupId(name: string) {
  return `group-${name.toLowerCase()}`;
}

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

function ServicesInterlude() {
  return (
    <Section variant="dark" labelledBy="services-interlude-title">
      <Container>
        <Reveal className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[42rem]">
            <AccentHeading
              id="services-interlude-title"
              copy={copy.interlude.heading}
              className="max-w-[24ch]"
            />
            <p className="mt-5 max-w-[60ch] text-body text-white/76">{copy.interlude.body}</p>
          </div>
          <Button href={copy.interlude.ctaHref}>{copy.interlude.ctaLabel}</Button>
        </Reveal>
      </Container>
    </Section>
  );
}

export default function ServicesPage() {
  return (
    <main id="main-content" className="min-h-dvh">
      <Section className="pt-40 lg:pt-48">
        <Container>
          <Reveal>
            <p className="text-eyebrow font-medium uppercase text-[#9EC2F0]">{copy.index.eyebrow}</p>
            <PageHeading copy={copy.h1} className="mt-5" />
            <p className="mt-8 max-w-[62ch] text-body text-white/76">{copy.intro}</p>
          </Reveal>
        </Container>
      </Section>

      <nav
        aria-label={copy.index.navLabel}
        className="sticky top-[var(--header-height)] z-30 border-y border-border bg-surface/95 backdrop-blur"
      >
        <Container>
          <ul className="flex gap-6 overflow-x-auto">
            {servicesByGroup.map((group) => (
              <li key={group.name} className="shrink-0">
                <Link
                  href={`#${groupId(group.name)}`}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap text-sm text-primary/70 hover:text-primary"
                >
                  {group.name}
                  <span className="text-xs text-text-muted">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {servicesByGroup.map((group, index) => {
        const id = groupId(group.name);
        const titleId = `${id}-title`;
        const groupCopy = copy.groups[index] ?? { heading: { before: group.name } };
        const variant = index % 2 === 0 ? "cream" : "cream-alt";

        return (
          <Fragment key={group.name}>
            <Section
              id={id}
              variant={variant}
              labelledBy={titleId}
              className="scroll-mt-[calc(var(--header-height)+3rem)]"
            >
              <Container>
                <Reveal className="max-w-[46rem]">
                  <p className="text-eyebrow font-medium uppercase text-accent">{group.name}</p>
                  <AccentHeading id={titleId} copy={groupCopy.heading} tone="cream" className="mt-5" />
                  <p className="mt-5 max-w-[56ch] text-body text-primary/78">{group.description}</p>
                </Reveal>

                <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((service, serviceIndex) => (
                    <Reveal
                      as="li"
                      key={service.slug}
                      delay={serviceIndex * STAGGER}
                      className="h-full"
                    >
                      <TiltCard className="h-full rounded-3xl border border-border bg-surface transition-colors hover:border-primary/30 hover:bg-background">
                        <Link
                          href={service.href}
                          className="group flex h-full flex-col rounded-3xl p-6 lg:p-7"
                        >
                          <h3 className="font-serif text-h3 text-primary">{service.name}</h3>
                          <p className="mt-3 text-sm leading-relaxed text-primary/72">{service.description}</p>
                          <p className="mt-5 text-eyebrow font-semibold uppercase text-accent">
                            {service.priceLabel}
                          </p>
                          <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-accent">
                            {copy.cardLinkLabel}
                            <CardArrow />
                          </span>
                        </Link>
                      </TiltCard>
                    </Reveal>
                  ))}
                </ul>
              </Container>
            </Section>
            {index === 1 ? <ServicesInterlude /> : null}
          </Fragment>
        );
      })}

      <FinalCta />
    </main>
  );
}
