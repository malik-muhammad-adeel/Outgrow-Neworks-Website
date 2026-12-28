import { STAGGER } from "@/components/motion/config";
import { Reveal } from "@/components/motion/reveal";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { demoTestimonials } from "@/content/demo";
import { siteCopy } from "@/content/site";

export function Testimonials() {
  const { testimonials } = siteCopy.home;

  return (
    <Section variant="dark" labelledBy="testimonials-title">
      <Container>
        <Reveal className="max-w-[44rem]">
          <p className="text-eyebrow font-medium uppercase text-[#9EC2F0]">{testimonials.eyebrow}</p>
          <AccentHeading
            id="testimonials-title"
            copy={testimonials.heading}
            className="mt-5 max-w-[26ch]"
          />
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {demoTestimonials.map((item, index) => (
            <Reveal
              as="li"
              key={item.name}
              delay={index * STAGGER}
              className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-6 lg:p-7"
            >
              <blockquote className="text-body leading-relaxed text-white/85">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <footer className="mt-6 border-t border-white/10 pt-5">
                <p className="text-sm font-semibold text-white">{item.name}</p>
                <p className="mt-1 text-sm text-white/65">{item.role}</p>
              </footer>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
