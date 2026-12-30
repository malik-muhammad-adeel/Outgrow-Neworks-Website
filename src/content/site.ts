import {
  demoBudgetRanges,
  demoEmail,
  demoOgImage,
  demoPhone,
  demoSeoDescription,
  demoSocials,
} from "@/content/demo";
import { services, servicesByGroup, type ServiceGroup } from "@/content/services";
import type { SpeedErrorCode } from "@/lib/speed";

export type NavItem = { label: string; href: string };
export type SocialLink = NavItem;
export type HeadingCopy = { before: string; accent?: string; after?: string };
export type SeoCopy = { title: string; description: string };
export type CardCopy = { title: string; body: string };
export type NumberedCopy = CardCopy & { number: string };
export type ExpandedStepCopy = NumberedCopy & { details: string };
export type FaqCopy = { question: string; answer: string };
export type ContactFieldCopy = { id: string; label: string; type: "text" | "email" | "url" | "tel" | "textarea" | "select"; required?: boolean; autoComplete?: string; placeholder?: string; options?: readonly string[] };
export type PlaceholderPageCopy = { h1: HeadingCopy; intro: string; seo: SeoCopy };
export type AboutCopy = PlaceholderPageCopy & {
  eyebrow: string;
  principles: { eyebrow: string; heading: HeadingCopy; items: readonly CardCopy[] };
  process: { eyebrow: string; heading: HeadingCopy; body: string; linkLabel: string; linkHref: string };
};
export type ContactCopy = PlaceholderPageCopy & {
  eyebrow: string;
  fields: readonly ContactFieldCopy[];
  formTitle: string;
  formBody: string;
  formCardTitle: string;
  requiredNote: string;
  honeypotName: string;
  submitLabel: string;
  sendingLabel: string;
  success: string;
  error: string;
  next: { heading: string; steps: readonly CardCopy[] };
  direct: { heading: string; body: string; email: string };
  privacyNote: string;
  privacyLinkLabel: string;
  privacyHref: string;
  faqs: { eyebrow: string; heading: HeadingCopy; items: readonly FaqCopy[] };
  cta: { heading: HeadingCopy; body: string; ctaLabel: string; ctaHref: string };
  validation: { required: string; email: string; tooLong: string; option: string; summary: string; rateLimited: string };
};
export type NotFoundCopy = {
  seo: SeoCopy;
  eyebrow: string;
  h1: HeadingCopy;
  body: string;
  primaryCta: NavItem;
  secondaryCta: NavItem;
  links: { eyebrow: string; heading: HeadingCopy; items: readonly { title: string; body: string; href: string }[] };
};
export type ServiceDetailCopy = {
  navLabel: string;
  nav: { overview: string; includes: string; process: string; faqs: string; related: string };
  overviewHeading: HeadingCopy;
  includesHeading: HeadingCopy;
  processHeading: HeadingCopy;
  faqsHeading: HeadingCopy;
  relatedHeading: HeadingCopy;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
};
export type SpeedIllustrationCopy = {
  label: string;
  title: string;
  note: string;
  fastLabel: string;
  slowLabel: string;
  loadingLabel: string;
  loadedLabel: string;
  replayLabel: string;
  replayAriaLabel: string;
  fastDescription: string;
  slowDescription: string;
};

export type SpeedTestCopy = {
  title: string;
  body: string;
  urlLabel: string;
  placeholder: string;
  hint: string;
  submitLabel: string;
  loadingLabel: string;
  loadingNote: string;
  resultTitle: string;
  testedLabel: string;
  previewLabel: string;
  scoreLabel: string;
  scoreUnitLabel: string;
  scoreHint: string;
  lcpLabel: string;
  lcpHint: string;
  clsLabel: string;
  clsHint: string;
  sourceNote: string;
};

export type SpeedCopy = {
  eyebrow: string;
  heading: HeadingCopy;
  body: string;
  illustration: SpeedIllustrationCopy;
  test: SpeedTestCopy;
  errors: Record<SpeedErrorCode, string>;
};

export type HomeCopy = {
  hero: { eyebrow: string; heading: HeadingCopy; sub: string; primaryCta: string; secondaryCta: string; panel: { label: string; items: readonly CardCopy[] } };
  platforms: { label: string; names: readonly string[] };
  philosophy: { eyebrow: string; heading: HeadingCopy; body: string; linkLabel: string; linkHref: string };
  services: { eyebrow: string; heading: HeadingCopy; cards: readonly (CardCopy & { href: string })[]; cardLinkLabel: string; linkLabel: string; linkHref: string };
  speed: SpeedCopy;
  approach: { eyebrow: string; heading: HeadingCopy; steps: readonly NumberedCopy[] };
  audience: { eyebrow: string; heading: HeadingCopy; items: readonly CardCopy[] };
  portfolio: {
    eyebrow: string;
    heading: HeadingCopy;
    body: string;
    linkLabel: string;
    linkHref: string;
    cardLinkLabel: string;
    shelf: {
      tabsLabel: string;
      hint: string;
      previousLabel: string;
      nextLabel: string;
      positionLabel: (position: number, total: number) => string;
      conceptLabel: string;
      liveWebsitesSingular: string;
      liveWebsitesPlural: string;
      screensSingular: string;
      screensPlural: string;
    };
  };
  pricing: { eyebrow: string; heading: HeadingCopy; body: string; linkLabel: string; linkHref: string; tabLabel: string; cardLinkLabel: string };
  testimonials: { eyebrow: string; heading: HeadingCopy };
  faq: { eyebrow: string; heading: HeadingCopy; linkLabel: string; linkHref: string; items: readonly FaqCopy[] };
  finalCta: { heading: HeadingCopy; body: string; ctaLabel: string; ctaHref: string };
};

export type SiteCopy = {
  global: {
    brandName: string; skipLink: string; navCta: string; footerLine: string;
    footerContact: { email: string; phone: string; socials: readonly SocialLink[] };
    copyright: (year: number) => string; seo: { title: string; description: string; ogImage: string; ogTagline: string };
    sound: { label: string; onLabel: string; offLabel: string };
  };
  announcement: { label: string; text: string; ctaLabel: string; href: string };
  header: { primaryLabel: string; menuLabel: string; openMenuLabel: string; closeMenuLabel: string; servicesLabel: string; nav: readonly NavItem[] };
  footer: { navLabel: string; contactLabel: string; socialLabel: string; privacyLabel: string; termsLabel: string; whiteLabelLabel: string; vaultCtaTitle: string; vaultCtaBody: string; vaultCtaLabel: string; vaultCtaHref: string; vaultNewsletterTitle: string; vaultNewsletterBody: string; newsletterLabel: string; newsletterPlaceholder: string; newsletterSubmit: string; newsletterSuccess: string; newsletterError: string };
  pages: {
    services: PlaceholderPageCopy & {
      labels: { whatItIs: string; bestFor: string; whatWeManage: string };
      index: { eyebrow: string; heading: HeadingCopy; navLabel: string };
      cardLinkLabel: string;
      groups: readonly { tab: ServiceGroup; heading: HeadingCopy }[];
      interlude: { heading: HeadingCopy; body: string; ctaLabel: string; ctaHref: string };
      detail: ServiceDetailCopy;
    };
    approach: PlaceholderPageCopy & { steps: readonly ExpandedStepCopy[]; reporting: { eyebrow: string; heading: HeadingCopy; note: string; cadences: readonly CardCopy[] } };
    about: AboutCopy;
    contact: ContactCopy;
    notFound: NotFoundCopy;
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
    sound: { label: "Interface sounds", onLabel: "Turn sounds on", offLabel: "Turn sounds off" },
  },
  announcement: { label: "Site announcement", text: "Accepting select web, app, ads, and SEO projects.", ctaLabel: "Start a project", href: "/contact" },
  header: {
    primaryLabel: "Primary navigation",
    menuLabel: "Mobile navigation",
    openMenuLabel: "Open menu",
    closeMenuLabel: "Close menu",
    servicesLabel: "Services",
    nav: [
      { label: "Services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Approach", href: "/approach" },
      { label: "Packages", href: "/packages" },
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
    whiteLabelLabel: "White-label for agencies",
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
      index: { eyebrow: "SERVICES", heading: { before: "Choose the work your business needs next." }, navLabel: "Service groups" },
      cardLinkLabel: "View service",
      groups: [
        { tab: "Advertise", heading: { before: "Paid media built around ", accent: "buyers." } },
        { tab: "Build", heading: { before: "Websites, apps, and design built to ", accent: "perform." } },
        { tab: "Grow", heading: { before: "Search, content, and brand systems that ", accent: "compound." } },
      ],
      interlude: { heading: { before: "Start with the goal, not the ", accent: "channel." }, body: "We match services to your goals, margins, and stage. If something is not the right fit, we'll say so.", ctaLabel: "Book a strategy call", ctaHref: "/contact" },
      detail: {
        navLabel: "On this page",
        nav: { overview: "Overview", includes: "What's included", process: "How it works", faqs: "FAQs", related: "Related services" },
        overviewHeading: { before: "Is this a ", accent: "fit?" },
        includesHeading: { before: "What's ", accent: "included" },
        processHeading: { before: "How the work ", accent: "runs" },
        faqsHeading: { before: "Common ", accent: "questions" },
        relatedHeading: { before: "Related ", accent: "services" },
        primaryCtaLabel: "Book a strategy call",
        secondaryCtaLabel: "All services",
      },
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
      eyebrow: "ABOUT OUTGROW NETWORKS",
      h1: { before: "A growth partner, not another ", accent: "vendor." },
      intro: "Outgrow Networks brings advertising, web builds, and search together as one practical growth partner for businesses that want clear outcomes.",
      seo: { title: "About | Outgrow Networks", description: "How Outgrow Networks works as a growth partner for advertising, websites, apps, and search." },
      // TODO(owner): add a verified founder/company story and team bio once provided; do not publish demo copy.
      principles: {
        eyebrow: "OUR PRINCIPLES",
        heading: { before: "The commitments behind ", accent: "every engagement." },
        items: [
          { title: "Accountable to outcomes", body: "We measure work against business goals, not vanity metrics." },
          { title: "Clear in plain language", body: "You get direct explanations of what is working and what comes next." },
          { title: "Strategic before tactical", body: "We decide why, where, and for whom before we build." },
          { title: "Built for the long term", body: "We plan for sustainable growth, not short bursts." },
        ],
      },
      process: {
        eyebrow: "HOW WE WORK",
        heading: { before: "A clear process, ", accent: "start to finish." },
        body: "Every engagement follows the same four steps, whether we are running ads, building a site, or growing search visibility.",
        linkLabel: "See the full approach",
        linkHref: "/approach",
      },
    },
    contact: {
      eyebrow: "CONTACT",
      h1: { before: "Let's talk about your ", accent: "growth." },
      intro: "Tell us where your business stands today and what you want to achieve next. We'll review your request and reply with the right next step.",
      seo: { title: "Contact | Outgrow Networks", description: "Tell us about your business, your goals, and the services you are interested in." },
      fields: [
        { id: "name", label: "Name", type: "text", required: true, autoComplete: "name", placeholder: "Your name" },
        { id: "email", label: "Work email", type: "email", required: true, autoComplete: "email", placeholder: "you@company.com" },
        { id: "company", label: "Company", type: "text", required: true, autoComplete: "organization", placeholder: "Company name" },
        { id: "role", label: "Role / job title", type: "text", autoComplete: "organization-title", placeholder: "Owner, marketing lead..." },
        { id: "website", label: "Website", type: "url", autoComplete: "url", placeholder: "yourwebsite.com" },
        { id: "serviceInterest", label: "Service of interest", type: "select", options: [...services.map((service) => service.name), "Not sure yet"], placeholder: "Select a service" },
        { id: "budget", label: "Monthly ad budget", type: "select", options: demoBudgetRanges, placeholder: "Select a range" },
        { id: "goal", label: "What are you trying to achieve?", type: "textarea", required: true, placeholder: "Share your goals, timing, or current challenges." },
      ],
      formTitle: "Start a conversation.",
      formBody: "Share where you are today and what you want next. The more context you give us, the more useful our reply will be.",
      formCardTitle: "Project details",
      requiredNote: "Fields marked with * are required.",
      honeypotName: "company_website_confirm",
      submitLabel: "Request a strategy call",
      sendingLabel: "Sending...",
      success: "Thanks, we have your message and will be in touch shortly.",
      error: "Something went wrong. Please try again in a moment.",
      next: {
        heading: "What happens next",
        steps: [
          { title: "We read your note", body: "Your request goes to our team by email with the details you share." },
          { title: "We reply with next steps", body: "We follow up with questions or a clear recommendation on where to start." },
          { title: "We scope the work", body: "If it looks like a fit, we agree on scope, timeline, and pricing before anything starts." },
        ],
      },
      direct: {
        heading: "Prefer email?",
        body: "Send your question directly and we'll take it from there.",
        email: demoEmail,
      },
      privacyNote: "By submitting, you agree to our Privacy Policy.",
      privacyLinkLabel: "Privacy Policy",
      privacyHref: "/privacy",
      faqs: {
        eyebrow: "BEFORE YOU WRITE",
        heading: { before: "Questions before you ", accent: "reach out?" },
        items: [
          { question: "What happens after I submit the form?", answer: "Your details are sent to our team by email. We review your request and reply with follow-up questions or the right next step." },
          { question: "Do I need to know which service I need?", answer: "No. Choose \"Not sure yet\" for service interest and tell us what you want to achieve. We'll recommend a starting point." },
          { question: "What information should I include?", answer: "Tell us about your business, what you are trying to achieve, and any timing you have in mind. Website, role, budget range, and service interest are optional." },
          { question: "Is ad spend included in your fees?", answer: "No. Ad spend is paid directly to the platform and is separate from our management fees." },
          { question: "Can I email you instead?", answer: "Yes. Use the email address on this page and we'll take it from there." },
        ],
      },
      cta: {
        heading: { before: "Tell us what you're ", accent: "building." },
        body: "Share your goals and where you are today. We'll take it from there.",
        ctaLabel: "Start a request",
        ctaHref: "#contact-form",
      },
      validation: { required: "Please complete this field.", email: "Enter a valid email address, like name@company.com.", tooLong: "This field is too long.", option: "Choose one of the listed options.", summary: "Please check the highlighted fields and try again.", rateLimited: "Too many requests. Please try again shortly." },
    },
    notFound: {
      seo: { title: "Page not found | Outgrow Networks", description: "The page you requested could not be found." },
      eyebrow: "404",
      h1: { before: "This page took a ", accent: "wrong turn." },
      body: "The link may be outdated, or the page may have moved. Use one of the paths below to get back to what you need.",
      primaryCta: { label: "Back to home", href: "/" },
      secondaryCta: { label: "Contact us", href: "/contact" },
      links: {
        eyebrow: "POPULAR PAGES",
        heading: { before: "Find your way ", accent: "back." },
        items: [
          { title: "Services", body: "Explore advertising, web, app, search, and design services.", href: "/services" },
          { title: "Portfolio", body: "See live websites, app builds, and concept projects.", href: "/portfolio" },
          { title: "Packages", body: "Compare starting prices across Advertise, Build, and Grow.", href: "/packages" },
          { title: "Approach", body: "See the four-step process behind every engagement.", href: "/approach" },
        ],
      },
    },
  },
  home: {
    hero: { headlineLines: ["Paid media.", "Digital products.", "Built for growth."], artCaption: "Strategy. Creativity. Performance.", servicesLabel: "Explore our services", serviceLinks: [{name:"Advertise",description:"Reach the people who matter.",href:"/services/meta-ads"},{name:"Build",description:"Turn attention into action.",href:"/services/custom-websites"},{name:"Grow",description:"Create a stronger digital presence.",href:"/services/seo-ai-search"}], eyebrow: "BUILD. ADVERTISE. GROW.", heading: { before: "Paid media. Digital products. Built for growth." }, sub: "Outgrow Networks helps businesses run paid media, build fast websites and apps, and grow with search and brand systems.", primaryCta: "Book a strategy call", secondaryCta: "Explore services", panel: { label: "How we work", items: [{ title: "Strategy first", body: "Decisions tied to your goals and margins." }, { title: "Build + media", body: "Creative, pages, and campaigns that work together." }, { title: "Clear reporting", body: "Plain-language updates on what is working." }] } },
    platforms: { label: "Platforms and channels", names: ["Meta", "Google", "YouTube", "TikTok", "LinkedIn", "SEO"] },
    philosophy: { eyebrow: "OUR PHILOSOPHY", heading: { before: "Every move should serve a clear ", accent: "business purpose." }, body: "We focus on work that contributes to qualified leads, sales, and sustainable growth.", linkLabel: "Our approach", linkHref: "/approach" },
    services: { eyebrow: "SERVICES", heading: { before: "Ads, builds, and growth systems under one roof." }, cards: [{ title: "Meta Ads", body: "Reach buyers on Facebook and Instagram.", href: "/services/meta-ads" }, { title: "Google Search & Display", body: "Capture demand and stay visible.", href: "/services/google-search-display" }, { title: "Custom Websites", body: "Fast sites built to convert.", href: "/services/custom-websites" }, { title: "Mobile Apps", body: "iOS and Android products built for real use.", href: "/services/mobile-apps" }, { title: "SEO & AI Search", body: "Visibility across search and AI answers.", href: "/services/seo-ai-search" }, { title: "Brand Identity", body: "A brand people recognize and trust.", href: "/services/brand-identity" }], cardLinkLabel: "View service", linkLabel: "All services", linkHref: "/services" },
    speed: {
      eyebrow: "SPEED",
      heading: { before: "Fast pages feel ", accent: "effortless." },
      body: "Nobody enjoys waiting for a page to load. See how a quick load compares with a slow one, then test a real URL with Google PageSpeed Insights.",
      illustration: {
        label: "Compare the experience",
        title: "Outgrow and an example slow site.",
        note: "Illustrative timelines, not measured load times or a controlled benchmark. The slow site is fictional. Use the URL test for real measurements.",
        fastLabel: "Outgrow website",
        slowLabel: "Example slow site",
        loadingLabel: "Loading",
        loadedLabel: "Loaded",
        replayLabel: "Replay",
        replayAriaLabel: "Replay the page load illustration",
        fastDescription: "The page appears in a few quick steps.",
        slowDescription: "The page trickles in one piece at a time.",
      },
      test: {
        title: "Test a real page",
        body: "Enter a public URL for a mobile speed check from Google PageSpeed Insights. Slow tests can take a minute or more, so we'll keep you posted.",
        urlLabel: "Page URL",
        placeholder: "yourwebsite.com",
        hint: "Any public web page. No login required.",
        submitLabel: "Run speed test",
        loadingLabel: "Testing page...",
        loadingNote: "Running a mobile test with Google PageSpeed Insights. Slow tests can take a minute or more, so please hang tight.",
        resultTitle: "Latest result",
        testedLabel: "Tested URL",
        previewLabel: "What you'll see",
        scoreLabel: "Performance score",
        scoreUnitLabel: "out of 100",
        scoreHint: "Overall mobile performance rating from 0 to 100.",
        lcpLabel: "Largest Contentful Paint",
        lcpHint: "How soon the main content appears.",
        clsLabel: "Cumulative Layout Shift",
        clsHint: "How much the layout moves while loading.",
        sourceNote: "Mobile Lighthouse lab data from Google PageSpeed Insights. Results vary by network, location, and page state.",
      },
      errors: {
        empty: "Enter a page URL to test.",
        invalidUrl: "Enter a valid public page URL, like yourwebsite.com.",
        rateLimited: "You've run several tests in a short time. Wait a minute, then try again.",
        notConfigured: "The speed test isn't available right now. Please try again later.",
        dailyLimit: "The daily speed test limit has been reached. Please try again tomorrow.",
        busy: "The speed test service is busy right now. Please wait a minute and try again.",
        timeout: "The test took too long and timed out. Please try again.",
        unreachable: "Google PageSpeed Insights couldn't test that page. Check that the URL is public and reachable, then try again.",
        unavailable: "We couldn't run the speed test right now. Please try again in a moment.",
      },
    },
    approach: { eyebrow: "OUR APPROACH", heading: { before: "A clear process, ", accent: "accountable", after: " to outcomes." }, steps: [{ number: "01", title: "Understand", body: "We learn your business, customers, and goals first." }, { number: "02", title: "Strategize", body: "We plan the right mix of channels and build work." }, { number: "03", title: "Execute", body: "We launch with tracking and quality checks in place." }, { number: "04", title: "Optimize", body: "We improve what works and cut what doesn't." }] },
    audience: { eyebrow: "WHO WE WORK WITH", heading: { before: "Built for businesses that want measurable growth." }, items: [{ title: "Established", body: "Teams with real operations behind the offer." }, { title: "High-value", body: "Products and services where quality leads matter." }, { title: "Investment mindset", body: "Leaders who treat growth work as an investment." }, { title: "Ready to scale", body: "Businesses that want a partner accountable to outcomes." }] },
    portfolio: {
      eyebrow: "SELECTED WORK",
      heading: { before: "Work built to ", accent: "perform." },
      body: "Explore live websites, app builds, and self-initiated design concepts from our portfolio.",
      linkLabel: "View all work",
      linkHref: "/portfolio",
      cardLinkLabel: "View project",
      shelf: {
        tabsLabel: "Featured projects",
        hint: "Pick a spine, use the arrow keys, or swipe the preview.",
        previousLabel: "Previous project",
        nextLabel: "Next project",
        positionLabel: (position: number, total: number) => `Project ${position} of ${total}`,
        conceptLabel: "Concept project",
        liveWebsitesSingular: "live website",
        liveWebsitesPlural: "live websites",
        screensSingular: "screen",
        screensPlural: "screens",
      },
    },
    pricing: { eyebrow: "PACKAGES", heading: { before: "Starting prices for ", accent: "every stage." }, body: "Explore starting prices across advertising, build, and growth packages. Every engagement is scoped to your goals before work begins.", linkLabel: "Compare all packages", linkHref: "/packages", tabLabel: "Package category", cardLinkLabel: "See package details" },
    testimonials: { eyebrow: "CLIENT FEEDBACK", heading: { before: "What it is like to ", accent: "work with us." } },
    faq: {
      eyebrow: "FAQ",
      heading: { before: "Questions we hear ", accent: "often." },
      linkLabel: "See packages and pricing",
      linkHref: "/packages",
      items: [
        { question: "What kinds of businesses do you work with?", answer: "We work with established, high-value businesses that want paid media, websites, apps, and search to contribute to qualified leads and sales." },
        { question: "How are your services priced?", answer: "Most services start from a published monthly or one-time price. Projects such as apps, motion, and brand identity are quoted after we understand the scope. Ad spend is always paid directly to the platform and is separate from the management fee." },
        { question: "Do I have to buy advertising and a website together?", answer: "No. You can start with any single service. When channels and pages work together we coordinate them, but each engagement is scoped to what your business needs now." },
        { question: "How quickly will I see results?", answer: "Build work has a clear launch date. Paid media typically needs a few weeks of testing before patterns are reliable, and search visibility compounds over months. We report progress in plain language along the way." },
        { question: "Who owns the accounts, websites, and apps?", answer: "You do. Ad accounts, domains, hosting, store accounts, and source files stay in your name, and we work inside your accounts." },
        { question: "Can we start with a small engagement?", answer: "Yes. Many clients start with one channel or one build, then add services as the results justify them." },
      ],
    },
    finalCta: { heading: { before: "Ready to build your next stage of ", accent: "growth?" }, body: "Tell us about your goals. We'll recommend the right next step.", ctaLabel: "Book a strategy call", ctaHref: "/contact" },
  },
  foundations: { eyebrow: "", title: "Foundations", intro: "", signature: { before: "", accent: "" }, palette: { eyebrow: "", title: "", note: "", swatches: [] }, typography: { eyebrow: "", title: "", note: "", specimens: [] }, logo: { eyebrow: "", title: "", note: "", darkLabel: "", creamLabel: "", fullLabel: "", markLabel: "" }, footer: "" },
} as const;
