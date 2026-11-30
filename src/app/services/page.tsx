import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";

const copy = siteCopy.pages.services;

export const metadata: Metadata = {
  title: copy.seo.title,
  description: copy.seo.description,
};

function slug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default function ServicesPage() {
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

      {copy.offerings.map((offering, index) => {
        const id = `offering-${slug(offering.title)}`;
        const variant = index % 2 === 0 ? "cream" : "cream-alt";

        return (
          <Section key={offering.title} variant={variant} labelledBy={id}>
            <Container>
              <Reveal>
                <AccentHeading
                  id={id}
                  copy={{ before: offering.title }}
                  tone="cream"
                  className="max-w-[32ch]"
                />
                <dl className="mt-10 grid gap-8 lg:grid-cols-3">
                  <div>
                    <dt className="text-eyebrow font-medium uppercase text-green-900">
                      {copy.labels.whatItIs}
                    </dt>
                    <dd className="mt-3 text-sm leading-relaxed text-green-950/80">
                      {offering.whatItIs}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-eyebrow font-medium uppercase text-green-900">
                      {copy.labels.bestFor}
                    </dt>
                    <dd className="mt-3 text-sm leading-relaxed text-green-950/80">
                      {offering.bestFor}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-eyebrow font-medium uppercase text-green-900">
                      {copy.labels.whatWeManage}
                    </dt>
                    <dd className="mt-3 text-sm leading-relaxed text-green-950/80">
                      {offering.whatWeManage}
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </Container>
          </Section>
        );
      })}

      <FinalCta />
    </main>
  );
}
