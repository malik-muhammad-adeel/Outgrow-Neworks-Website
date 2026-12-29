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
      <FinalCta />
    </main>
  );
}
