import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { STAGGER } from "@/components/motion/config";
import { FinalCta } from "@/components/sections/final-cta";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";

const copy = siteCopy.pages.about;

export const metadata: Metadata = {
  title: copy.seo.title,
  description: copy.seo.description,
};

export default function AboutPage() {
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

      <Section variant="cream" labelledBy="story-title">
        <Container>
          <Reveal>
            <AccentHeading id="story-title" copy={{ before: "Our story" }} tone="cream" />
            <p className="mt-8 max-w-[68ch] text-body text-green-950/80">{copy.story}</p>
          </Reveal>
        </Container>
      </Section>

      <Section variant="cream-alt" labelledBy="principles-title">
        <Container>
          <Reveal>
            <AccentHeading id="principles-title" copy={copy.principles.heading} tone="cream" />
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {copy.principles.items.map((principle, index) => (
              <Reveal
                key={principle.title}
                as="li"
                className="rounded-3xl border border-green-950/[0.12] bg-cream-100 p-6 lg:p-7"
                delay={index * STAGGER}
              >
                <h3 className="font-serif text-h3 text-green-950">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-green-950/75">{principle.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section variant="cream" labelledBy="team-title">
        <Container>
          <Reveal>
            <AccentHeading id="team-title" copy={copy.team.heading} tone="cream" />
            <p className="mt-8 max-w-[68ch] text-body text-green-950/80">{copy.team.copy}</p>
          </Reveal>
        </Container>
      </Section>

      <FinalCta />
    </main>
  );
}
