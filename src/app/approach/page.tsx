import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { STAGGER } from "@/components/motion/config";
import { FinalCta } from "@/components/sections/final-cta";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";

const copy = siteCopy.pages.approach;

export const metadata: Metadata = {
  title: copy.seo.title,
  description: copy.seo.description,
};

export default function ApproachPage() {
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

      <Section variant="cream" labelledBy="process-title">
        <Container>
          <Reveal>
            <p className="text-eyebrow font-medium uppercase text-green-900">OUR APPROACH</p>
            <AccentHeading
              id="process-title"
              copy={{ before: "The process, step by step." }}
              tone="cream"
              className="mt-5 max-w-[28ch]"
            />
          </Reveal>
          <ol className="mt-12 grid gap-4 lg:grid-cols-2">
            {copy.steps.map((step, index) => (
              <Reveal
                key={step.number}
                as="li"
                className="rounded-3xl border border-green-950/[0.12] bg-cream-200/60 p-6 lg:p-8"
                delay={index * STAGGER}
              >
                <p className="text-eyebrow font-medium text-green-900/70">{step.number}</p>
                <h3 className="mt-6 font-serif text-h3 text-green-950">{step.title}</h3>
                <p className="mt-3 text-sm text-green-950/75">{step.body}</p>
                <p className="mt-4 text-sm leading-relaxed text-green-950/70">{step.details}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section variant="cream-alt" labelledBy="reporting-title">
        <Container>
          <Reveal>
            <p className="text-eyebrow font-medium uppercase text-green-900">
              {copy.reporting.eyebrow}
            </p>
            <AccentHeading
              id="reporting-title"
              copy={copy.reporting.heading}
              tone="cream"
              className="mt-5"
            />
            <p className="mt-4 text-sm text-green-950/70">{copy.reporting.note}</p>
          </Reveal>
          <dl className="mt-12 grid gap-4 sm:grid-cols-3">
            {copy.reporting.cadences.map((cadence, index) => (
              <Reveal
                key={cadence.title}
                className="rounded-3xl border border-green-950/[0.12] bg-cream-100 p-6"
                delay={index * STAGGER}
              >
                <dt className="font-serif text-h3 text-green-950">{cadence.title}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-green-950/75">{cadence.body}</dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </Section>

      <FinalCta />
    </main>
  );
}
