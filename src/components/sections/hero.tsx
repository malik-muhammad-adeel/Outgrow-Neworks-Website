import { CountUp } from "@/components/motion/count-up";
import { DrawPath } from "@/components/motion/draw-path";
import { HeroArt } from "@/components/motion/hero-art";
import { Reveal } from "@/components/motion/reveal";
import { WordReveal } from "@/components/motion/word-reveal";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteCopy } from "@/content/site";

function StatCard() {
  const { stat } = siteCopy.home.hero;

  return (
    <Reveal delay={0.2}>
      <div className="w-full max-w-[22rem] rounded-3xl border border-cream-100/[0.12] bg-green-950/60 p-6 shadow-[0_30px_80px_rgba(7,16,11,0.35)] lg:ml-auto">
        <DrawPath
          className="h-16 w-full text-sage-300"
          viewBox="0 0 280 64"
          d="M4 52 44 44 78 50 112 30 148 36 184 18 220 24 276 6"
          strokeWidth={2}
          delay={0.3}
        />
        <p className="mt-6 text-h3 font-medium text-cream-100">
          <CountUp value={stat.figure} />
        </p>
        <p className="mt-2 text-sm text-sage-300">{stat.label}</p>
        <p className="mt-4 text-xs uppercase tracking-[0.14em] text-cream-100/60">
          {stat.caption}
        </p>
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
            <StatCard />
          </div>
        </div>
      </Container>
    </section>
  );
}
