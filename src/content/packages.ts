import type { FaqCopy, HeadingCopy, SeoCopy } from "@/content/site";

export type PackageCopy = {
  name: string;
  priceFrom: string;
  priceMonthly: boolean;
  features: readonly string[];
  bestFor: string;
  whatWeManage: string;
};

export type PackageGroupCopy = {
  tab: "Advertise" | "Build" | "Grow";
  heading: HeadingCopy;
  description: string;
  packages: readonly PackageCopy[];
};

export type ComparisonRowCopy = {
  label: string;
  values: readonly [string, string, string];
};

export type ComparisonGroupCopy = {
  tab: PackageGroupCopy["tab"];
  columns: readonly [string, string, string];
  rows: readonly ComparisonRowCopy[];
};

export type StandardCopy = { title: string; body: string };
export type AddOnCopy = { name: string; body: string; priceLabel: string };

const included = "Included";
const notIncluded = "—";
const billedSeparately = "Billed separately";

export const packageComparisonMarkers = { included, notIncluded } as const;

export const packagesPageCopy: {
  seo: SeoCopy;
  h1: HeadingCopy;
  intro: string;
  priceFallback: string;
  priceSuffix: { monthly: string; oneTime: string };
  labels: { bestFor: string; whatWeManage: string; included: string; notIncluded: string };
  navLabel: string;
  nav: { packages: string; compare: string; standards: string; addOns: string; faqs: string };
  groups: readonly PackageGroupCopy[];
  comparison: {
    eyebrow: string;
    heading: HeadingCopy;
    body: string;
    caption: string;
    criteriaLabel: string;
    scrollHint: string;
    tabLabel: string;
    groups: readonly ComparisonGroupCopy[];
  };
  standards: {
    eyebrow: string;
    heading: HeadingCopy;
    body: string;
    items: readonly StandardCopy[];
  };
  addOns: {
    eyebrow: string;
    heading: HeadingCopy;
    body: string;
    items: readonly AddOnCopy[];
  };
  faqs: { eyebrow: string; heading: HeadingCopy; items: readonly FaqCopy[] };
} = {
  seo: {
    title: "Service Packages | Outgrow Networks",
    description:
      "Starting prices for advertising, website and app builds, and growth packages from Outgrow Networks.",
  },
  h1: { before: "Service packages ", accent: "for your business" },
  intro:
    "Outgrow Networks builds and grows digital systems for businesses that want clear outcomes.",
  priceFallback: "Custom quote",
  priceSuffix: { monthly: " / month", oneTime: " one-time" },
  labels: {
    bestFor: "Best for",
    whatWeManage: "What we manage",
    included: "Included",
    notIncluded: "Not included",
  },
  navLabel: "On this page",
  nav: {
    packages: "Packages",
    compare: "Compare",
    standards: "Standards",
    addOns: "Add-ons",
    faqs: "FAQs",
  },
  groups: [
    {
      tab: "Advertise",
      heading: { before: "Advertise ", accent: "packages" },
      description: "Paid media that reaches ready buyers.",
      packages: [
        {
          name: "Meta Ads",
          priceFrom: "$800",
          priceMonthly: true,
          features: [
            "Facebook and Instagram campaigns built around buyers",
            "Audience strategy and creative direction",
            "Monitoring and optimization of campaign performance",
            "Monthly reporting tied to business outcomes",
          ],
          bestFor: "Businesses with a clear customer profile",
          whatWeManage: "Audience strategy, creative direction, campaign structure",
        },
        {
          name: "Google Search & Display",
          priceFrom: "$1000",
          priceMonthly: true,
          features: [
            "Search and display campaigns that capture demand",
            "Keyword and intent research, ads, landing alignment",
            "Tracking and optimization setup",
            "Monthly performance reporting",
          ],
          bestFor: "Businesses with buyers actively searching",
          whatWeManage: "Keyword and intent research, ads, landing alignment",
        },
        {
          name: "YouTube Ads",
          priceFrom: "$800",
          priceMonthly: true,
          features: [
            "Video campaigns that build trust before conversation",
            "Audience targeting and creative direction",
            "Campaign setup, tracking, and optimization",
            "Monthly performance reporting",
          ],
          bestFor: "Businesses with a story to explain",
          whatWeManage: "Audience targeting, creative direction, campaign setup",
        },
      ],
    },
    {
      tab: "Build",
      heading: { before: "Build ", accent: "packages" },
      description: "Websites, apps, and design built to perform.",
      packages: [
        {
          name: "Custom Websites",
          priceFrom: "$799",
          priceMonthly: false,
          features: [
            "Fast, custom-built sites made to convert",
            "Professional design and development from discovery to launch",
            "Full site build includes discovery, strategy, and implementation",
            "One-time setup fee",
          ],
          bestFor: "Businesses needing a professional online presence",
          whatWeManage: "Full site build from discovery to launch",
        },
        {
          name: "WordPress, Shopify & Wix",
          priceFrom: "$749",
          priceMonthly: true,
          features: [
            "Flexible CMS and store builds on proven platforms",
            "Content management system setup and configuration",
            "Ongoing monthly management and updates",
            "Plugin and extension selection",
          ],
          bestFor: "Businesses needing a CMS-based website",
          whatWeManage: "CMS setup, content migration, and ongoing management",
        },
        {
          name: "iOS & Android Apps",
          priceFrom: "$1749",
          priceMonthly: false,
          features: [
            "Mobile products designed for real use",
            "iOS or Android development from concept to store launch",
            "Full app build includes UI/UX, development, and testing",
            "One-time setup fee",
          ],
          bestFor: "Businesses needing iOS or Android mobile products",
          whatWeManage: "Full app build from concept to store launch",
        },
      ],
    },
    {
      tab: "Grow",
      heading: { before: "Grow ", accent: "packages" },
      description: "Search, content, and brand systems that compound.",
      packages: [
        {
          name: "SEO & AI Search (GEO)",
          priceFrom: "$749",
          priceMonthly: true,
          features: [
            "Organic visibility across search and AI answers",
            "Keyword research and AI optimization",
            "Monthly monitoring and optimization",
            "Performance reporting in plain language",
          ],
          bestFor: "Businesses wanting visibility in search and AI answers",
          whatWeManage: "Keyword research, AI optimization, and ongoing monitoring",
        },
        {
          name: "Social Media Management",
          priceFrom: "",
          priceMonthly: true,
          features: [
            "Consistent social presence with a clear point of view",
            "Content calendar and posting schedule",
            "Community management and engagement",
            "Monthly performance reporting",
          ],
          bestFor: "Businesses wanting a consistent social media presence",
          whatWeManage: "Content calendar, posting, and community management",
        },
        {
          name: "2D Animation & Motion",
          priceFrom: "",
          priceMonthly: false,
          features: [
            "Motion that explains, launches, and stands out",
            "Storyboard, animation production, and video delivery",
            "One-time delivery project",
          ],
          bestFor: "Businesses wanting expressive motion design",
          whatWeManage: "Storyboard, animation production, and ongoing motion updates",
        },
      ],
    },
  ],
  comparison: {
    eyebrow: "COMPARE",
    heading: { before: "Compare packages side by ", accent: "side." },
    body: "Switch between Advertise, Build, and Grow to see what each package covers.",
    caption: "Package comparison",
    criteriaLabel: "Feature",
    scrollHint: "Swipe sideways to compare all three packages. Feature names stay pinned.",
    tabLabel: "Package category to compare",
    groups: [
      {
        tab: "Advertise",
        columns: ["Meta Ads", "Google Search & Display", "YouTube Ads"],
        rows: [
          {
            label: "Starting price",
            values: ["$800 / month", "$1000 / month", "$800 / month"],
          },
          {
            label: "Primary job",
            values: [
              "Reach buyers on Facebook and Instagram",
              "Capture active search demand",
              "Build trust with video",
            ],
          },
          {
            label: "Best for",
            values: [
              "Businesses with a clear customer profile",
              "Businesses with buyers actively searching",
              "Businesses with a story to explain",
            ],
          },
          {
            label: "Campaign setup & tracking",
            values: [included, included, included],
          },
          {
            label: "Ad copy & creative direction",
            values: [included, included, included],
          },
          {
            label: "Landing page alignment",
            values: [notIncluded, included, notIncluded],
          },
          {
            label: "Monthly reporting",
            values: [included, included, included],
          },
          {
            label: "Ad spend",
            values: [
              "Paid directly to platform",
              "Paid directly to platform",
              "Paid directly to platform",
            ],
          },
        ],
      },
      {
        tab: "Build",
        columns: ["Custom Websites", "WordPress, Shopify & Wix", "iOS & Android Apps"],
        rows: [
          {
            label: "Starting price",
            values: ["$799 one-time", "$749 / month", "$1749 one-time"],
          },
          {
            label: "Primary job",
            values: [
              "Fast, custom-built site made to convert",
              "Flexible CMS or store your team can edit",
              "iOS and Android app built for real use",
            ],
          },
          {
            label: "Best for",
            values: [
              "Businesses needing a professional online presence",
              "Businesses needing a CMS-based website",
              "Businesses needing iOS or Android mobile products",
            ],
          },
          {
            label: "Design & build",
            values: [included, included, included],
          },
          {
            label: "Content or product migration",
            values: [notIncluded, included, notIncluded],
          },
          {
            label: "Ongoing monthly management",
            values: [notIncluded, included, notIncluded],
          },
          {
            label: "App Store / Google Play launch support",
            values: [notIncluded, notIncluded, included],
          },
          {
            label: "Platform, hosting & store fees",
            values: [billedSeparately, billedSeparately, billedSeparately],
          },
        ],
      },
      {
        tab: "Grow",
        columns: ["SEO & AI Search (GEO)", "Social Media Management", "2D Animation & Motion"],
        rows: [
          {
            label: "Starting price",
            values: ["$749 / month", "Custom quote", "Custom quote"],
          },
          {
            label: "Primary job",
            values: [
              "Organic visibility across search and AI answers",
              "Consistent social presence with a clear point of view",
              "Motion that explains, launches, and stands out",
            ],
          },
          {
            label: "Best for",
            values: [
              "Businesses wanting visibility in search and AI answers",
              "Businesses wanting a consistent social media presence",
              "Businesses wanting expressive motion design",
            ],
          },
          {
            label: "Strategy & planning",
            values: [included, included, included],
          },
          {
            label: "Content or creative production",
            values: [notIncluded, included, included],
          },
          {
            label: "Ongoing monthly management",
            values: [included, included, notIncluded],
          },
          {
            label: "Performance reporting",
            values: [included, included, notIncluded],
          },
          {
            label: "Engagement",
            values: ["Monthly", "Monthly", "One-time project"],
          },
        ],
      },
    ],
  },
  standards: {
    eyebrow: "HOW WE WORK",
    heading: { before: "Three standards behind every ", accent: "engagement." },
    body: "These are written into every proposal, so expectations are clear from day one.",
    items: [
      {
        title: "Scope in writing",
        body: "You receive a written scope with deliverables, timelines, and what is not included before work begins.",
      },
      {
        title: "Pricing you approve first",
        body: "Monthly and project fees are agreed in advance. Ad spend is always paid directly to the platforms.",
      },
      {
        title: "Your assets stay yours",
        body: "Ad accounts, domains, hosting, store accounts, and source files remain in your name.",
      },
    ],
  },
  addOns: {
    eyebrow: "ADD-ONS",
    heading: { before: "Add-ons that keep things ", accent: "running." },
    body: "Layer these onto any package when you need extra hands or ongoing care.",
    items: [
      {
        name: "Website Care & Maintenance",
        body: "Updates, backups, small content edits, and performance checks for your site.",
        priceLabel: "Quoted monthly",
      },
      {
        name: "Mobile App Maintenance",
        body: "OS updates, bug fixes, and small improvements to keep your app store-ready.",
        priceLabel: "Quoted monthly",
      },
      {
        name: "Landing Page Design & Build",
        body: "A focused landing page for a campaign or offer, built and tracked to match your ads.",
        priceLabel: "Quoted per project",
      },
      {
        name: "Conversion Tracking Audit",
        body: "A review of your analytics, pixels, and goals so decisions rest on reliable numbers.",
        priceLabel: "One-time audit",
      },
    ],
  },
  faqs: {
    eyebrow: "FAQ",
    heading: { before: "Common ", accent: "questions." },
    items: [
      {
        question: "Are ad spend and platform fees included?",
        answer:
          "No. Ad spend is paid directly to the platforms, and hosting, domain, or store fees are billed separately. Package prices cover our management, build, or creative work.",
      },
      {
        question: "Can I start with one package and add more later?",
        answer:
          "Yes. Most clients start with the package that fits their biggest constraint, then add channels, care, or content as results justify it.",
      },
      {
        question: "Do you offer custom scopes beyond these packages?",
        answer:
          "Yes. If your project spans several services or needs a different cadence, we scope it after a short conversation and send a clear written quote.",
      },
      {
        question: "What do you need from me to get started?",
        answer:
          "A short discovery call, access to the relevant accounts or platforms, any brand assets you already have, and one point of contact for approvals.",
      },
      {
        question: "What happens after I inquire?",
        answer:
          "We review your goals and current setup, then reply with next steps, a recommended scope, and a clear price. If we are not the right fit, we will tell you.",
      },
    ],
  },
};
