import type { CardCopy, FaqCopy, HeadingCopy, SeoCopy } from "@/content/site";

export type WhiteLabelCapability = {
  id: string;
  label: string;
  heading: string;
  body: string;
  items: readonly string[];
};

export type WhiteLabelStep = {
  number: string;
  title: string;
  body: string;
};

export type PartnershipModel = {
  name: string;
  priceLabel: string;
  body: string;
  points: readonly string[];
};

export const whiteLabelCopy: {
  seo: SeoCopy;
  eyebrow: string;
  h1: HeadingCopy;
  intro: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  model: { eyebrow: string; heading: HeadingCopy; body: string; items: readonly CardCopy[] };
  benefits: { eyebrow: string; heading: HeadingCopy; body: string; items: readonly CardCopy[] };
  capabilities: {
    eyebrow: string;
    heading: HeadingCopy;
    body: string;
    tabLabel: string;
    items: readonly WhiteLabelCapability[];
  };
  process: { eyebrow: string; heading: HeadingCopy; body: string; steps: readonly WhiteLabelStep[] };
  partnership: {
    eyebrow: string;
    heading: HeadingCopy;
    body: string;
    note: string;
    ctaLabel: string;
    ctaHref: string;
    models: readonly PartnershipModel[];
  };
  faqs: { eyebrow: string; heading: HeadingCopy; items: readonly FaqCopy[] };
} = {
  seo: {
    title: "White-label for Agencies | Outgrow Networks",
    description:
      "White-label websites, stores, apps, and design delivered under your agency's brand with clear scopes and wholesale rates.",
  },
  eyebrow: "WHITE-LABEL PARTNERSHIPS",
  h1: { before: "An extra delivery team behind your ", accent: "agency." },
  intro:
    "Outgrow Networks partners with marketing, creative, and digital agencies as a white-label design and development team. You own the client relationship; we deliver the work under your brand.",
  primaryCtaLabel: "Book a partnership call",
  primaryCtaHref: "/contact",
  secondaryCtaLabel: "See our work",
  secondaryCtaHref: "/portfolio",
  model: {
    eyebrow: "THE MODEL",
    heading: { before: "Your brand in front. Our team ", accent: "behind it." },
    body: "Agency partners bring the client and the brief. We plug into your process, deliver under your name, and stay out of the client relationship unless you invite us in.",
    items: [
      {
        title: "You lead",
        body: "You own the client relationship, strategy, pricing, and approvals.",
      },
      {
        title: "We build",
        body: "We scope, design, develop, and test the work under your brand and your templates.",
      },
      {
        title: "Your client sees one team",
        body: "Deliverables, updates, and handover reflect your agency, not ours.",
      },
    ],
  },
  benefits: {
    eyebrow: "BENEFITS",
    heading: { before: "Capacity without the ", accent: "overhead." },
    body: "Add dependable design and development support without recruiting, training, or carrying a bench between projects.",
    items: [
      {
        title: "Add capacity fast",
        body: "Plug in design and development support without recruiting or long onboarding.",
      },
      {
        title: "Protect your margin",
        body: "Wholesale rates leave room for your own markup and project management.",
      },
      {
        title: "Stay invisible",
        body: "We work under your brand, follow your templates, and communicate through your team.",
      },
      {
        title: "Deliver on time",
        body: "Clear scopes, milestone updates, and quality checks keep projects moving.",
      },
    ],
  },
  capabilities: {
    eyebrow: "CAPABILITIES",
    heading: { before: "What you can hand ", accent: "off." },
    body: "Send the parts of a project you do not want to build in-house, or hand over the whole delivery.",
    tabLabel: "White-label capabilities",
    items: [
      {
        id: "websites",
        label: "Websites & stores",
        heading: "Websites and stores built to your design or ours",
        body: "From a single landing page to a full site or store build, we follow your designs and templates or design the pages for you.",
        items: [
          "Custom websites",
          "WordPress, Shopify, and Wix builds",
          "Landing pages",
          "Content or product migration",
          "Care and maintenance add-ons",
        ],
      },
      {
        id: "apps",
        label: "Web & mobile apps",
        heading: "Product design and development behind your brand",
        body: "We scope a focused first version, design the flows, and build and test the app through store launch.",
        items: [
          "Product scoping",
          "UI/UX design",
          "iOS and Android development",
          "Testing and quality checks",
          "App Store and Google Play launch support",
        ],
      },
      {
        id: "design",
        label: "Design & brand",
        heading: "Identity, interface, and motion design",
        body: "Add senior design capacity for identity projects, interface work, or motion pieces your team does not have time for.",
        items: [
          "UI/UX design and prototypes",
          "Brand identity systems",
          "Design systems and components",
          "2D animation and motion",
          "Developer-ready handoff files",
        ],
      },
      {
        id: "growth",
        label: "Growth support",
        heading: "Search, paid media, and measurement",
        body: "Bring in specialist support for search visibility, campaign setup, and tracking when a client needs more than a website.",
        items: [
          "SEO and AI search (GEO)",
          "Paid media setup and management",
          "Conversion tracking audits",
          "Landing page alignment",
          "Monthly monitoring and reporting",
        ],
      },
    ],
  },
  process: {
    eyebrow: "HOW WE WORK",
    heading: { before: "Five steps from brief to ", accent: "handover." },
    body: "A simple process designed to fit inside the way your agency already runs projects.",
    steps: [
      {
        number: "01",
        title: "Brief",
        body: "You send the scope, designs, and timeline. We confirm feasibility and send a wholesale quote.",
      },
      {
        number: "02",
        title: "Scope & schedule",
        body: "We agree deliverables, milestones, points of contact, and review rounds in writing.",
      },
      {
        number: "03",
        title: "Design & build",
        body: "Our team delivers under your brand, with milestone updates along the way.",
      },
      {
        number: "04",
        title: "Review & QA",
        body: "We test against the brief on real devices, fix issues, and prepare the handover files.",
      },
      {
        number: "05",
        title: "Handover",
        body: "You receive the finished work, files, access, and documentation ready for your client.",
      },
    ],
  },
  partnership: {
    eyebrow: "PARTNERSHIP MODELS",
    heading: { before: "Two ways to ", accent: "work together." },
    body: "Choose the arrangement that matches how your agency sells and delivers work.",
    note: "Every project and capacity plan is quoted from the scope you send. You approve the wholesale quote before work starts.",
    ctaLabel: "Get a quote",
    ctaHref: "/contact",
    models: [
      {
        name: "Project partnerships",
        priceLabel: "Wholesale project quote",
        body: "Send one-off projects whenever you need extra design or development capacity.",
        points: [
          "Fixed quote agreed before work starts",
          "Clear scope, milestones, and review rounds",
          "Ideal for overflow and specialist work",
        ],
      },
      {
        name: "Ongoing capacity",
        priceLabel: "Monthly capacity plan",
        body: "Reserve a set amount of design and development time each month.",
        points: [
          "Priority scheduling for your projects",
          "Predictable monthly rate",
          "Ideal for agencies with a steady pipeline",
        ],
      },
    ],
  },
  faqs: {
    eyebrow: "FAQ",
    heading: { before: "Agency ", accent: "questions." },
    items: [
      {
        question: "Will you contact our clients directly?",
        answer:
          "No. We communicate through your agency unless you ask us to join a call or email thread.",
      },
      {
        question: "Can you sign our NDA and work under our contracts?",
        answer:
          "Yes. We are happy to sign your NDA and can work within the terms you have agreed with your client.",
      },
      {
        question: "Do you white-label ongoing retainer work?",
        answer:
          "Yes. You can send one-off projects or set up an ongoing monthly capacity arrangement.",
      },
      {
        question: "How do you price white-label work?",
        answer:
          "We quote wholesale rates based on scope, complexity, and timeline. You approve the quote before any work starts.",
      },
      {
        question: "Can you work with our existing designs and templates?",
        answer:
          "Yes. We can build from your design files, follow your brand guidelines, or design the pages ourselves when you need us to.",
      },
    ],
  },
};
