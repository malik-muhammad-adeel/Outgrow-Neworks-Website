import Link from 'next/link';
import { EngineLaunch } from '@/components/engine/engine-launch';
import { Suspense } from "react";
import { FaqSection } from "@/components/sections/faq-section";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { Approach } from "@/components/sections/approach";
import { Audience } from "@/components/sections/audience";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { Philosophy } from "@/components/sections/philosophy";
import { PlatformStrip } from "@/components/sections/platform-strip";
import { PortfolioShelf } from "@/components/sections/portfolio-shelf";
import { ServicesOverview } from "@/components/sections/services-overview";
import { SpeedSection } from "@/components/sections/speed-section";
import { Testimonials } from "@/components/sections/testimonials";
import { TextLink } from "@/components/ui/text-link";
import { siteCopy } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/", siteCopy.global.seo);

export default function Home() {
  return (
    <main id="main-content" className="home-page min-h-dvh">
      <Hero />
      <div className="bg-primary px-6 py-8 text-center text-white"><EngineLaunch className="home" /></div>
      <PlatformStrip />
      <Philosophy />
      <Suspense><ServicesOverview /></Suspense>
      <Suspense><SpeedSection /></Suspense>
      <Suspense><Approach /></Suspense>
      <Audience />
      <Suspense><PricingPreview /></Suspense>
      <Suspense><PortfolioShelf /></Suspense>
      <Testimonials />
      <FaqSection
        id="home-faq"
        variant="cream"
        eyebrow={siteCopy.home.faq.eyebrow}
        heading={siteCopy.home.faq.heading}
        items={siteCopy.home.faq.items}
      >
        <TextLink href={siteCopy.home.faq.linkHref} tone="cream">
          {siteCopy.home.faq.linkLabel}
        </TextLink>
      </FaqSection>
      <section className="bg-background px-6 py-16 text-primary"><div className="mx-auto max-w-6xl"><h2 className="font-serif text-h2">Make your next decision clearer.</h2><p className="mt-5 max-w-[60ch] text-body">Build a conversation agenda, explore service fit, and inspect existing project work.</p><Link href="/explore" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary px-6 py-3 text-white">Explore five practical tools</Link></div></section>
      <FinalCta />
    </main>
  );
}
