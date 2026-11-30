import { DrawPath } from "@/components/motion/draw-path";
import { Reveal } from "@/components/motion/reveal";
import { STAGGER } from "@/components/motion/config";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";

export function Approach() {
  const { approach } = siteCopy.home;

  return (
    <Section variant="dark" labelledBy="approach-title">
      <Container>
        <Reveal className="max-w-[46rem]">
          <p className="text-eyebrow font-medium uppercase text-sage-300">{approach.eyebrow}</p>
          <AccentHeading
            id="approach-title"
            copy={approach.heading}
            className="mt-5 max-w-[24ch]"
          />
        </Reveal>

        <div className="relative mt-14 grid gap-12 md:grid-cols-4 md:gap-6">
          <DrawPath
            className="absolute left-5 top-5 h-[calc(100%-2.5rem)] w-px text-cream-100/[0.12] md:hidden"
            viewBox="0 0 2 1000"
            d="M1 0V1000"
            preserveAspectRatio="none"
          />
          <DrawPath
            className="absolute left-5 top-5 hidden h-px w-[calc(100%-2.5rem)] text-cream-100/[0.12] md:block"
            viewBox="0 0 1000 2"
            d="M0 1H1000"
            preserveAspectRatio="none"
          />
          {approach.steps.map((step, index) => (
            <Reveal key={step.number} className="relative" delay={index * STAGGER}>
              <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-sage-300/50 bg-ink-950 text-sm font-medium text-sage-300">
                {step.number}
              </span>
              <h3 className="mt-6 font-serif text-h3 text-cream-100">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-100/70">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
