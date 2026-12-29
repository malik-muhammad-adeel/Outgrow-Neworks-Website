"use client";

import Link from "next/link";
import { STAGGER } from "@/components/motion/config";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Tabs } from "@/components/ui/tabs";
import { TextLink } from "@/components/ui/text-link";
import { packagesPageCopy, type PackageCopy } from "@/content/packages";
import { siteCopy } from "@/content/site";

const copy = siteCopy.home.pricing;
const packages = packagesPageCopy;

function priceLabel(pkg: PackageCopy) {
  if (!pkg.priceFrom) return packages.priceFallback;
  return `${pkg.priceFrom}${pkg.priceMonthly ? packages.priceSuffix.monthly : packages.priceSuffix.oneTime}`;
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

export function PricingPreview() {
  const tabs = packages.groups.map((group) => ({
    id: group.tab.toLowerCase(),
    label: group.tab,
    content: (
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {group.packages.map((pkg, index) => (
          <Reveal as="li" key={pkg.name} delay={index * STAGGER} className="h-full">
            <TiltCard className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 lg:p-7">
              <h3 className="text-eyebrow font-semibold uppercase text-accent">{pkg.name}</h3>
              <CountUp
                value={priceLabel(pkg)}
                className={`mt-3 font-serif text-primary ${pkg.priceFrom ? "text-3xl" : "text-2xl"}`}
              />
              <ul className="mt-5 space-y-2.5">
                {pkg.features.slice(0, 3).map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-relaxed text-primary/78">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <Link
                  href={`/packages#packages-${group.tab.toLowerCase()}`}
                  className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  {copy.cardLinkLabel}
                  <CardArrow />
                </Link>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </ul>
    ),
  }));

  return (
    <Section variant="cream" labelledBy="pricing-preview-title">
      <Container>
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-accent">{copy.eyebrow}</p>
            <AccentHeading
              id="pricing-preview-title"
              copy={copy.heading}
              tone="cream"
              className="mt-5"
            />
            <p className="mt-5 max-w-[56ch] text-body text-primary/78">{copy.body}</p>
          </div>
          <TextLink href={copy.linkHref} tone="cream">
            {copy.linkLabel}
          </TextLink>
        </Reveal>

        <div className="mt-10">
          <Tabs label={copy.tabLabel} items={tabs} />
        </div>
      </Container>
    </Section>
  );
}
