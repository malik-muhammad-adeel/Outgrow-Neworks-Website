import Link from "next/link";
import { Fragment } from "react";
import { Reveal } from "@/components/motion/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";

const copy = siteCopy.pages.services;

export const metadata = createPageMetadata("/services", copy.seo);

function slug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function anchorId(title: string) {
  return `offering-${slug(title)}`;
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
            <p className="mt-5 max-w-[60ch] text-body text-cream-100/75">{copy.interlude.body}</p>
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
            <PageHeading copy={copy.h1} />
            <p className="mt-8 max-w-[62ch] text-body text-cream-100/75">{copy.intro}</p>
          </Reveal>
        </Container>
      </Section>

      <Section variant="cream" labelledBy="services-index-title">
        <Container>
          <Reveal>
            <p className="text-eyebrow font-medium uppercase text-green-900">
              {copy.index.eyebrow}
            </p>
            <AccentHeading
              id="services-index-title"
              copy={copy.index.heading}
              tone="cream"
              className="mt-5 max-w-[30ch]"
            />
          </Reveal>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {copy.offerings.map((offering, index) => (
              <li key={offering.title}>
                <Link
                  href={`#${anchorId(offering.title)}`}
                  className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-green-950/[0.12] bg-cream-200/50 px-5 py-4 transition-colors hover:border-green-950/30 hover:bg-cream-200"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="text-eyebrow font-medium text-green-900/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-green-950">{offering.title}</span>
                  </span>
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-green-900/70 transition-transform duration-200 group-hover:translate-y-0.5"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10 4v12M5 11l5 5 5-5" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <nav
        aria-label="Services on this page"
        className="sticky top-20 z-30 border-y border-green-950/[0.12] bg-cream-100/95 backdrop-blur"
      >
        <Container>
          <ul className="flex gap-6 overflow-x-auto py-1.5">
            {copy.offerings.map((offering) => (
              <li key={offering.title} className="shrink-0">
                <Link
                  href={`#${anchorId(offering.title)}`}
                  className="inline-flex items-center whitespace-nowrap py-1.5 text-sm text-green-950/70 hover:text-green-950"
                >
                  {offering.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {copy.offerings.map((offering, index) => {
        const id = anchorId(offering.title);
        const titleId = `${id}-title`;
        const variant = index % 2 === 0 ? "cream" : "cream-alt";

        return (
          <Fragment key={offering.title}>
            <Section id={id} variant={variant} labelledBy={titleId} className="scroll-mt-32">
              <Container>
                <Reveal>
                  <AccentHeading
                    id={titleId}
                    copy={{ before: offering.title }}
                    tone="cream"
                    className="max-w-[32ch]"
                  />
                  <dl className="mt-10 grid gap-8 lg:grid-cols-3">
                    <div>
                      <dt className="text-eyebrow font-medium uppercase text-green-900">
                        {copy.labels.whatItIs}
                      </dt>
                      <dd className="mt-3 text-sm leading-relaxed text-green-950/80">
                        {offering.whatItIs}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-eyebrow font-medium uppercase text-green-900">
                        {copy.labels.bestFor}
                      </dt>
                      <dd className="mt-3 text-sm leading-relaxed text-green-950/80">
                        {offering.bestFor}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-eyebrow font-medium uppercase text-green-900">
                        {copy.labels.whatWeManage}
                      </dt>
                      <dd className="mt-3 text-sm leading-relaxed text-green-950/80">
                        {offering.whatWeManage}
                      </dd>
                    </div>
                  </dl>
                </Reveal>
              </Container>
            </Section>
            {index === 3 ? <ServicesInterlude /> : null}
          </Fragment>
        );
      })}

      <FinalCta />
    </main>
  );
}
