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
      <div className="w-full max-w-[22rem] rounded-3xl border border-white/12 bg-[#0B1426]/72 p-6 shadow-[0_30px_80px_rgba(11,20,38,0.35)] backdrop-blur-md lg:ml-auto">
        <p className="text-eyebrow font-semibold uppercase text-[#9EC2F0]">{panel.label}</p>
        <ul className="mt-5">
          {panel.items.map((item, index) => (
            <li
              key={item.title}
              className={`border-white/12 py-4 ${index > 0 ? "border-t" : "pt-0"} ${
                index === panel.items.length - 1 ? "pb-0" : ""
              }`}
            >
              <p className="font-serif text-h3 text-white">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/72">{item.body}</p>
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
    <section className="relative overflow-hidden border-b border-white/10 bg-primary pb-20 pt-16 lg:pb-28 lg:pt-24">
      <HeroArt />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(16,29,53,0.92)_0%,rgba(16,29,53,0.72)_38%,rgba(16,29,53,0.35)_72%,rgba(16,29,53,0.2)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B1426] to-transparent" />
      <Container className="relative z-10">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal className="max-w-[48rem]">
            <p className="text-eyebrow font-semibold uppercase text-[#9EC2F0]">{hero.eyebrow}</p>
            <WordReveal
              copy={hero.heading}
              className="mt-6 max-w-[12ch] text-white sm:max-w-[14ch] [text-wrap:balance]"
            />
            <p className="mt-8 max-w-[54ch] text-base leading-7 text-white/78 sm:text-body">{hero.sub}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact">{hero.primaryCta}</Button>
              <Button href="/services" variant="secondary" tone="dark">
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



