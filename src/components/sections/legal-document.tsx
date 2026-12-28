import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import type { LegalDocumentCopy } from "@/content/legal";

export function LegalDocument({ copy }: { copy: LegalDocumentCopy }) {
  return (
    <>
      <Section className="pt-40 lg:pt-48">
        <Container>
          <Reveal>
            <PageHeading copy={copy.h1} />
            <p className="mt-6 text-eyebrow font-medium uppercase text-[#9EC2F0]">
              {copy.updatedLabel}: {copy.updated}
            </p>
            <p className="mt-8 max-w-[62ch] text-body text-white/76">{copy.intro}</p>
          </Reveal>
        </Container>
      </Section>

      <Section variant="cream">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
            <nav
              aria-label={copy.tocLabel}
              className="lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:self-start"
            >
              <p className="text-eyebrow font-semibold uppercase text-accent">{copy.tocLabel}</p>
              <ol className="mt-4 space-y-1 border-l border-border pl-4">
                {copy.sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="inline-flex min-h-9 items-center py-1 text-left text-sm text-primary/70 hover:text-primary"
                    >
                      <span className="mr-2 text-xs text-text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="space-y-10">
              {copy.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-title`}
                  className="scroll-mt-[calc(var(--header-height)+2rem)]"
                >
                  <Reveal>
                    <h2 id={`${section.id}-title`} className="font-serif text-h3 text-primary">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="max-w-[72ch] text-body text-primary/78">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </Reveal>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
