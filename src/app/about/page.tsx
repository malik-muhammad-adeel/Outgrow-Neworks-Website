import type { Metadata } from "next";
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
          <PageHeading copy={copy.h1} />
          <p className="mt-8 max-w-[62ch] text-body text-cream-100/75">{copy.intro}</p>
        </Container>
      </Section>

      <Section variant="cream" labelledBy="story-title">
        <Container>
          <AccentHeading id="story-title" copy={{ before: "Our story" }} tone="cream" />
          <p className="mt-8 max-w-[68ch] text-body text-green-950/80">{copy.story}</p>
        </Container>
      </Section>

      <Section variant="cream-alt" labelledBy="principles-title">
        <Container>
          <AccentHeading
            id="principles-title"
            copy={copy.principles.heading}
            tone="cream"
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {copy.principles.items.map((principle) => (
              <li
                key={principle.title}
                className="rounded-3xl border border-green-950/[0.12] bg-cream-100 p-6 lg:p-7"
              >
                <h3 className="font-serif text-h3 text-green-950">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-green-950/75">{principle.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section variant="cream" labelledBy="team-title">
        <Container>
          <AccentHeading id="team-title" copy={copy.team.heading} tone="cream" />
          <p className="mt-8 max-w-[68ch] text-body text-green-950/80">{copy.team.copy}</p>
        </Container>
      </Section>

      <FinalCta />
    </main>
  );
}
