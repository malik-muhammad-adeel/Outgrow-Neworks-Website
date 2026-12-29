import { STAGGER } from "@/components/motion/config";
import { Reveal } from "@/components/motion/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { siteCopy } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";

const copy = siteCopy.pages.about;
const processSteps = siteCopy.home.approach.steps;

export const metadata = createPageMetadata("/about", copy.seo);

export default function AboutPage() {
  return (
    <main id="main-content" className="min-h-dvh">
      <Section className="pt-40 lg:pt-48">
        <Container>
          <Reveal className="max-w-[52rem]">
            <p className="text-eyebrow font-medium uppercase text-[#9EC2F0]">{copy.eyebrow}</p>
            <PageHeading copy={copy.h1} className="mt-5" />
            <p className="mt-8 max-w-[60ch] text-body text-white/76">{copy.intro}</p>
          </Reveal>
        </Container>
      </Section>

      <Section variant="cream" labelledBy="principles-title">
        <Container>
          <Reveal className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-accent">
              {copy.principles.eyebrow}
            </p>
            <AccentHeading
              id="principles-title"
              copy={copy.principles.heading}
              tone="cream"
              className="mt-5"
            />
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-6">
            {copy.principles.items.map((principle, index) => (
              <Reveal
                key={principle.title}
                as="li"
                className="rounded-3xl border border-border bg-surface p-6 lg:p-8"
                delay={index * STAGGER}
              >
                <span className="text-eyebrow font-medium text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-serif text-h3 text-primary">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/72">{principle.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section variant="cream-alt" labelledBy="about-process-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <Reveal className="lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:self-start">
              <p className="text-eyebrow font-medium uppercase text-accent">
                {copy.process.eyebrow}
              </p>
              <AccentHeading
                id="about-process-title"
                copy={copy.process.heading}
                tone="cream"
                className="mt-5"
              />
              <p className="mt-5 max-w-[48ch] text-body text-primary/78">{copy.process.body}</p>
              <div className="mt-7">
                <TextLink href={copy.process.linkHref} tone="cream">
                  {copy.process.linkLabel}
                </TextLink>
              </div>
            </Reveal>

            <ol className="grid gap-4 sm:grid-cols-2">
              {processSteps.map((step, index) => (
                <Reveal
                  key={step.number}
                  as="li"
                  delay={index * STAGGER}
                  className="rounded-3xl border border-border bg-background p-6 lg:p-7"
                >
                  <p className="text-eyebrow font-medium text-accent">{step.number}</p>
                  <h3 className="mt-5 font-serif text-h3 text-primary">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary/72">{step.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <FinalCta />
    </main>
  );
}
