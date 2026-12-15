import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { siteCopy } from "@/content/site";

export function PlatformStrip() {
  const { platforms } = siteCopy.home;

  return (
    <section className="border-b border-cream-100/[0.12] bg-ink-950 py-8">
      <Container>
        <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <p className="text-eyebrow font-medium uppercase text-cream-100/75">{platforms.label}</p>
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {platforms.names.map((name, index) => (
              <li key={name} className="flex items-center gap-3 text-sm text-cream-100/85">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-sage-300/60">
                    ·
                  </span>
                ) : null}
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
