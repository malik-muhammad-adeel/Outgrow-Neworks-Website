import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { siteCopy } from "@/content/site";

export function PlatformStrip() {
  const { platforms } = siteCopy.home;

  return (
    <section className="border-b border-white/10 bg-primary py-8">
      <Container>
        <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <p className="text-eyebrow font-medium uppercase text-white/70">{platforms.label}</p>
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {platforms.names.map((name, index) => (
              <li key={name} className="flex items-center gap-3 text-sm text-white/85">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-[#9EC2F0]/60">
                    Â·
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

