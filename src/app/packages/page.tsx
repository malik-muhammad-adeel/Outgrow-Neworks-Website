import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { createPageMetadata } from "@/lib/seo";

function Tab({
  tab,
  tabLabel,
}: {
  tab: "Advertise" | "Build" | "Grow";
  tabLabel: string;
}) {
  // Inline package data for each tab
  const tabPackages = {
    Advertise: [
      {
        name: "Meta Ads",
        priceFrom: "$800",
        priceMonthly: true,
        features: [
          "Facebook and Instagram campaigns built around buyers",
          "Audience strategy and creative direction",
          "Monitoring and optimization of campaign performance",
          "Monthly reporting tied to business outcomes"
        ],
        bestFor: "Businesses with a clear customer profile",
        whatWeManage: "Audience strategy, creative direction, campaign structure"
      },
      {
        name: "Google Search",
        priceFrom: "$1000",
        priceMonthly: true,
        features: [
          "Search and display campaigns that capture demand",
          "Keyword and intent research, ads, landing alignment",
          "Tracking and optimization setup",
          "Monthly performance reporting"
        ],
        bestFor: "Businesses with buyers actively searching",
        whatWeManage: "Keyword and intent research, ads, landing alignment"
      },
      {
        name: "YouTube Ads",
        priceFrom: "$800",
        priceMonthly: true,
        features: [
          "Video campaigns that build trust before conversation",
          "Audience targeting and creative direction",
          "Campaign setup, tracking, and optimization",
          "Monthly performance reporting"
        ],
        bestFor: "Businesses with a story to explain",
        whatWeManage: "Audience targeting, creative direction, campaign setup"
      }
    ],
    Build: [
      {
        name: "Custom Websites",
        priceFrom: "$799",
        priceMonthly: false,
        features: [
          "Fast, custom-built sites made to convert",
          "Professional design and development from discovery to launch",
          "Full site build includes discovery, strategy, and implementation",
          "One-time setup fee"
        ],
        bestFor: "Businesses needing a professional online presence",
        whatWeManage: "Full site build from discovery to launch"
      },
      {
        name: "WordPress",
        priceFrom: "$749",
        priceMonthly: true,
        features: [
          "Flexible CMS and store builds on proven platforms",
          "Content management system setup and configuration",
          "Ongoing monthly management and updates",
          "Plugin and extension selection"
        ],
        bestFor: "Businesses needing a CMS-based website",
        whatWeManage: "CMS setup, content migration, and ongoing management"
      },
      {
        name: "iOS Android Apps",
        priceFrom: "$1749",
        priceMonthly: false,
        features: [
          "Mobile products designed for real use",
          "iOS or Android development from concept to store launch",
          "Full app build includes UI/UX, development, and testing",
          "One-time setup fee"
        ],
        bestFor: "Businesses needing iOS or Android mobile products",
        whatWeManage: "Full app build from concept to store launch"
      }
    ],
    Grow: [
      {
        name: "SEO AI Search",
        priceFrom: "$749",
        priceMonthly: true,
        features: [
          "Organic visibility across search and AI answers",
          "Keyword research and AI optimization",
          "Monthly monitoring and optimization",
          "Performance reporting in plain language"
        ],
        bestFor: "Businesses wanting visibility in search and AI answers",
        whatWeManage: "Keyword research, AI optimization, and ongoing monitoring"
      },
      {
        name: "Social Media Management",
        priceFrom: "",
        priceMonthly: true,
        features: [
          "Consistent social presence with a clear point of view",
          "Content calendar and posting schedule",
          "Community management and engagement",
          "Monthly performance reporting"
        ],
        bestFor: "Businesses wanting a consistent social media presence",
        whatWeManage: "Content calendar, posting, and community management"
      },
      {
        name: "2D Animation Motion",
        priceFrom: "",
        priceMonthly: false,
        features: [
          "Motion that explains, launches, and stands out",
          "Storyboard, animation production, and video delivery",
          "One-time delivery project"
        ],
        bestFor: "Businesses wanting expressive motion design",
        whatWeManage: "Storyboard, animation production, and ongoing motion updates"
      }
    ],
  }[tab];

  // Build list items separately to avoid JSX parsing issues
  const listItems = tabPackages.map((pkg) => (
    <li key={pkg.name} className="rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-primary/30">
      <p className="text-eyebrow font-medium uppercase text-accent/80">{pkg.name}</p>
      <p className="mt-2 text-lg font-medium">
        {pkg.priceFrom}{pkg.priceMonthly ? " / month" : pkg.priceFrom === "" ? " (Get a quote)" : ""}
      </p>
      <ul className="mt-4 space-y-3">
        {pkg.features.map((feature) => (
          <li key={feature} className="text-sm text-primary/70">
            • {feature}
          </li>
        ))}
        {pkg.bestFor && <p className="mt-3 text-xs text-primary/60">{pkg.bestFor}</p>}
        {pkg.whatWeManage && <p className="mt-2 text-xs text-primary/60">{pkg.whatWeManage}</p>}
      </ul>
    </li>
  ));

  return (
    <Section variant="cream" labelledBy={`tab-${tab}-title`}>
      <Container>
        <Reveal>
          <p className="text-eyebrow font-medium uppercase text-accent">{tabLabel}</p>
<AccentHeading
  tone="cream"
  copy={{ before: tabLabel, accent: "", after: " Packages" }}
>
</AccentHeading>
        </Reveal>
        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listItems}
        </ul>
      </Container>
    </Section>
  );
}

export default function PackagesPage() {
  return (
    <main id="main-content" className="min-h-dvh">
      <Section className="pt-40 lg:pt-48">
        <Container>
          <Reveal>
            <PageHeading copy={{ before: "Service Packages", accent: "for your business" }} />
            <p className="mt-8 max-w-[62ch] text-body text-white/76">
              Outgrow Networks builds and grows digital systems for businesses that want clear outcomes.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section className="pt-24">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-bold mb-6">Advertise</h2>
            <Tab tab="Advertise" tabLabel="Advertise" />
          </Reveal>
        </Container>
      </Section>

      <Section className="pt-24">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-bold mb-6">Build</h2>
            <Tab tab="Build" tabLabel="Build" />
          </Reveal>
        </Container>
      </Section>

      <Section className="pt-24">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-bold mb-6">Grow</h2>
            <Tab tab="Grow" tabLabel="Grow" />
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}