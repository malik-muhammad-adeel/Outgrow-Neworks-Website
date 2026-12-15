import { HeroArt } from "@/components/motion/hero-art";
import { Reveal } from "@/components/motion/reveal";
import { WordReveal } from "@/components/motion/word-reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteCopy } from "@/content/site";

function ReportingPanel() {
  const { panel } = siteCopy.home.hero;

  return (
    <Reveal delay={0.2}>
      <div className="w-full max-w-[22rem] rounded-3xl border border-cream-100/[0.12] bg-green-950/60 p-6 shadow-[0_30px_80px_rgba(7,16,11,0.35)] lg:ml-auto">
        <p className="text-eyebrow font-medium uppercase text-sage-300">{panel.label}</p>
        <ul className="mt-5">
          {panel.items.map((item, index) => (
            <li
              key={item.title}
              className={`border-cream-100/[0.12] py-4 ${index > 0 ? "border-t" : "pt-0"} ${
                index === panel.items.length - 1 ? "pb-0" : ""
              }`}
            >
              <p className="font-serif text-h3 text-cream-100">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-cream-100/75">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export function Hero() {
  const { hero } = siteCopy.home;

  return (
    <section className="relative overflow-hidden border-b border-cream-100/[0.12] bg-ink-950 pb-20 pt-40 lg:pb-32 lg:pt-48">
      <HeroArt />
      <Container className="relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <Reveal className="max-w-[46rem]">
            <p className="text-eyebrow font-medium uppercase text-sage-300">{hero.eyebrow}</p>
            <WordReveal
              copy={hero.heading}
              className="mt-6 max-w-[16ch] lg:max-w-[13ch]"
            />
            <p className="mt-8 max-w-[54ch] text-body text-cream-100/75">{hero.sub}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact">{hero.primaryCta}</Button>
              <Button href="/approach" variant="secondary">
                {hero.secondaryCta}
              </Button>
            </div>
          </Reveal>
          <div className="lg:pb-4">
            <ReportingPanel />
          </div>
        </div>
      </Container>
    </section>
  );
}
