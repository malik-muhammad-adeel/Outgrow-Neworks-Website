import { Reveal } from "@/components/motion/reveal";
import { STAGGER } from "@/components/motion/config";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";

export function Audience() {
  const { audience } = siteCopy.home;

  return (
    <Section variant="cream" labelledBy="audience-title">
      <Container>
        <Reveal className="max-w-[50rem]">
          <p className="text-eyebrow font-medium uppercase text-green-900">{audience.eyebrow}</p>
          <AccentHeading
            id="audience-title"
            copy={audience.heading}
            tone="cream"
            className="mt-5 max-w-[30ch]"
          />
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {audience.items.map((item, index) => (
            <Reveal
              key={item.title}
              as="li"
              className="rounded-3xl border border-green-950/[0.12] bg-cream-200/60 p-6 lg:p-7"
              delay={index * STAGGER}
            >
              <h3 className="font-serif text-h3 text-green-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-green-950/75">{item.body}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
