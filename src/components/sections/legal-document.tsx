import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import type { LegalDocumentCopy } from "@/content/legal";

export function LegalDocument({ copy }: { copy: LegalDocumentCopy }) {
  const hasSections = copy.sections.length > 0;

  return (
    <>
      <Section className="pt-40 lg:pt-48">
        <Container>
          <Reveal className="max-w-[52rem]">
            <PageHeading copy={copy.h1} />
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#9EC2F0]/30 bg-white/5 px-4 py-2 text-eyebrow font-medium uppercase text-[#9EC2F0]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#9EC2F0]" />
              {copy.statusLabel}: {copy.status}
            </p>
            <p className="mt-8 max-w-[62ch] text-body text-white/76">{copy.intro}</p>
          </Reveal>
        </Container>
      </Section>

      <Section variant="cream" labelledBy={hasSections ? undefined : "legal-notice-title"}>
        <Container>
          {hasSections ? (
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
                        className="inline-flex min-h-11 items-center py-2 text-left text-sm text-primary/70 hover:text-primary"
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
          ) : (
            <Reveal className="max-w-[46rem] rounded-3xl border border-border bg-surface p-6 sm:p-10">
              <p className="text-eyebrow font-semibold uppercase text-accent">
                {copy.notice.eyebrow}
              </p>
              <h2
                id="legal-notice-title"
                className="mt-4 font-serif text-h2 text-primary"
              >
                {copy.notice.heading}
              </h2>
              <div className="mt-6 space-y-4">
                {copy.notice.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="max-w-[68ch] text-body text-primary/78">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-8">
                <Button href={copy.notice.ctaHref}>{copy.notice.ctaLabel}</Button>
              </div>
              <p className="mt-6 text-sm text-primary/65">{copy.notice.footnote}</p>
            </Reveal>
          )}
        </Container>
      </Section>
    </>
  );
}
