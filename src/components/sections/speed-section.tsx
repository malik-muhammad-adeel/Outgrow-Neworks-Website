import { Reveal } from "@/components/motion/reveal";
import { SpeedIllustration } from "@/components/speed/speed-illustration";
import { SpeedTestForm } from "@/components/speed/speed-test-form";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";

export function SpeedSection() {
  const { speed } = siteCopy.home;

  return (
    <Section variant="cream" id="speed" labelledBy="speed-title">
      <Container>
        <Reveal className="max-w-[46rem]">
          <p className="text-eyebrow font-medium uppercase text-accent">{speed.eyebrow}</p>
          <AccentHeading
            id="speed-title"
            copy={speed.heading}
            tone="cream"
            className="mt-5"
          />
          <p className="mt-5 max-w-[56ch] text-body text-primary/78">{speed.body}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
          <Reveal className="min-w-0">
            <SpeedIllustration copy={speed.illustration} />
          </Reveal>
          <Reveal delay={0.08} className="min-w-0">
            <SpeedTestForm copy={speed.test} errors={speed.errors} />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
