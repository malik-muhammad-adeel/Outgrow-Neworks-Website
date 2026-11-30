import { Reveal } from "@/components/motion/reveal";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { siteCopy } from "@/content/site";

export function Philosophy() {
  const { philosophy } = siteCopy.home;

  return (
    <Section variant="cream" labelledBy="philosophy-title">
      <Container>
        <Reveal className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
          <div>
            <p className="text-eyebrow font-medium uppercase text-green-900">{philosophy.eyebrow}</p>
            <AccentHeading
              id="philosophy-title"
              copy={philosophy.heading}
              tone="cream"
              className="mt-5 max-w-[22ch]"
            />
          </div>
          <div className="flex flex-col justify-end">
            <p className="max-w-[68ch] text-body text-green-950/80">{philosophy.body}</p>
            <div className="mt-8">
              <TextLink href={philosophy.linkHref} tone="cream">
                {philosophy.linkLabel}
              </TextLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
