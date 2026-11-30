import { Reveal } from "@/components/motion/reveal";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";

export function FinalCta() {
  const { finalCta } = siteCopy.home;

  return (
    <Section variant="dark" labelledBy="final-cta-title">
      <Container>
        <Reveal className="flex flex-col items-start lg:items-center lg:text-center">
          <AccentHeading
            id="final-cta-title"
            copy={finalCta.heading}
            className="max-w-[26ch] lg:mx-auto"
          />
          <p className="mt-6 max-w-[62ch] text-body text-cream-100/75">{finalCta.body}</p>
          <div className="mt-10">
            <Button href={finalCta.ctaHref}>{finalCta.ctaLabel}</Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
