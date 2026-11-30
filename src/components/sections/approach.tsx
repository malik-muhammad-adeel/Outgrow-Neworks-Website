import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";

export function Approach() {
  const { approach } = siteCopy.home;

  return (
    <Section variant="dark" labelledBy="approach-title">
      <Container>
        <div className="max-w-[46rem]">
          <p className="text-eyebrow font-medium uppercase text-sage-300">{approach.eyebrow}</p>
          <AccentHeading
            id="approach-title"
            copy={approach.heading}
            className="mt-5 max-w-[24ch]"
          />
        </div>

        <ol className="relative mt-14 grid gap-12 md:grid-cols-4 md:gap-6">
          <div
            aria-hidden="true"
            className="absolute left-5 top-5 h-[calc(100%-2.5rem)] w-px bg-cream-100/[0.12] md:left-5 md:top-5 md:h-px md:w-[calc(100%-2.5rem)]"
          />
          {approach.steps.map((step) => (
            <li key={step.number} className="relative">
              <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-sage-300/50 bg-ink-950 text-sm font-medium text-sage-300">
                {step.number}
              </span>
              <h3 className="mt-6 font-serif text-h3 text-cream-100">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-100/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
