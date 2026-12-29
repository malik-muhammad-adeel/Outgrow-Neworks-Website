import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { FaqSection } from "@/components/sections/faq-section";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";

const copy = siteCopy.pages.contact;

export const metadata = createPageMetadata("/contact", copy.seo);

export default function ContactPage() {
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

      <Section
        variant="cream"
        id="contact-form"
        labelledBy="contact-form-title"
        className="scroll-mt-[calc(var(--header-height)+1rem)]"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <Reveal>
              <h2
                id="contact-form-title"
                className="font-serif text-h2 text-primary"
              >
                {copy.formTitle}
              </h2>
              <p className="mt-5 max-w-[46ch] text-body text-primary/78">{copy.formBody}</p>

              <div className="mt-8 rounded-3xl border border-border bg-surface p-6 lg:p-7">
                <h3 className="font-serif text-h3 text-primary">{copy.direct.heading}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/72">{copy.direct.body}</p>
                <a
                  href={`mailto:${copy.direct.email}`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-hover"
                >
                  {copy.direct.email}
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 10h12M11 5l5 5-5 5" />
                  </svg>
                </a>
              </div>

              <div className="mt-9">
                <h3 className="text-eyebrow font-semibold uppercase text-accent">
                  {copy.next.heading}
                </h3>
                <ol className="mt-5 space-y-5">
                  {copy.next.steps.map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-xs font-semibold text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-primary">{step.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-primary/72">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-10">
                <h3 className="font-serif text-h3 text-primary">{copy.formCardTitle}</h3>
                <p className="mt-2 text-sm text-primary/70">{copy.requiredNote}</p>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <FaqSection
        id="contact-faq"
        variant="cream-alt"
        eyebrow={copy.faqs.eyebrow}
        heading={copy.faqs.heading}
        items={copy.faqs.items}
      />

      <Section variant="dark" labelledBy="contact-cta-title">
        <Container>
          <Reveal className="flex flex-col items-start lg:items-center lg:text-center">
            <AccentHeading
              id="contact-cta-title"
              copy={copy.cta.heading}
              className="max-w-[26ch] lg:mx-auto"
            />
            <p className="mt-6 max-w-[58ch] text-body text-white/76">{copy.cta.body}</p>
            <div className="mt-10">
              <Button href={copy.cta.ctaHref}>{copy.cta.ctaLabel}</Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
