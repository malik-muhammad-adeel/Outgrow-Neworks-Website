import { Reveal } from "@/components/motion/reveal";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { siteCopy } from "@/content/site";

export function ServicesOverview() {
  const { services } = siteCopy.home;

  return (
    <Section variant="cream-alt" labelledBy="services-title">
      <Container>
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-green-900">{services.eyebrow}</p>
            <AccentHeading
              id="services-title"
              copy={services.heading}
              tone="cream"
              className="mt-5"
            />
          </div>
          <TextLink href={services.linkHref} tone="cream">
            {services.linkLabel}
          </TextLink>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.cards.map((card, index) => (
            <Reveal
              as="li"
              key={card.title}
              className="rounded-3xl border border-green-950/[0.12] bg-cream-100 p-6 lg:p-7"
              delay={0.08}
            >
              <p className="text-eyebrow font-medium text-green-900/70">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-6 font-serif text-h3 text-green-950">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-green-950/75">{card.body}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
