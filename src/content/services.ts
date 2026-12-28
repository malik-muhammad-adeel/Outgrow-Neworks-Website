export type ServiceGroup = "Advertise" | "Build" | "Grow";

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceStep = {
  title: string;
  body: string;
};

export type Service = {
  name: string;
  slug: string;
  href: string;
  group: ServiceGroup;
  description: string;
  tagline: string;
  priceLabel: string;
  whatItIs: string;
  bestFor: string;
  whatWeManage: string;
  includes: readonly string[];
  process: readonly ServiceStep[];
  faqs: readonly ServiceFaq[];
  related: readonly string[];
};

export const serviceGroups: { name: ServiceGroup; description: string }[] = [
  { name: "Advertise", description: "Paid media that reaches ready buyers." },
  { name: "Build", description: "Websites, apps, and design built to perform." },
  { name: "Grow", description: "Search, content, and brand systems that compound." },
];

export const services: Service[] = [
  {
    name: "Meta Ads",
    slug: "meta-ads",
    href: "/services/meta-ads",
    group: "Advertise",
    description: "Facebook and Instagram campaigns built around buyers.",
    tagline: "Reach the right buyers on Facebook and Instagram without wasting spend.",
    priceLabel: "From $800 / month",
    whatItIs:
      "Facebook and Instagram campaigns built around buyers, not just audiences.",
    bestFor:
      "Businesses with a clear customer profile and a high-value offer.",
    whatWeManage:
      "Audience strategy, creative direction, campaign structure, monitoring, and optimization.",
    includes: [
      "Facebook and Instagram campaigns built around buyers",
      "Audience strategy and creative direction",
      "Campaign structure and conversion tracking setup",
      "Monitoring and optimization of campaign performance",
      "Monthly reporting tied to business outcomes",
    ],
    process: [
      {
        title: "Diagnose",
        body: "We review your offer, margins, and customer profile, then check the account structure and tracking.",
      },
      {
        title: "Build",
        body: "We map audiences, creative angles, and the campaign structure before anything goes live.",
      },
      {
        title: "Optimize",
        body: "We test creative and audiences, move budget toward what performs, and report in plain language.",
      },
    ],
    faqs: [
      {
        question: "Do you create the ad creative?",
        answer:
          "We direct the creative strategy, write the ad copy, and brief design and video. If you have an in-house creative team, we work with them instead.",
      },
      {
        question: "Who owns the ad account?",
        answer:
          "You do. We work inside your Business Manager and ad account, so your data, audiences, and history stay with your business.",
      },
      {
        question: "How is the monthly fee structured?",
        answer:
          "The starting fee covers strategy and hands-on management. Ad spend is paid directly to the platform and is separate from the management fee.",
      },
    ],
    related: ["google-search-display", "paid-media-strategy", "brand-identity"],
  },
  {
    name: "Google Search & Display",
    slug: "google-search-display",
    href: "/services/google-search-display",
    group: "Advertise",
    description: "Capture demand and stay visible while prospects decide.",
    tagline: "Be there when buyers search, and stay visible while they compare options.",
    priceLabel: "From $1000 / month",
    whatItIs:
      "Search and display campaigns that capture demand and keep your brand visible.",
    bestFor:
      "Businesses with buyers actively searching or comparing options.",
    whatWeManage:
      "Keyword and intent research, ads, landing alignment, tracking, and optimization.",
    includes: [
      "Search and display campaigns that capture demand",
      "Keyword and intent research",
      "Ad copy and landing page alignment",
      "Tracking and optimization setup",
      "Monthly performance reporting",
    ],
    process: [
      {
        title: "Research",
        body: "We map the searches your buyers actually use, check competitors, and confirm tracking is accurate.",
      },
      {
        title: "Launch",
        body: "We build campaigns around intent, write the ads, and align each one with the right landing page.",
      },
      {
        title: "Optimize",
        body: "We review search terms, test messaging, and shift budget toward the campaigns that create qualified inquiries.",
      },
    ],
    faqs: [
      {
        question: "Search or Display first?",
        answer:
          "Most businesses start with Search because it captures existing demand. Display is added when there is a clear reason to build awareness or retarget visitors.",
      },
      {
        question: "Can you manage our existing Google Ads account?",
        answer:
          "Yes. We audit the current structure, tracking, and spend, then recommend what to keep, rebuild, or pause before making changes.",
      },
      {
        question: "Is ad spend included?",
        answer:
          "No. Ad spend goes directly to Google and is separate from the management fee.",
      },
    ],
    related: ["meta-ads", "youtube-ads", "seo-ai-search"],
  },
  {
    name: "YouTube Ads",
    slug: "youtube-ads",
    href: "/services/youtube-ads",
    group: "Advertise",
    description: "Video that builds trust before the first conversation.",
    tagline: "Use video to build trust before a prospect ever books a call.",
    priceLabel: "From $800 / month",
    whatItIs:
      "Video campaigns that build trust before the first conversation.",
    bestFor: "Businesses with a story worth explaining and a clear next step.",
    whatWeManage:
      "Audience targeting, creative direction, campaign setup, tracking, and optimization.",
    includes: [
      "Video campaigns that build trust before conversation",
      "Audience targeting and creative direction",
      "Campaign setup and tracking",
      "Monitoring and optimization",
      "Monthly performance reporting",
    ],
    process: [
      {
        title: "Shape the story",
        body: "We define the one message your video needs to land, who should see it, and what action follows.",
      },
      {
        title: "Set up the campaign",
        body: "We choose formats and audiences, build the campaign, and confirm conversion tracking.",
      },
      {
        title: "Refine",
        body: "We review audience and creative performance, test new hooks, and optimize toward qualified inquiries.",
      },
    ],
    faqs: [
      {
        question: "Do you produce the videos?",
        answer:
          "We can direct the concept, script, and edits, or work with footage you already have. For full production, we bring in our motion and video partners.",
      },
      {
        question: "How long should the videos be?",
        answer:
          "It depends on the message and where the video runs. We usually plan a few lengths from one shoot so you can test what holds attention.",
      },
      {
        question: "Is YouTube better than search ads?",
        answer:
          "They do different jobs. Search captures active demand; YouTube builds familiarity with buyers who are earlier in the process. Many businesses use both.",
      },
    ],
    related: ["google-search-display", "meta-ads", "animation-motion"],
  },
  {
    name: "TikTok Ads",
    slug: "tiktok-ads",
    href: "/services/tiktok-ads",
    group: "Advertise",
    description: "Native creative that reaches new audiences.",
    tagline: "Reach new audiences with creative that belongs on the platform.",
    priceLabel: "Custom quote",
    whatItIs:
      "Native creative that reaches new audiences on TikTok.",
    bestFor:
      "Businesses that can show their offer in a direct, platform-native way.",
    whatWeManage:
      "Creative planning, audience setup, campaign management, and budget optimization.",
    includes: [
      "Creative planning built for the platform",
      "Audience targeting and testing structure",
      "Campaign setup and tracking",
      "Ongoing campaign management",
      "Budget optimization and reporting",
    ],
    process: [
      {
        title: "Plan the creative",
        body: "We identify formats that fit your offer and plan a small batch of native concepts to test.",
      },
      {
        title: "Test",
        body: "We launch with tight audiences and clear tracking so we can see what earns attention.",
      },
      {
        title: "Scale what works",
        body: "We keep the winning concepts running, refresh creative as it wears in, and optimize budget.",
      },
    ],
    faqs: [
      {
        question: "Is TikTok right for every business?",
        answer:
          "Not always. If your buyers are not active there or your offer cannot be shown in a native way, we will tell you before you spend.",
      },
      {
        question: "Do you need a large budget to start?",
        answer:
          "TikTok rewards testing, so we usually start with a clear test budget and a few creative concepts before scaling spend.",
      },
    ],
    related: ["meta-ads", "social-media-management", "animation-motion"],
  },
  {
    name: "LinkedIn Ads",
    slug: "linkedin-ads",
    href: "/services/linkedin-ads",
    group: "Advertise",
    description: "Reach decision-makers by role, industry, and company.",
    tagline: "Put your offer in front of decision-makers by role, industry, and company.",
    priceLabel: "Custom quote",
    whatItIs:
      "Campaigns that reach decision-makers by role, industry, and company.",
    bestFor:
      "Businesses selling to a defined professional audience.",
    whatWeManage:
      "Audience definition, message testing, lead flow coordination, and optimization.",
    includes: [
      "Audience definition by role, industry, and company",
      "Ad messaging and creative direction",
      "Lead form or landing page coordination",
      "Campaign setup and tracking",
      "Ongoing optimization and reporting",
    ],
    process: [
      {
        title: "Define the audience",
        body: "We narrow targeting to the roles and companies that actually make or influence the buying decision.",
      },
      {
        title: "Test the message",
        body: "We run a controlled set of messages and offers so we learn what motivates your buyers.",
      },
      {
        title: "Optimize the lead flow",
        body: "We check how leads are captured and followed up, then optimize toward qualified conversations.",
      },
    ],
    faqs: [
      {
        question: "What kind of businesses benefit most from LinkedIn Ads?",
        answer:
          "B2B and professional services businesses where a handful of the right conversations can justify the spend.",
      },
      {
        question: "Do you handle lead follow-up?",
        answer:
          "We coordinate the handoff to your team or CRM, and we help set up the response process so leads do not go cold.",
      },
    ],
    related: ["meta-ads", "paid-media-strategy", "brand-identity"],
  },
  {
    name: "Paid Media Strategy",
    slug: "paid-media-strategy",
    href: "/services/paid-media-strategy",
    group: "Advertise",
    description: "Planning and optimization tied to business outcomes.",
    tagline: "A channel plan and measurement setup tied to the numbers that matter.",
    priceLabel: "Custom quote",
    whatItIs:
      "Planning, monitoring, and optimization tied to business outcomes.",
    bestFor:
      "Teams that want paid media measured against qualified leads and sales.",
    whatWeManage:
      "Channel planning, budget allocation, measurement setup, reporting, and improvement.",
    includes: [
      "Channel and budget plan built around your goals",
      "Measurement and attribution setup",
      "Campaign oversight across channels",
      "Ongoing optimization and testing priorities",
      "Plain-language reporting and quarterly reviews",
    ],
    process: [
      {
        title: "Map the economics",
        body: "We start with your margins, close rate, and capacity to determine what a qualified lead is worth.",
      },
      {
        title: "Build the plan",
        body: "We assign channels and budgets to the jobs they do best, with a clear measurement plan.",
      },
      {
        title: "Run the review loop",
        body: "We hold regular optimization and reporting reviews so decisions stay tied to business outcomes.",
      },
    ],
    faqs: [
      {
        question: "Can we hire strategy without campaign management?",
        answer:
          "Yes. Some teams need a clear plan, tracking setup, and periodic reviews while their in-house team runs day-to-day campaigns.",
      },
      {
        question: "Which channels do you plan across?",
        answer:
          "Primarily Meta, Google Search and Display, YouTube, TikTok, and LinkedIn. We will also tell you when a channel is not worth your budget.",
      },
    ],
    related: ["meta-ads", "google-search-display", "seo-ai-search"],
  },
  {
    name: "Custom Websites",
    slug: "custom-websites",
    href: "/services/custom-websites",
    group: "Build",
    description: "Fast sites built to convert.",
    tagline: "A fast, custom-built website designed to turn visitors into qualified inquiries.",
    priceLabel: "From $799 one-time",
    whatItIs:
      "Fast, custom-built sites designed around your offer and built to convert.",
    bestFor:
      "Businesses needing a professional online presence and a site that reflects the quality of their work.",
    whatWeManage:
      "Full site build from discovery and strategy through design, development, and launch.",
    includes: [
      "Discovery and site strategy",
      "Professional page design built around your brand",
      "Custom development from design to launch",
      "Lead capture form and contact flow",
      "Launch setup and handover",
    ],
    process: [
      {
        title: "Plan",
        body: "We map the pages, visitor questions, and the actions that matter before any design starts.",
      },
      {
        title: "Design & build",
        body: "We design the pages and build them by hand for speed, clarity, and easy maintenance.",
      },
      {
        title: "Launch & handover",
        body: "We test on real phones, check forms and tracking, and walk you through how to update the site.",
      },
    ],
    faqs: [
      {
        question: "How long does a custom website take?",
        answer:
          "Most sites take a few weeks from the kickoff call to launch. The exact timeline depends on the number of pages and how quickly feedback comes back.",
      },
      {
        question: "Will I be able to update the site myself?",
        answer:
          "Yes. We build a content setup that fits your team and record a short walkthrough video at handover.",
      },
      {
        question: "Do you keep the site after launch?",
        answer:
          "You own the site, domain, and hosting account. Ongoing care is optional through our add-ons and retainers.",
      },
    ],
    related: ["wordpress-shopify-wix", "ui-ux-design", "seo-ai-search"],
  },
  {
    name: "WordPress, Shopify & Wix",
    slug: "wordpress-shopify-wix",
    href: "/services/wordpress-shopify-wix",
    group: "Build",
    description: "Flexible CMS and store builds on proven platforms.",
    tagline: "A store or site your team can edit easily, built on a platform you trust.",
    priceLabel: "From $749 / month",
    whatItIs:
      "Custom-branded stores and business sites on WordPress, Shopify, or Wix.",
    bestFor:
      "Businesses that need a CMS or store their team can update without touching code.",
    whatWeManage:
      "Platform setup, theme configuration, content migration, and ongoing management.",
    includes: [
      "Platform setup and configuration",
      "Custom-branded theme or template setup",
      "Content or product migration",
      "Plugin and app selection",
      "Ongoing monthly management and updates",
    ],
    process: [
      {
        title: "Choose the platform",
        body: "We recommend WordPress, Shopify, or Wix based on what you sell, how your team works, and your budget.",
      },
      {
        title: "Build & migrate",
        body: "We configure the theme, move your content or products, and set up the pages and checkout flows.",
      },
      {
        title: "Launch & manage",
        body: "We test, train your team, and handle ongoing updates and improvements each month.",
      },
    ],
    faqs: [
      {
        question: "Which platform is right for me?",
        answer:
          "WordPress suits content-heavy business sites, Shopify fits stores and product catalogs, and Wix works for simpler sites that need fast self-editing. We will recommend one after learning about your needs.",
      },
      {
        question: "Can you migrate my current site?",
        answer:
          "Yes. We move content and products over, preserve search visibility where possible, and check redirects before launch.",
      },
      {
        question: "What does the monthly fee cover?",
        answer:
          "Ongoing management: updates, small content changes, plugin or app upkeep, and performance checks. Platform and hosting fees are separate.",
      },
    ],
    related: ["custom-websites", "ui-ux-design", "seo-ai-search"],
  },
  {
    name: "iOS & Android Apps",
    slug: "mobile-apps",
    href: "/services/mobile-apps",
    group: "Build",
    description: "Mobile products designed for real use.",
    tagline: "Mobile products designed for real use, from concept to store launch.",
    priceLabel: "From $1749 one-time",
    whatItIs:
      "iOS and Android apps built around a focused, useful product experience.",
    bestFor:
      "Businesses needing an iPhone or Android app for customers, staff, or members.",
    whatWeManage:
      "Full app build from concept and UI/UX through development and store launch.",
    includes: [
      "Product scoping and feature prioritization",
      "UI/UX design for a focused first version",
      "iOS or Android development",
      "Testing and quality checks",
      "App Store or Google Play launch support",
    ],
    process: [
      {
        title: "Scope",
        body: "We define the smallest useful version, the key user flows, and what can wait for a later release.",
      },
      {
        title: "Design & build",
        body: "We design the screens and build the app in weekly milestones you can review as it takes shape.",
      },
      {
        title: "Test & launch",
        body: "We test on real devices, prepare the store listing, and support you through store submission.",
      },
    ],
    faqs: [
      {
        question: "Should we build for iOS or Android first?",
        answer:
          "It depends on your users. When budget allows, we look at a shared codebase so one build can support both stores.",
      },
      {
        question: "Who owns the app and the store accounts?",
        answer:
          "You do. The app is published under your developer accounts, and you receive the source code at handover.",
      },
      {
        question: "Can you maintain the app after launch?",
        answer:
          "Yes. Our Mobile App Maintenance add-on covers OS updates, bug fixes, and small improvements each month.",
      },
    ],
    related: ["ui-ux-design", "custom-websites", "brand-identity"],
  },
  {
    name: "UI/UX Design",
    slug: "ui-ux-design",
    href: "/services/ui-ux-design",
    group: "Build",
    description: "Clear interfaces that make every action easier.",
    tagline: "Clear interfaces that make every action easier and every screen faster to understand.",
    priceLabel: "Custom quote",
    whatItIs:
      "Interface design and user experience work for websites, apps, and digital products.",
    bestFor:
      "Teams that need a clear, usable design before development starts, or an existing product that feels harder to use than it should.",
    whatWeManage:
      "User flows, wireframes, page or app screens, prototypes, and developer handoff.",
    includes: [
      "User flows and information architecture",
      "Wireframes and page or app screens",
      "Clickable prototype for review",
      "Reusable design system and components",
      "Developer-ready handoff files",
    ],
    process: [
      {
        title: "Map the experience",
        body: "We look at the user's goal, the steps they take, and where confusion or drop-off happens.",
      },
      {
        title: "Design",
        body: "We explore layouts, hierarchy, and interactions, then refine the direction you choose.",
      },
      {
        title: "Validate & hand off",
        body: "We test the prototype, tighten the details, and prepare files your developers can build from.",
      },
    ],
    faqs: [
      {
        question: "Can we hire you for design only?",
        answer:
          "Yes. We can deliver the design system and developer-ready files, or carry the design through build with our web or app teams.",
      },
      {
        question: "Do you redesign existing products?",
        answer:
          "Yes. We start by reviewing how the product is used today so we improve real friction instead of changing things for the sake of it.",
      },
    ],
    related: ["custom-websites", "mobile-apps", "brand-identity"],
  },
  {
    name: "SEO & AI Search (GEO)",
    slug: "seo-ai-search",
    href: "/services/seo-ai-search",
    group: "Grow",
    description: "Organic visibility across search and AI answers.",
    tagline: "Show up on Google and in AI answers when buyers research their next move.",
    priceLabel: "From $749 / month",
    whatItIs:
      "Organic search work that helps you appear in Google results, local maps, and AI-generated answers.",
    bestFor:
      "Businesses wanting sustained visibility in search and AI answers without relying only on paid traffic.",
    whatWeManage:
      "Research, technical fixes, content structure, monitoring, and optimization.",
    includes: [
      "Keyword, local, and AI search research",
      "Technical and on-page cleanup",
      "Service and location page structure",
      "AI-extractable content structure",
      "Monthly monitoring and reporting in plain language",
    ],
    process: [
      {
        title: "Audit",
        body: "We review your site, current rankings, local listings, and how AI tools describe your business.",
      },
      {
        title: "Fix & structure",
        body: "We fix technical gaps, organize service and location pages, and make your proof easy for search engines and AI to read.",
      },
      {
        title: "Compound",
        body: "We track visibility, refresh key pages, and report progress in plain language each month.",
      },
    ],
    faqs: [
      {
        question: "What is AI search (GEO)?",
        answer:
          "Generative engine optimization means structuring your content and reputation so AI tools like ChatGPT, Google's AI overviews, and Copilot can accurately cite your business when buyers ask questions.",
      },
      {
        question: "How long does SEO take?",
        answer:
          "Search visibility builds over months, not days. We prioritize technical and high-intent fixes first, then report what is moving each month.",
      },
      {
        question: "Do you require a long contract?",
        answer:
          "We recommend planning for at least a few months so work has time to compound, but work continues month to month.",
      },
    ],
    related: ["custom-websites", "google-search-display", "brand-identity"],
  },
  {
    name: "Social Media Management",
    slug: "social-media-management",
    href: "/services/social-media-management",
    group: "Grow",
    description: "Consistent social presence with a clear point of view.",
    tagline: "A consistent social presence that keeps your brand active and trusted.",
    priceLabel: "Custom quote",
    whatItIs:
      "Ongoing planning, creation, and publishing for your social channels.",
    bestFor:
      "Businesses that want a steady, on-brand presence without building an in-house content team.",
    whatWeManage:
      "Content calendar, graphics and captions, posting, community management, and reporting.",
    includes: [
      "Content pillars and monthly calendar",
      "Custom graphics and short-form copy",
      "Scheduled publishing",
      "Community management and engagement",
      "Monthly performance reporting",
    ],
    process: [
      {
        title: "Plan",
        body: "We define the themes your audience cares about and agree on a monthly content calendar.",
      },
      {
        title: "Create",
        body: "We design the visuals, write the captions, and schedule the posts for your approval.",
      },
      {
        title: "Review",
        body: "We check what was saved, shared, and clicked, then adjust the next month's plan.",
      },
    ],
    faqs: [
      {
        question: "Which platforms do you manage?",
        answer:
          "Most often Facebook, Instagram, and LinkedIn. We recommend the short list that fits your buyers instead of spreading effort everywhere.",
      },
      {
        question: "Do we approve posts before they go live?",
        answer:
          "Yes. You review the calendar and posts ahead of time, and we adjust anything that does not sound like your business.",
      },
    ],
    related: ["tiktok-ads", "meta-ads", "animation-motion"],
  },
  {
    name: "2D Animation & Motion",
    slug: "animation-motion",
    href: "/services/animation-motion",
    group: "Grow",
    description: "Motion that explains, launches, and stands out.",
    tagline: "Motion that explains your product, launches an offer, and stands out.",
    priceLabel: "Custom quote",
    whatItIs:
      "Short-form 2D explainers, product animations, and animated brand moments.",
    bestFor:
      "Businesses that need to explain a product, service, or idea quickly and clearly.",
    whatWeManage:
      "Storyboard, 2D animation production, revisions, and final video delivery.",
    includes: [
      "Concept and storyboard",
      "2D animation production",
      "Sound design and voiceover coordination",
      "Revision rounds",
      "Multi-format delivery for web and social",
    ],
    process: [
      {
        title: "Script & storyboard",
        body: "We agree on the message, sequence, and visual direction before production starts.",
      },
      {
        title: "Animate",
        body: "We bring the board to life with clean motion, sound, and pacing built for the target channel.",
      },
      {
        title: "Deliver",
        body: "We export the final cuts in the sizes you need and hand over the files.",
      },
    ],
    faqs: [
      {
        question: "What formats will we receive?",
        answer:
          "The final video plus versions sized for your website, YouTube, and social channels, in web-optimized files.",
      },
      {
        question: "How is pricing calculated?",
        answer:
          "It depends on the length, complexity, and number of scenes. You receive a fixed quote after the brief and storyboard are agreed.",
      },
    ],
    related: ["brand-identity", "youtube-ads", "social-media-management"],
  },
  {
    name: "Brand Identity",
    slug: "brand-identity",
    href: "/services/brand-identity",
    group: "Grow",
    description: "A visual identity people recognize and trust.",
    tagline: "One identity, used everywhere, so your business is easy to recognize and trust.",
    priceLabel: "Custom quote",
    whatItIs:
      "A visual identity system: logo, color, typography, and guidelines for using them consistently.",
    bestFor:
      "Businesses that are launching, rebranding, or looking inconsistent across their website, social, and sales materials.",
    whatWeManage:
      "Discovery, logo and lockup system, color and typography rules, brand guidelines, and core templates.",
    includes: [
      "Brand discovery and visual direction",
      "Primary logo and lockup system",
      "Color palette and typography hierarchy",
      "Voice and messaging guidelines",
      "Practical brand guidelines and starter templates",
    ],
    process: [
      {
        title: "Discover",
        body: "We learn how your business wants to be seen, who it serves, and how it differs from competitors.",
      },
      {
        title: "Design",
        body: "We explore visual directions, refine the chosen route, and build out the full system.",
      },
      {
        title: "Hand over",
        body: "We package the files, guidelines, and templates so your team and partners stay consistent.",
      },
    ],
    faqs: [
      {
        question: "Will we receive editable source files?",
        answer:
          "Yes. You receive the logo files, vector sources, color codes, typography rules, and the guidelines document.",
      },
      {
        question: "How long does a brand identity project take?",
        answer:
          "Most projects take a few weeks, depending on the number of directions and how quickly feedback comes back.",
      },
    ],
    related: ["custom-websites", "ui-ux-design", "social-media-management"],
  },
  {
    name: "White-label for Agencies",
    slug: "white-label",
    href: "/white-label",
    group: "Grow",
    description: "Delivery support behind your agency brand.",
    tagline: "A reliable design and development team working behind your agency brand.",
    priceLabel: "Wholesale rates",
    whatItIs:
      "White-label design and development delivered under your agency's brand.",
    bestFor:
      "Marketing, creative, and digital agencies that need dependable delivery capacity without hiring in-house.",
    whatWeManage:
      "Scoping, design, development, quality checks, and handover on a project or ongoing basis.",
    includes: [
      "White-label websites, stores, and web apps",
      "Dedicated project coordination",
      "NDA and client protection on request",
      "Milestone updates and quality checks",
      "Complete handover files and documentation",
    ],
    process: [
      {
        title: "Brief",
        body: "You share the scope, designs, and timeline. We confirm feasibility and send a wholesale quote.",
      },
      {
        title: "Build",
        body: "We develop under your brand, with regular milestone updates and QA before anything reaches your client.",
      },
      {
        title: "Handover",
        body: "We deliver the finished files, access, and documentation for your team to hand over or manage.",
      },
    ],
    faqs: [
      {
        question: "Will you contact our clients directly?",
        answer:
          "No. We communicate through your agency unless you explicitly ask us to join a call or email thread.",
      },
      {
        question: "Can we sign an NDA?",
        answer: "Yes. We are happy to sign your NDA before the first brief.",
      },
      {
        question: "Do you take on individual projects or ongoing work?",
        answer:
          "Both. You can send one-off projects or set up a monthly capacity arrangement.",
      },
    ],
    related: ["custom-websites", "wordpress-shopify-wix", "ui-ux-design"],
  },
];

export const servicesByGroup = serviceGroups.map((group) => ({
  ...group,
  items: services.filter((service) => service.group === group.name),
}));

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
