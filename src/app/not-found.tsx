import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { SiteChrome } from "@/components/layout/site-chrome";
import { siteCopy } from "@/content/site";

const copy = siteCopy.pages.notFound;

export const metadata: Metadata = {
  title: copy.seo.title,
  description: copy.seo.description,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <SiteChrome>
      <main id="main-content" className="min-h-dvh">
        <Section className="pt-16 lg:pt-48">
          <Container>
            <Reveal className="max-w-[52rem]">
              <p className="text-eyebrow font-medium uppercase text-[#9EC2F0]">{copy.eyebrow}</p>
              <PageHeading copy={copy.h1} className="mt-5" />
              <p className="mt-8 max-w-[58ch] text-body text-white/76">{copy.body}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href={copy.primaryCta.href}>{copy.primaryCta.label}</Button>
                <Button href={copy.secondaryCta.href} variant="secondary">
                  {copy.secondaryCta.label}
                </Button>
              </div>
            </Reveal>
          </Container>
        </Section>

        <Section variant="cream" labelledBy="not-found-links-title">
          <Container>
            <Reveal className="max-w-[44rem]">
              <p className="text-eyebrow font-semibold uppercase text-accent">
                {copy.links.eyebrow}
              </p>
              <AccentHeading
                id="not-found-links-title"
                copy={copy.links.heading}
                tone="cream"
                className="mt-4"
              />
            </Reveal>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {copy.links.items.map((item, index) => (
                <Reveal as="li" key={item.href} delay={index * 0.06}>
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 hover:bg-background"
                  >
                    <span className="flex items-center justify-between gap-4">
                      <span className="font-serif text-h3 text-primary">{item.title}</span>
                      <svg
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 10h12M11 5l5 5-5 5" />
                      </svg>
                    </span>
                    <span className="mt-3 text-sm leading-relaxed text-primary/72">{item.body}</span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>
      </main>
    </SiteChrome>
  );
}
