import { AccentHeading } from "@/components/ui/accent-heading";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteCopy } from "@/content/site";

function HeroArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] overflow-hidden opacity-70 lg:block"
    >
      <div className="absolute right-[-10%] top-[6%] h-[62%] w-[62%] rounded-full bg-sage-300/[0.06] blur-3xl" />
      <svg
        className="absolute right-[-14%] top-[2%] h-[96%] w-auto text-green-900"
        viewBox="0 0 807 752"
        fill="currentColor"
      >
        <path d="M0 0h200.8L0 200.8V0Z" />
        <path d="M0 275.1 275.1 0h200.8L0 475.9v-200.8Z" />
        <path d="M0 551.3 551.3 0h200.8L0 752V551.3Z" />
        <path d="M0 752v-64.7L687.3 0h119.7L119.7 752H0Z" />
        <path d="M195.5 752 807 140.5v120.7L316.2 752H195.5Z" />
        <path d="M416.8 752 807 361.8v121.4L538.2 752H416.8Z" />
      </svg>
      <svg
        className="absolute right-[8%] top-[18%] h-[72%] w-auto text-green-800/80"
        viewBox="0 0 807 752"
        fill="currentColor"
      >
        <path d="M0 0h140.6L0 140.6V0Z" />
        <path d="M0 192.6 192.6 0h140.6L0 333.2V192.6Z" />
        <path d="M0 385.9 385.9 0h140.6L0 526.5V385.9Z" />
        <path d="M0 579.2 579.2 0h140.6L119.7 752H0V579.2Z" />
        <path d="M316.2 752 807 261.2v120.7L436.9 752H316.2Z" />
        <path d="M537.5 752 807 482.5v121.4L658.9 752H537.5Z" />
      </svg>
      <svg
        className="absolute right-[12%] top-[12%] h-[78%] w-[58%] text-sage-300"
        viewBox="0 0 520 620"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1"
      >
        <path d="M20 600 500 120" />
        <path d="M20 480 380 120" />
        <path d="M20 360 260 120" />
        <path d="M140 600 500 240" />
        <path d="M260 600 500 360" />
        <path d="M380 600 500 480" />
      </svg>
    </div>
  );
}

function StatCard() {
  const { stat } = siteCopy.home.hero;

  return (
    <div className="w-full max-w-[22rem] rounded-3xl border border-cream-100/[0.12] bg-green-950/60 p-6 shadow-[0_30px_80px_rgba(7,16,11,0.35)] lg:ml-auto">
      <svg
        aria-hidden="true"
        className="h-16 w-full text-sage-300"
        viewBox="0 0 280 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 52 44 44 78 50 112 30 148 36 184 18 220 24 276 6" />
      </svg>
      <p className="mt-6 text-h3 font-medium text-cream-100">{stat.figure}</p>
      <p className="mt-2 text-sm text-sage-300">{stat.label}</p>
      <p className="mt-4 text-xs uppercase tracking-[0.14em] text-cream-100/60">{stat.caption}</p>
    </div>
  );
}

export function Hero() {
  const { hero } = siteCopy.home;

  return (
    <section className="relative overflow-hidden border-b border-cream-100/[0.12] bg-ink-950 pb-20 pt-40 lg:pb-32 lg:pt-48">
      <HeroArt />
      <Container className="relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div className="max-w-[46rem]">
            <p className="text-eyebrow font-medium uppercase text-sage-300">{hero.eyebrow}</p>
            <AccentHeading
              copy={hero.heading}
              level={1}
              className="mt-6 max-w-[16ch] lg:max-w-[13ch]"
            />
            <p className="mt-8 max-w-[54ch] text-body text-cream-100/75">{hero.sub}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact">{hero.primaryCta}</Button>
              <Button href="/approach" variant="secondary">
                {hero.secondaryCta}
              </Button>
            </div>
          </div>
          <div className="lg:pb-4">
            <StatCard />
          </div>
        </div>
      </Container>
    </section>
  );
}
