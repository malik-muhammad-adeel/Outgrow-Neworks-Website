import { STAGGER } from "@/components/motion/config";
import { Reveal } from "@/components/motion/reveal";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { Tabs } from "@/components/ui/tabs";
import {
  whiteLabelCopy,
  type WhiteLabelCapability,
} from "@/content/white-label";
import { createPageMetadata } from "@/lib/seo";

const copy = whiteLabelCopy;

export const metadata = createPageMetadata("/white-label", copy.seo);

function CapabilityPanel({ capability }: { capability: WhiteLabelCapability }) {
  return (
    <div className="grid gap-8 rounded-3xl border border-border bg-surface p-6 lg:grid-cols-[1fr_1.2fr] lg:p-8">
      <div>
        <h3 className="font-serif text-h3 text-primary">{capability.heading}</h3>
        <p className="mt-3 text-sm leading-relaxed text-primary/72">{capability.body}</p>
      </div>
      <ul className="grid content-start gap-3 sm:grid-cols-2">
        {capability.items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-primary/78">
            <svg
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 10.5l4 4 8-9" />
            </svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function WhiteLabelPage() {
  const capabilityTabs = copy.capabilities.items.map((capability) => ({
    id: capability.id,
    label: capability.label,
    content: <CapabilityPanel capability={capability} />,
  }));

  return (
    <main id="main-content" className="min-h-dvh">
      <Section className="pt-40 lg:pt-48">
        <Container>
          <Reveal>
            <p className="text-eyebrow font-medium uppercase text-[#9EC2F0]">{copy.eyebrow}</p>
            <PageHeading copy={copy.h1} className="mt-5" />
            <p className="mt-8 max-w-[62ch] text-body text-white/76">{copy.intro}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={copy.primaryCtaHref}>{copy.primaryCtaLabel}</Button>
              <Button href={copy.secondaryCtaHref} variant="secondary">
                {copy.secondaryCtaLabel}
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section variant="cream" labelledBy="model-title">
        <Container>
          <Reveal className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-accent">{copy.model.eyebrow}</p>
            <AccentHeading id="model-title" copy={copy.model.heading} tone="cream" className="mt-5" />
            <p className="mt-5 max-w-[60ch] text-body text-primary/78">{copy.model.body}</p>
          </Reveal>
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {copy.model.items.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * STAGGER}
                className="rounded-3xl border border-border bg-surface p-6 lg:p-7"
              >
                <span className="text-eyebrow font-medium text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-serif text-h3 text-primary">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/72">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section variant="cream-alt" labelledBy="benefits-title">
        <Container>
          <Reveal className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-accent">{copy.benefits.eyebrow}</p>
            <AccentHeading
              id="benefits-title"
              copy={copy.benefits.heading}
              tone="cream"
              className="mt-5"
            />
            <p className="mt-5 max-w-[60ch] text-body text-primary/78">{copy.benefits.body}</p>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {copy.benefits.items.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * STAGGER}
                className="rounded-3xl border border-border bg-surface p-6 lg:p-7"
              >
                <h3 className="font-serif text-h3 text-primary">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/72">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section variant="cream" labelledBy="capabilities-title">
        <Container>
          <Reveal className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-accent">
              {copy.capabilities.eyebrow}
            </p>
            <AccentHeading
              id="capabilities-title"
              copy={copy.capabilities.heading}
              tone="cream"
              className="mt-5"
            />
            <p className="mt-5 max-w-[60ch] text-body text-primary/78">{copy.capabilities.body}</p>
          </Reveal>
          <Tabs
            label={copy.capabilities.tabLabel}
            items={capabilityTabs}
            className="mt-10"
          />
        </Container>
      </Section>

      <Section variant="dark" labelledBy="process-title">
        <Container>
          <Reveal className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-[#9EC2F0]">{copy.process.eyebrow}</p>
            <AccentHeading id="process-title" copy={copy.process.heading} className="mt-5" />
            <p className="mt-5 max-w-[56ch] text-body text-white/76">{copy.process.body}</p>
          </Reveal>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {copy.process.steps.map((step, index) => (
              <Reveal as="li" key={step.number} delay={index * STAGGER}>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#9EC2F0]/50 bg-primary text-sm font-medium text-[#9EC2F0]">
                  {step.number}
                </span>
                <h3 className="mt-5 font-serif text-[1.35rem] text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/72">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section variant="cream" labelledBy="partnership-title">
        <Container>
          <Reveal className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-accent">
              {copy.partnership.eyebrow}
            </p>
            <AccentHeading
              id="partnership-title"
              copy={copy.partnership.heading}
              tone="cream"
              className="mt-5"
            />
            <p className="mt-5 max-w-[60ch] text-body text-primary/78">{copy.partnership.body}</p>
            <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-primary/70">
              {copy.partnership.note}
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {copy.partnership.models.map((model, index) => (
              <Reveal
                as="li"
                key={model.name}
                delay={index * STAGGER}
                className="flex flex-col rounded-3xl border border-border bg-surface p-6 lg:p-8"
              >
                <p className="text-eyebrow font-semibold uppercase text-accent">{model.priceLabel}</p>
                <h3 className="mt-4 font-serif text-h3 text-primary">{model.name}</h3>
                <p className="mt-3 text-body text-primary/78">{model.body}</p>
                <ul className="mt-6 space-y-3">
                  {model.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-primary/78">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10">
            <Button href={copy.partnership.ctaHref}>{copy.partnership.ctaLabel}</Button>
          </Reveal>
        </Container>
      </Section>

      <FaqSection
        id="white-label-faq"
        variant="cream-alt"
        eyebrow={copy.faqs.eyebrow}
        heading={copy.faqs.heading}
        items={copy.faqs.items}
      />

      <FinalCta />
    </main>
  );
}
