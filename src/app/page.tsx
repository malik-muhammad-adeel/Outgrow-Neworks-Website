import { Approach } from "@/components/sections/approach";
import { Audience } from "@/components/sections/audience";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { Philosophy } from "@/components/sections/philosophy";
import { PlatformStrip } from "@/components/sections/platform-strip";
import { ServicesOverview } from "@/components/sections/services-overview";
import { siteCopy } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/", siteCopy.global.seo);

export default function Home() {
  return (
    <main id="main-content" className="min-h-dvh">
      <Hero />
      <PlatformStrip />
      <Philosophy />
      <ServicesOverview />
      <Approach />
      <Audience />
      <FinalCta />
    </main>
  );
}
