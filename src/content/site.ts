import {
  demoBudgetRanges,
  demoContactError,
  demoEmail,
  demoOgImage,
  demoPhone,
  demoPrivacyIntro,
  demoResponseTime,
  demoSeoDescription,
  demoSocials,
} from "@/content/demo";
import { servicesByGroup } from "@/content/services";

export type NavItem = { label: string; href: string };
export type SocialLink = NavItem;
export type HeadingCopy = { before: string; accent?: string; after?: string };
export type SeoCopy = { title: string; description: string };
export type CardCopy = { title: string; body: string };
export type NumberedCopy = CardCopy & { number: string };
export type ExpandedStepCopy = NumberedCopy & { details: string };
export type OfferingCopy = { title: string; whatItIs: string; bestFor: string; whatWeManage: string };
export type ContactFieldCopy = { id: string; label: string; type: "text" | "email" | "url" | "tel" | "textarea" | "select"; required?: boolean; autoComplete?: string; options?: readonly string[] };
export type PlaceholderPageCopy = { h1: HeadingCopy; intro: string; seo: SeoCopy };
export type HomeCopy = {
  hero: { eyebrow: string; heading: HeadingCopy; sub: string; primaryCta: string; secondaryCta: string; panel: { label: string; items: readonly CardCopy[] } };
  platforms: { label: string; names: readonly string[] };
  philosophy: { eyebrow: string; heading: HeadingCopy; body: string; linkLabel: string; linkHref: string };
  services: { eyebrow: string; heading: HeadingCopy; cards: readonly (CardCopy & { href: string })[]; cardLinkLabel: string; linkLabel: string; linkHref: string };
  approach: { eyebrow: string; heading: HeadingCopy; steps: readonly NumberedCopy[] };
  audience: { eyebrow: string; heading: HeadingCopy; items: readonly CardCopy[] };
  finalCta: { heading: HeadingCopy; body: string; ctaLabel: string; ctaHref: string };
};

export type SiteCopy = {
  global: {
    brandName: string; skipLink: string; navCta: string; footerLine: string;
    footerContact: { email: string; phone: string; socials: readonly SocialLink[] };
    copyright: (year: number) => string; seo: { title: string; description: string; ogImage: string; ogTagline: string };
  };
  announcement: { text: string; ctaLabel: string; href: string };
  header: { primaryLabel: string; menuLabel: string; openMenuLabel: string; closeMenuLabel: string; servicesLabel: string; nav: readonly NavItem[] };
  footer: { navLabel: string; contactLabel: string; socialLabel: string; privacyLabel: string; termsLabel: string; vaultCtaTitle: string; vaultCtaBody: string; vaultCtaLabel: string; vaultCtaHref: string; vaultNewsletterTitle: string; vaultNewsletterBody: string; newsletterLabel: string; newsletterPlaceholder: string; newsletterSubmit: string; newsletterSuccess: string; newsletterError: string };
  pages: {
    services: PlaceholderPageCopy & { labels: { whatItIs: string; bestFor: string; whatWeManage: string }; index: { eyebrow: string; heading: HeadingCopy }; interlude: { heading: HeadingCopy; body: string; ctaLabel: string; ctaHref: string }; offerings: readonly OfferingCopy[] };
    approach: PlaceholderPageCopy & { steps: readonly ExpandedStepCopy[]; reporting: { eyebrow: string; heading: HeadingCopy; note: string; cadences: readonly CardCopy[] } };
    about: PlaceholderPageCopy & { story: string; principles: { heading: HeadingCopy; items: readonly CardCopy[] }; team: { heading: HeadingCopy; copy: string } };
    contact: PlaceholderPageCopy & { fields: readonly ContactFieldCopy[]; honeypotName: string; submitLabel: string; sendingLabel: string; success: string; error: string; privacyNote: string; privacyLinkLabel: string; privacyHref: string; validation: { required: string; email: string; tooLong: string; rateLimited: string } };
    privacy: PlaceholderPageCopy;
  };
  home: HomeCopy;
  foundations: { eyebrow: string; title: string; intro: string; signature: HeadingCopy; palette: { eyebrow: string; title: string; note: string; swatches: readonly unknown[] }; typography: { eyebrow: string; title: string; note: string; specimens: readonly unknown[] }; logo: { eyebrow: string; title: string; note: string; darkLabel: string; creamLabel: string; fullLabel: string; markLabel: string }; footer: string };
};

export const siteCopy = {
  global: {
    brandName: "Outgrow Networks",
    skipLink: "Skip to content",
    navCta: "Book a strategy call",
    footerLine: "Outgrow Networks builds and grows digital systems for businesses that want clear outcomes.",
    footerContact: { email: demoEmail, phone: demoPhone, socials: demoSocials },
    copyright: (year: number) => `© ${year} Outgrow Networks. All rights reserved.`,
    seo: { title: "Outgrow Networks | Performance Growth Partner", description: demoSeoDescription, ogImage: demoOgImage, ogTagline: "Build. Advertise. Grow." },
  },
  announcement: { text: "Accepting select web, app, ads, and SEO projects.", ctaLabel: "Start a project", href: "/contact" },
  header: {
    primaryLabel: "Primary navigation",
    menuLabel: "Mobile navigation",
    openMenuLabel: "Open menu",
    closeMenuLabel: "Close menu",
    servicesLabel: "Services",
    nav: [
      { label: "Services", href: "/services" },
      { label: "Approach", href: "/approach" },
      { label: "Packages", href: "/packages" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "About", href: "/about" },
      { label: "White-label", href: "/white-label" },
      { label: "Contact", href: "/contact" },
    ],
  },
  footer: {
    navLabel: "Navigation",
    contactLabel: "Contact",
    socialLabel: "Follow",
    privacyLabel: "Privacy Policy",
    termsLabel: "Terms",
    vaultCtaTitle: "Ready to build something that performs?",
    vaultCtaBody: "Tell us what you need. We'll map the right mix of ads, build, and growth work.",
    vaultCtaLabel: "Start a project",
    vaultCtaHref: "/contact",
    vaultNewsletterTitle: "Get practical growth notes.",
    vaultNewsletterBody: "Occasional updates on ads, websites, and search. No noise.",
    newsletterLabel: "Email address",
    newsletterPlaceholder: "you@company.com",
    newsletterSubmit: "Join",
    newsletterSuccess: "Thanks. You're on the list.",
    newsletterError: "Something went wrong. Please try again.",
  },
  serviceGroups: servicesByGroup,
  pages: {
    services: {
      h1: { before: "Services built to ", accent: "grow", after: " your business." },
      intro: "From paid media to websites, apps, and search, every service is built around clear business goals.",
      seo: { title: "Services | Outgrow Networks", description: "Advertising, web, app, design, SEO, and growth services." },
      labels: { whatItIs: "What it is", bestFor: "Best for", whatWeManage: "What we manage" },
      index: { eyebrow: "SERVICES", heading: { before: "Choose the work your business needs next." } },
      interlude: { heading: { before: "Start with the goal, not the ", accent: "channel." }, body: "We match services to your goals, margins, and stage. If something is not the right fit, we'll say so.", ctaLabel: "Book a strategy call", ctaHref: "/contact" },
      offerings: [
        { title: "Meta Ads", whatItIs: "Facebook and Instagram campaigns built around buyers, not just audiences.", bestFor: "Businesses with a clear customer profile and a high-value offer.", whatWeManage: "Audience strategy, creative direction, campaign structure, monitoring, and optimization." },
        { title: "Google Search & Display", whatItIs: "Search and display campaigns that capture demand and keep your brand visible.", bestFor: "Businesses with buyers actively searching or comparing options.", whatWeManage: "Keyword and intent research, ads, landing alignment, tracking, and optimization." },
        { title: "YouTube Ads", whatItIs: "Video campaigns that build trust before the first conversation.", bestFor: "Businesses with a story worth explaining and a clear next step.", whatWeManage: "Audience targeting, creative direction, campaign setup, tracking, and optimization." },
        { title: "TikTok Ads", whatItIs: "Native creative that reaches new audiences on TikTok.", bestFor: "Businesses that can show their offer in a direct, platform-native way.", whatWeManage: "Creative planning, audience setup, campaign management, and budget optimization." },
        { title: "LinkedIn Ads", whatItIs: "Campaigns that reach decision-makers by role, industry, and company.", bestFor: "Businesses selling to a defined professional audience.", whatWeManage: "Audience definition, message testing, lead flow coordination, and optimization." },
        { title: "Paid Media Strategy", whatItIs: "Planning, monitoring, and optimization tied to business outcomes.", bestFor: "Teams that want paid media measured against qualified leads and sales.", whatWeManage: "Channel planning, budget allocation, measurement setup, reporting, and improvement." },
      ],
    },
    approach: {
      h1: { before: "A process built around ", accent: "your", after: " numbers." },
      intro: "A clear process, accountable to your numbers.",
      seo: { title: "Approach | Outgrow Networks", description: "A clear process, accountable to your numbers." },
      steps: [
        { number: "01", title: "Understand", body: "We learn your business, margins, customers, and goals before we spend a dollar.", details: "We start by learning how your business makes money, who your buyers are, and what a good customer looks like." },
        { number: "02", title: "Strategize", body: "A channel, audience, and budget plan built around qualified leads and sales.", details: "We translate what we learn into a channel, audience, and budget plan with clear decisions." },
        { number: "03", title: "Execute", body: "Campaigns launch with tracking in place from day one.", details: "Creative, landing pages, and targeting are checked against the plan before we go live." },
        { number: "04", title: "Optimize", body: "We monitor, test, and move budget toward what performs.", details: "We monitor performance, test what matters, and report in plain language." },
      ],
      reporting: { eyebrow: "HOW WE REPORT", heading: { before: "How we report" }, note: "Reporting cadence can be adjusted to your needs.", cadences: [{ title: "Weekly", body: "Optimization and budget moves" }, { title: "Monthly", body: "Results against your business targets in plain language" }, { title: "Quarterly", body: "Strategy and budget reset" }] },
    },
    about: {
      h1: { before: "A growth partner, not another ", accent: "vendor." },
      intro: "A growth partner, not another vendor.",
      seo: { title: "About | Outgrow Networks", description: "A growth partner, not another vendor." },
      story: "TODO: Add verified founder/company story.",
      principles: { heading: { before: "Principles" }, items: [{ title: "Accountable to outcomes", body: "We measure work against business goals, not vanity metrics." }, { title: "Clear in plain language", body: "You get direct explanations of what is working and what comes next." }, { title: "Strategic before tactical", body: "We decide why, where, and for whom before we build." }, { title: "Built for the long term", body: "We plan for sustainable growth, not short bursts." }] },
      team: { heading: { before: "Team" }, copy: "TODO: Add verified team details." },
    },
    contact: {
      h1: { before: "Let's talk about your ", accent: "growth." },
      intro: `Tell us about your business. We reply within ${demoResponseTime}.`,
      seo: { title: "Contact | Outgrow Networks", description: "Tell us about your business and goals." },
      fields: [
        { id: "name", label: "Name", type: "text", required: true, autoComplete: "name" },
        { id: "email", label: "Work email", type: "email", required: true, autoComplete: "email" },
        { id: "company", label: "Company", type: "text", required: true, autoComplete: "organization" },
        { id: "website", label: "Website", type: "url", autoComplete: "url" },
        { id: "role", label: "Role / job title", type: "text", required: true, autoComplete: "organization-title" },
        { id: "phone", label: "Contact number", type: "tel", required: true, autoComplete: "tel" },
        { id: "budget", label: "Monthly ad budget", type: "select", options: demoBudgetRanges },
        { id: "goal", label: "What are you trying to achieve?", type: "textarea", required: true },
      ],
      honeypotName: "company_website_confirm",
      submitLabel: "Request a strategy call",
      sendingLabel: "Sending...",
      success: "Thanks, we have your message and will be in touch shortly.",
      error: demoContactError,
      privacyNote: "By submitting, you agree to our Privacy Policy.",
      privacyLinkLabel: "Privacy Policy",
      privacyHref: "/privacy",
      validation: { required: "Please complete this field.", email: "Please enter a valid work email address.", tooLong: "This field is too long.", rateLimited: "Too many requests. Please try again shortly." },
    },
    privacy: { h1: { before: "Privacy Policy" }, intro: demoPrivacyIntro, seo: { title: "Privacy | Outgrow Networks", description: "Privacy Policy" } },
  },
  home: {
    hero: { eyebrow: "BUILD. ADVERTISE. GROW.", heading: { before: "Advertising and digital products that turn attention into ", accent: "growth." }, sub: "Outgrow Networks helps businesses run paid media, build fast websites and apps, and grow with search and brand systems.", primaryCta: "Book a strategy call", secondaryCta: "Explore services", panel: { label: "How we work", items: [{ title: "Strategy first", body: "Decisions tied to your goals and margins." }, { title: "Build + media", body: "Creative, pages, and campaigns that work together." }, { title: "Clear reporting", body: "Plain-language updates on what is working." }] } },
    platforms: { label: "Platforms and channels", names: ["Meta", "Google", "YouTube", "TikTok", "LinkedIn", "SEO"] },
    philosophy: { eyebrow: "OUR PHILOSOPHY", heading: { before: "Every move should serve a clear ", accent: "business purpose." }, body: "We focus on work that contributes to qualified leads, sales, and sustainable growth.", linkLabel: "Our approach", linkHref: "/approach" },
    services: { eyebrow: "SERVICES", heading: { before: "Ads, builds, and growth systems under one roof." }, cards: [{ title: "Meta Ads", body: "Reach buyers on Facebook and Instagram.", href: "/services/meta-ads" }, { title: "Google Search & Display", body: "Capture demand and stay visible.", href: "/services/google-search-display" }, { title: "YouTube Ads", body: "Video that builds trust before the first conversation.", href: "/services/youtube-ads" }, { title: "TikTok Ads", body: "Native creative that reaches new audiences.", href: "/services/tiktok-ads" }, { title: "LinkedIn Ads", body: "Reach decision-makers by role, industry, and company.", href: "/services/linkedin-ads" }, { title: "Paid Media Strategy", body: "Planning and optimization tied to business outcomes.", href: "/services/paid-media-strategy" }, { title: "Custom Websites", body: "Fast, custom-built sites made to convert.", href: "/services/custom-websites" }, { title: "WordPress, Shopify & Wix", body: "Flexible CMS and store builds on proven platforms.", href: "/services/wordpress-shopify-wix" }, { title: "iOS & Android Apps", body: "Mobile products designed for real use.", href: "/services/mobile-apps" }, { title: "UI/UX Design", body: "Clear interfaces that make every action easier.", href: "/services/ui-ux-design" }, { title: "SEO & AI Search (GEO)", body: "Organic visibility across search and AI answers.", href: "/services/seo-ai-search" }, { title: "Social Media Management", body: "Consistent social presence with a clear point of view.", href: "/services/social-media-management" }, { title: "2D Animation & Motion", body: "Motion that explains, launches, and stands out.", href: "/services/animation-motion" }, { title: "Brand Identity", body: "A visual identity people recognize and trust.", href: "/services/brand-identity" }, { title: "White-label for Agencies", body: "Delivery support behind your agency brand.", href: "/white-label" }], cardLinkLabel: "View service", linkLabel: "All services", linkHref: "/services" },
    approach: { eyebrow: "OUR APPROACH", heading: { before: "A clear process, ", accent: "accountable", after: " to outcomes." }, steps: [{ number: "01", title: "Understand", body: "We learn your business, customers, and goals first." }, { number: "02", title: "Strategize", body: "We plan the right mix of channels and build work." }, { number: "03", title: "Execute", body: "We launch with tracking and quality checks in place." }, { number: "04", title: "Optimize", body: "We improve what works and cut what doesn't." }] },
    audience: { eyebrow: "WHO WE WORK WITH", heading: { before: "Built for businesses that want measurable growth." }, items: [{ title: "Established", body: "Teams with real operations behind the offer." }, { title: "High-value", body: "Products and services where quality leads matter." }, { title: "Investment mindset", body: "Leaders who treat growth work as an investment." }, { title: "Ready to scale", body: "Businesses that want a partner accountable to outcomes." }] },
    finalCta: { heading: { before: "Ready to build your next stage of ", accent: "growth?" }, body: "Tell us about your goals. We'll recommend the right next step.", ctaLabel: "Book a strategy call", ctaHref: "/contact" },
  },
  foundations: { eyebrow: "", title: "Foundations", intro: "", signature: { before: "", accent: "" }, palette: { eyebrow: "", title: "", note: "", swatches: [] }, typography: { eyebrow: "", title: "", note: "", specimens: [] }, logo: { eyebrow: "", title: "", note: "", darkLabel: "", creamLabel: "", fullLabel: "", markLabel: "" }, footer: "" },
} as const;
