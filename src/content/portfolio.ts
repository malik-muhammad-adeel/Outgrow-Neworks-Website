import type { HeadingCopy, SeoCopy } from "@/content/site";

export type ProjectCategory = "Websites" | "Web Design" | "Mobile Apps";

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  concept?: boolean;
  summary: string;
  description: readonly string[];
  cover: ProjectImage | null;
  gallery: readonly ProjectImage[];
  highlights?: readonly string[];
  links?: readonly ProjectLink[];
  serviceSlugs: readonly string[];
  featured?: boolean;
};

export const projectCategories: readonly ProjectCategory[] = [
  "Websites",
  "Web Design",
  "Mobile Apps",
];

const img = (path: string, width: number, height: number, alt = ""): ProjectImage => ({
  src: `/portfolio/${path}`,
  width,
  height,
  alt,
});

// TODO(owner): SEO and Paid Ads work exists in Portfolio/SEO Portfolio and
// Portfolio/Ads Portfolio, but those screenshots are intentionally kept off the
// public site and out of git until the owner approves publishing them. When
// approved, add the images under public/portfolio/, the categories, and the
// projects below.
export const portfolioProjects: readonly Project[] = [
  {
    slug: "test-master",
    title: "Test Master",
    category: "Mobile Apps",
    summary: "A test-preparation app for practising MCQs, timed quizzes, and reviewing results.",
    description: [
      "Test Master is an exam-preparation app built around multiple-choice practice. Students choose a subject and question count, set a time limit, and work through quizzes with instant feedback.",
      "The screens show the full practice loop: quiz setup, a timed test in progress, skipped questions, answer review with explanations, and a results summary with scores and progress tracking.",
    ],
    cover: img("apps/test-master/cover.webp", 960, 720),
    gallery: [
      img("apps/test-master/01.webp", 714, 1599, "Test Master How to Use screen with Test Review details"),
      img("apps/test-master/02.webp", 714, 1599, "Practice Settings screen for choosing the number of MCQs and time duration"),
      img("apps/test-master/03.webp", 714, 1599, "Test Review screen showing multiple-choice questions with correct and incorrect answers marked"),
      img("apps/test-master/04.webp", 714, 1599, "Practice Result screen showing 0 correct answers out of 10 and a 0% score"),
      img("apps/test-master/05.webp", 714, 1599, "Timed quiz screen with question 1 of 60 and multiple-choice options"),
      img("apps/test-master/06.webp", 714, 1599, "Pedagogy subject selection screen listing Educational Psychology and Curriculum and Instruction"),
      img("apps/test-master/07.webp", 714, 1599, "Skipped Questions screen listing 23 skipped questions"),
      img("apps/test-master/08.webp", 714, 1599, "Test Master welcome screen with app features and a Let's Start button"),
    ],
    highlights: [
      "1,000+ questions",
      "Randomized quizzes every time",
      "Instant results and feedback",
      "Offline access to MCQs",
      "Practice settings from 10 to 200 MCQs and 15 to 120 minutes",
      "Answer review with explanations and a skipped-question list",
      "Progress tracking across multiple tests",
    ],
    serviceSlugs: ["mobile-apps", "ui-ux-design"],
    featured: true,
  },
  {
    slug: "figma-to-wordpress",
    title: "Figma to WordPress Websites",
    category: "Websites",
    summary: "A collection of live websites designed in Figma and built on WordPress.",
    description: [
      "A collection of live websites spanning fitness, retail, professional services, and more. Each site was designed in Figma and built on WordPress.",
    ],
    cover: null,
    gallery: [],
    links: [
      { label: "anytimefitness.com", href: "https://www.anytimefitness.com/" },
      { label: "fitnessfirst.com.au", href: "https://www.fitnessfirst.com.au/" },
      { label: "plusfitness.com.au", href: "https://www.plusfitness.com.au/" },
      { label: "archer.com", href: "https://archer.com/" },
      { label: "openviewpartners.com", href: "https://openviewpartners.com/" },
      { label: "spottedbylocals.com", href: "https://www.spottedbylocals.com/" },
      { label: "cheapflights.com", href: "https://www.cheapflights.com/" },
      { label: "dazzlingbeautysalon.com", href: "https://dazzlingbeautysalon.com/" },
      { label: "kratomgala.com", href: "https://kratomgala.com/" },
      { label: "fluidfillmatic.nl", href: "https://www.fluidfillmatic.nl/" },
      { label: "inktuitive.com", href: "https://inktuitive.com/" },
      { label: "ikonick.com", href: "https://ikonick.com/" },
      { label: "stewart.com/en", href: "https://www.stewart.com/en" },
      { label: "almwest.com.au", href: "https://almwest.com.au/" },
      { label: "mediarise.nl", href: "https://mediarise.nl" },
      { label: "eiffelsolutions.fr", href: "https://eiffelsolutions.fr" },
      { label: "foworks.com.tr", href: "https://foworks.com.tr/" },
      { label: "universalstore.com", href: "https://www.universalstore.com/" },
      { label: "iel-bd.com", href: "https://iel-bd.com/" },
      { label: "royalcyber.com", href: "https://www.royalcyber.com/" },
      { label: "myfoxhouse.com", href: "https://www.myfoxhouse.com/" },
      { label: "dexteritytech.com.au", href: "https://dexteritytech.com.au/" },
      { label: "akla.com.pk", href: "https://akla.com.pk/" },
      { label: "hmco.com.pk", href: "https://hmco.com.pk/" },
      { label: "drakebay.com", href: "https://drakebay.com/" },
      { label: "testingpartners.com", href: "https://testingpartners.com/" },
      { label: "mcocmercservice.com", href: "https://mcocmercservice.com/" },
      { label: "ponceletsmechanicalinc.ca", href: "https://ponceletsmechanicalinc.ca/" },
      { label: "thelroom.com", href: "https://www.thelroom.com/" },
      { label: "myassignment-services.com", href: "https://www.myassignment-services.com" },
      { label: "packaging-depot.com", href: "https://packaging-depot.com/" },
      { label: "ziaroyal.com", href: "http://ziaroyal.com/" },
    ],
    serviceSlugs: ["wordpress-shopify-wix", "ui-ux-design"],
  },
  {
    slug: "pure-lite",
    title: "Pure Lite",
    category: "Web Design",
    concept: true,
    summary: "A black-and-white brand and packaging concept for a dark beer.",
    description: [
      "A visual identity concept for a dark beer brand, presented through poster and packaging layouts.",
      "High-contrast black-and-white photography is paired with bold type and flowing line marks.",
    ],
    cover: img("web-design/pure-lite/cover.webp", 960, 720),
    gallery: [
      img(
        "web-design/pure-lite/01.webp",
        1280,
        1122,
        "Pure Lite concept showing posters and bottle packaging for a dark beer brand",
      ),
    ],
    highlights: [
      "Poster layouts built around a bold black-and-white palette",
      "Bottle label and packaging concepts",
      "Flowing line marks used across the layouts",
    ],
    serviceSlugs: ["ui-ux-design"],
    featured: true,
  },
  {
    slug: "ludo-safari",
    title: "Ludo Safari",
    category: "Mobile Apps",
    summary: "A Ludo game app with login, wallet, challenges, referral, support, and leaderboard screens.",
    description: [
      "Ludo Safari is a mobile Ludo game. The app covers account creation, wallet and coin management, live and classic challenges, referrals, and leaderboards.",
      "The screens in this set show the splash and login flow, profile and wallet screens, add-coins options, support and terms screens, and in-app leaderboards.",
    ],
    cover: img("apps/ludo-safari/cover.webp", 960, 720),
    gallery: [
      img("apps/ludo-safari/01.webp", 571, 1280, "Ludo Safari splash screen"),
      img("apps/ludo-safari/02.webp", 571, 1280, "Ludo Safari home screen with a daily zero percent commission popup"),
      img("apps/ludo-safari/03.webp", 571, 1280, "Ludo Safari side menu with Home, Profile, Wallet, and other options"),
      img("apps/ludo-safari/04.webp", 571, 1280, "Ludo Safari player profile screen"),
      img("apps/ludo-safari/05.webp", 571, 1280, "Ludo Safari login screen with mobile number field"),
      img("apps/ludo-safari/06.webp", 571, 1280, "Ludo Safari wallet screen with balance and recent transactions"),
      img("apps/ludo-safari/07.webp", 571, 1280, "Ludo Safari add coins screen"),
      img("apps/ludo-safari/08.webp", 571, 1280, "Ludo Safari update profile screen"),
      img("apps/ludo-safari/09.webp", 571, 1280, "Ludo Safari wallet screen showing payment and withdrawal methods"),
      img("apps/ludo-safari/10.webp", 571, 1280, "Ludo Safari support screen with deposit, withdrawal, and play issue options"),
      img("apps/ludo-safari/11.webp", 571, 1280, "Ludo Safari add coins screen showing a UPI QR code"),
      img("apps/ludo-safari/12.webp", 571, 1280, "Ludo Safari My Challenges screen"),
      img("apps/ludo-safari/13.webp", 571, 1280, "Ludo Safari Live Challenges screen"),
      img("apps/ludo-safari/14.webp", 571, 1280, "Ludo Safari Refer and Earn screen"),
      img("apps/ludo-safari/15.webp", 571, 1280, "Ludo Safari Terms of Service screen"),
      img("apps/ludo-safari/16.webp", 571, 1280, "Ludo Safari leaderboard screen"),
    ],
    highlights: [
      "Classic Ludo board gameplay",
      "Mobile number login, profile, and wallet",
      "Add-coins and withdrawal flows",
      "Refer and earn, leaderboard, and challenge screens",
      "In-app support, game rates, and terms",
    ],
    serviceSlugs: ["mobile-apps", "ui-ux-design"],
    featured: true,
  },
  {
    slug: "ecommerce",
    title: "Ecommerce Websites",
    category: "Websites",
    summary: "Live online stores across lighting, fashion, furniture, food, jewellery, and more.",
    description: [
      "A selection of live online stores across lighting, fashion, furniture, food, jewellery, laptops, and art supplies.",
    ],
    cover: null,
    gallery: [],
    links: [
      { label: "gksaver.com", href: "https://gksaver.com/" },
      { label: "albalighting.pk", href: "https://albalighting.pk/" },
      { label: "sirasonline.co.uk", href: "https://www.sirasonline.co.uk/" },
      { label: "kfurniture.co.uk", href: "https://www.kfurniture.co.uk/" },
      { label: "primemeats.pk", href: "https://www.primemeats.pk/" },
      { label: "almasjewelers.com", href: "https://www.almasjewelers.com/" },
      { label: "walkeaze.com", href: "https://walkeaze.com/" },
      { label: "paklap.pk", href: "https://www.paklap.pk/" },
      { label: "rajasahib.com", href: "https://www.rajasahib.com/" },
      { label: "parasartfever.com", href: "https://www.parasartfever.com/" },
      { label: "s-amden.com", href: "https://www.s-amden.com/" },
    ],
    serviceSlugs: ["wordpress-shopify-wix", "ui-ux-design"],
  },
  {
    slug: "s3r-security",
    title: "S3R Security",
    category: "Web Design",
    concept: true,
    summary: "A long-form product landing-page concept for an integrated AI security ecosystem.",
    description: [
      "A landing-page concept for S3R, an integrated AI security ecosystem.",
      "The page walks through the hardware and response workflow: an alarm pod, door sensor, and smart plug, followed by a three-step dispatch process and a centralised monitoring centre.",
    ],
    cover: img("web-design/s3r-security/cover.webp", 960, 720),
    gallery: [
      img(
        "web-design/s3r-security/01.webp",
        946,
        1549,
        "S3R Security concept showing a long-form product landing page for an integrated AI security ecosystem",
      ),
    ],
    highlights: [
      "Alarm Pod, Door Sensor, and SensePlug product sections",
      "Three-step dispatch overview",
      "Emergency response workflow and centralised monitoring section",
    ],
    serviceSlugs: ["ui-ux-design"],
    featured: true,
  },
  {
    slug: "restaurants",
    title: "Restaurant Websites",
    category: "Websites",
    summary: "Live websites for restaurants and cafes.",
    description: ["A selection of live websites for restaurants and cafes."],
    cover: null,
    gallery: [],
    links: [
      { label: "tandoor.pk", href: "https://www.tandoor.pk/" },
      { label: "caffepraha.com", href: "https://www.caffepraha.com/" },
      { label: "theorangery.uk", href: "https://www.theorangery.uk/" },
      { label: "mughalsrestaurant.uk", href: "https://www.mughalsrestaurant.uk/" },
    ],
    serviceSlugs: ["custom-websites", "ui-ux-design"],
  },
  {
    slug: "auto-os-dropshipping",
    title: "AUTO OS Dropshipping",
    category: "Web Design",
    concept: true,
    summary: "An orange-and-yellow landing-page concept for an automated dropshipping platform.",
    description: [
      "A landing-page concept for an all-in-one dropshipping and e-commerce automation platform.",
      "The design uses a warm orange-to-yellow palette and includes a hero with app mockups, plan cards, growth charts, and feature sections.",
    ],
    cover: img("web-design/auto-os-dropshipping/cover.webp", 960, 720),
    gallery: [
      img(
        "web-design/auto-os-dropshipping/01.webp",
        946,
        1549,
        "AUTO OS Dropshipping concept showing an orange and yellow landing page with plans, charts, and feature sections",
      ),
    ],
    highlights: [
      "Orange-to-yellow hero with app mockups",
      "Plan cards and growth charts",
      "Feature sections across a long landing page",
    ],
    serviceSlugs: ["ui-ux-design"],
  },
  {
    slug: "dental",
    title: "Dental Websites",
    category: "Websites",
    summary: "Live websites for dental practices and clinics.",
    description: ["A selection of live websites for dental practices and clinics."],
    cover: null,
    gallery: [],
    links: [
      { label: "cowgatedental.com", href: "https://www.cowgatedental.com/" },
      { label: "gatleyparkdental.co.uk", href: "https://www.gatleyparkdental.co.uk/" },
      { label: "perfectsmileclinic.co.uk", href: "https://www.perfectsmileclinic.co.uk/" },
      { label: "southparkdentalpractice.co.uk", href: "https://www.southparkdentalpractice.co.uk/" },
      { label: "bridgestreetdentalotley.co.uk", href: "https://www.bridgestreetdentalotley.co.uk/" },
    ],
    serviceSlugs: ["custom-websites", "ui-ux-design"],
  },
  {
    slug: "beginner-ui",
    title: "Beginner's UI",
    category: "Web Design",
    concept: true,
    summary: "A dark, purple-accented course landing page concept for beginner designers.",
    description: [
      "A landing page concept for an online course platform aimed at beginner designers.",
      "The layout combines a course hero, stat counters, mentor spotlights, learner feedback, course cards, and a newsletter sign-up.",
    ],
    cover: img("web-design/beginner-ui/cover.webp", 960, 720),
    gallery: [
      img(
        "web-design/beginner-ui/01.webp",
        1200,
        630,
        "Beginner's UI concept showing the course landing page on desktop and mobile screens",
      ),
    ],
    highlights: [
      "Hero with desktop and mobile course layouts",
      "Course cards, learner feedback, and mentor spotlights",
      "Newsletter sign-up section",
    ],
    serviceSlugs: ["ui-ux-design"],
  },
  {
    slug: "property-construction",
    title: "Property & Construction Websites",
    category: "Websites",
    summary: "Live websites for property and real-estate businesses.",
    description: ["A selection of live websites for property and real-estate businesses."],
    cover: null,
    gallery: [],
    links: [
      { label: "ibrahimheaven.com", href: "https://ibrahimheaven.com/" },
      { label: "salwaproperties.com", href: "https://www.salwaproperties.com/" },
    ],
    serviceSlugs: ["custom-websites", "ui-ux-design"],
  },
  {
    slug: "dark-x",
    title: "Dark X",
    category: "Web Design",
    concept: true,
    summary: "A dark fintech website concept with bold metrics and a red accent.",
    description: [
      "A website concept for a finance platform, built around a mission to democratize finance.",
      "The page pairs a dark interface with a red accent, a metrics row, an investing explainer, and article cards.",
    ],
    cover: img("web-design/dark-x/cover.webp", 960, 720),
    gallery: [
      img(
        "web-design/dark-x/01.webp",
        1280,
        718,
        "Dark X concept showing a fintech landing page with metrics and article cards",
      ),
    ],
    highlights: [
      "Mission-led hero with a metrics row",
      "Investing explainer and article cards",
      "Red accent on a dark interface",
    ],
    serviceSlugs: ["ui-ux-design"],
  },
  {
    slug: "consultancy-agency",
    title: "Consultancy & Agency Websites",
    category: "Websites",
    summary: "Live websites for consultancies, agencies, and service businesses.",
    description: ["A selection of live websites for consultancies, agencies, and service businesses."],
    cover: null,
    gallery: [],
    links: [
      { label: "xpertswebdesign.co.uk", href: "https://xpertswebdesign.co.uk/" },
      { label: "reliablepaints.pk", href: "https://reliablepaints.pk/" },
      { label: "th3consulting.com", href: "https://th3consulting.com/" },
      { label: "bondadvertising.com.pk", href: "https://bondadvertising.com.pk/" },
      { label: "merkzdigital.com", href: "https://www.merkzdigital.com/" },
      { label: "esolution247.co.uk", href: "https://www.esolution247.co.uk/" },
    ],
    serviceSlugs: ["custom-websites", "ui-ux-design"],
  },
  {
    slug: "ez-network-solution",
    title: "EZ Network Solution",
    category: "Web Design",
    concept: true,
    summary: "A dark, security-themed website concept for an IT solutions company.",
    description: [
      "A website concept for EZ Network Solution, an IT and cybersecurity services company.",
      "The layout uses a dark network theme with a hero illustration, company and services sections, an FAQ block, and a contact form.",
    ],
    cover: img("web-design/ez-network-solution/cover.webp", 960, 720),
    gallery: [
      img(
        "web-design/ez-network-solution/01.webp",
        946,
        1549,
        "EZ Network Solution concept showing the top of the dark landing page",
      ),
      img(
        "web-design/ez-network-solution/02.webp",
        946,
        1549,
        "EZ Network Solution concept showing the middle sections of the dark landing page",
      ),
      img(
        "web-design/ez-network-solution/03.webp",
        946,
        1549,
        "EZ Network Solution concept showing the FAQ and contact sections of the dark landing page",
      ),
    ],
    highlights: [
      "Hero with network illustration",
      "Who we are, about, and services sections",
      "FAQ and contact form layouts",
    ],
    serviceSlugs: ["ui-ux-design"],
    featured: true,
  },
  {
    slug: "miscellaneous",
    title: "Miscellaneous Websites",
    category: "Websites",
    summary: "A mix of live websites across hospitality, legal services, personal brands, and products.",
    description: [
      "A mix of live websites from different industries, from hospitality and legal services to personal brands and product businesses.",
    ],
    cover: null,
    gallery: [],
    links: [
      { label: "yasinandco.com", href: "https://www.yasinandco.com/" },
      { label: "alamgeer.co.uk", href: "https://alamgeer.co.uk/" },
      { label: "faisalhairdressers.co.uk", href: "https://www.faisalhairdressers.co.uk/" },
      { label: "hondapower.net.pk", href: "https://hondapower.net.pk/" },
      { label: "poaonline.ae", href: "https://poaonline.ae/" },
      { label: "shagufta-sultana-portfolio.vercel.app", href: "https://shagufta-sultana-portfolio.vercel.app/" },
      { label: "guiding-your-healing.vercel.app", href: "https://guiding-your-healing.vercel.app/" },
      { label: "toolkit.law", href: "https://www.toolkit.law/" },
      { label: "globalworks.vercel.app", href: "https://globalworks.vercel.app/" },
      { label: "videohut-framer.vercel.app", href: "https://videohut-framer.vercel.app/" },
      { label: "getducked.com", href: "https://www.getducked.com/" },
      { label: "smartkoshk.com", href: "https://smartkoshk.com/" },
      { label: "happyandpolly.com", href: "https://happyandpolly.com/" },
      { label: "getfussy.com", href: "https://www.getfussy.com/" },
      { label: "blackpetals.us", href: "https://blackpetals.us/" },
      { label: "cottontreeicecreamery.com.au", href: "https://www.cottontreeicecreamery.com.au/" },
      { label: "rv-unlimited.com", href: "https://www.rv-unlimited.com/" },
      { label: "celibery.com", href: "https://celibery.com/" },
    ],
    serviceSlugs: ["custom-websites", "ui-ux-design"],
  },
  {
    slug: "webiso-template",
    title: "Webiso Template",
    category: "Web Design",
    concept: true,
    summary: "A promotional concept for the Webiso Elementor template and its feature set.",
    description: [
      "A promotional layout concept for the Webiso Elementor template.",
      "The piece presents the template's listed features: responsive and mobile-friendly design, an SEO-friendly build, 12+ pre-built templates, and no coding required.",
    ],
    cover: img("web-design/webiso-template/cover.webp", 960, 720),
    gallery: [
      img(
        "web-design/webiso-template/01.webp",
        590,
        300,
        "Webiso Template promotional graphic listing responsive design, SEO, pre-built templates, and no-code editing",
      ),
    ],
    highlights: [
      "Elementor template promotional layout",
      "Feature list covering responsiveness, mobile support, SEO, and no-code editing",
      "Callout for 12+ pre-built templates",
    ],
    serviceSlugs: ["ui-ux-design"],
  },
  {
    slug: "ngos",
    title: "NGO Websites",
    category: "Websites",
    summary: "Live websites for charitable and nonprofit organisations.",
    description: ["A selection of live websites for charitable and nonprofit organisations."],
    cover: null,
    gallery: [],
    links: [
      { label: "ummahhands.org", href: "https://ummahhands.org/" },
      { label: "alqayoomfoundation.com", href: "https://www.alqayoomfoundation.com/" },
    ],
    serviceSlugs: ["custom-websites", "ui-ux-design"],
  },
  {
    slug: "crypto-exchange-website",
    title: "Crypto Exchange Website",
    category: "Web Design",
    concept: true,
    summary: "A dark landing-page concept for a cryptocurrency exchange.",
    description: [
      "A landing-page concept for a crypto trading platform, shown as a desktop website with mobile app mockups.",
      "The design includes a hero, a partner logo row, an about section, and feature blocks arranged around a dark theme.",
    ],
    cover: img("web-design/crypto-exchange-website/cover.webp", 960, 720),
    gallery: [
      img(
        "web-design/crypto-exchange-website/01.webp",
        400,
        300,
        "Crypto exchange website concept showing desktop and mobile screens",
      ),
    ],
    highlights: [
      "Hero section with mobile app mockups",
      "Partner logo row",
      "Feature blocks and an about section",
    ],
    serviceSlugs: ["ui-ux-design"],
  },
  {
    slug: "transport",
    title: "Transport Websites",
    category: "Websites",
    summary: "The live website for JustCabbie, a taxi service.",
    description: ["A live website for JustCabbie, a taxi service."],
    cover: null,
    gallery: [],
    links: [{ label: "justcabbie.co.uk", href: "https://www.justcabbie.co.uk/" }],
    serviceSlugs: ["custom-websites", "ui-ux-design"],
  },
  {
    slug: "auto-os-virtual-assistant",
    title: "AUTO OS Virtual Assistant",
    category: "Web Design",
    concept: true,
    summary: "A multi-page website concept for virtual assistant and business support services.",
    description: [
      "A multi-page website concept for a virtual assistant and business support service.",
      "The layouts combine pastel gradients, editorial photography, and sections for business management, customer support, articles, and service details.",
    ],
    cover: img("web-design/auto-os-virtual-assistant/cover.webp", 960, 720),
    gallery: [
      img(
        "web-design/auto-os-virtual-assistant/01.webp",
        591,
        900,
        "AUTO OS Virtual Assistant concept showing the top page layouts and hero sections",
      ),
      img(
        "web-design/auto-os-virtual-assistant/02.webp",
        946,
        1549,
        "AUTO OS Virtual Assistant concept showing article and service sections",
      ),
      img(
        "web-design/auto-os-virtual-assistant/03.webp",
        946,
        1549,
        "AUTO OS Virtual Assistant concept showing business management and customer support sections",
      ),
      img(
        "web-design/auto-os-virtual-assistant/04.webp",
        946,
        1549,
        "AUTO OS Virtual Assistant concept showing further page sections and layouts",
      ),
    ],
    highlights: [
      "Multiple page layouts",
      "Business management and customer support sections",
      "Editorial photo and card grids",
    ],
    serviceSlugs: ["ui-ux-design"],
    featured: true,
  },
];

export function getProject(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}

const featuredOrder = [
  "test-master",
  "ludo-safari",
  "pure-lite",
  "s3r-security",
  "ez-network-solution",
  "auto-os-virtual-assistant",
] as const;

export function getFeaturedProjects(limit = featuredOrder.length) {
  return featuredOrder
    .flatMap((slug) => {
      const project = getProject(slug);
      return project ? [project] : [];
    })
    .slice(0, limit);
}

export function getRelatedProjects(slug: string, limit = 3) {
  const current = getProject(slug);
  const others = portfolioProjects.filter((project) => project.slug !== slug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((project) => project.category === current.category);
  const rest = others.filter((project) => project.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export const portfolioPageCopy: {
  seo: SeoCopy;
  h1: HeadingCopy;
  intro: string;
  cardLinkLabel: string;
  conceptBadge: string;
  gridHeading: string;
  conceptNote: string;
  liveWebsiteSingular: string;
  liveWebsitePlural: string;
  filters: {
    categoryLabel: string;
    allLabel: string;
    clearLabel: string;
    showingLabel: string;
    resultsSingular: string;
    resultsPlural: string;
  };
  empty: string;
  detail: {
    overviewHeading: HeadingCopy;
    galleryHeading: HeadingCopy;
    linksHeading: HeadingCopy;
    linksHeadingSingular: HeadingCopy;
    relatedHeading: HeadingCopy;
    highlightsLabel: string;
    servicesLabel: string;
    linksNote: string;
    galleryHint: string;
    websiteLinkLabel: string;
    websiteLinkLabelSingular: string;
    newTabLabel: string;
    openImageLabel: string;
    viewerLabel: string;
    closeViewerLabel: string;
    previousImageLabel: string;
    nextImageLabel: string;
    facts: {
      category: string;
      type: string;
      conceptType: string;
      websiteCollection: string;
      appType: string;
      liveWebsites: string;
      screens: string;
      views: string;
    };
    ctaLabel: string;
    backLabel: string;
  };
} = {
  seo: {
    title: "Portfolio | Outgrow Networks",
    description:
      "Live websites, app builds, and self-initiated web design concepts from the Outgrow Networks portfolio.",
  },
  h1: { before: "Work built to ", accent: "perform." },
  intro: "Live websites, app builds, and self-initiated design concepts from across our portfolio.",
  cardLinkLabel: "View project",
  conceptBadge: "Concept project",
  gridHeading: "Projects",
  conceptNote: "Concept projects are self-initiated design explorations, labelled on each card.",
  liveWebsiteSingular: "Live website",
  liveWebsitePlural: "Live websites",
  filters: {
    categoryLabel: "Category",
    allLabel: "All work",
    clearLabel: "Clear filter",
    showingLabel: "Showing",
    resultsSingular: "project",
    resultsPlural: "projects",
  },
  empty: "No projects match that category yet.",
  detail: {
    overviewHeading: { before: "About this ", accent: "project" },
    galleryHeading: { before: "A closer ", accent: "look", after: "." },
    linksHeading: { before: "Live websites in this ", accent: "collection" },
    linksHeadingSingular: { before: "The live website in this ", accent: "collection" },
    relatedHeading: { before: "More ", accent: "work" },
    highlightsLabel: "What's in the project",
    servicesLabel: "Related services",
    linksNote: "Each link opens the live website in a new tab.",
    galleryHint: "Select an image to open the viewer.",
    websiteLinkLabel: "Browse live websites",
    websiteLinkLabelSingular: "View the live website",
    newTabLabel: "Opens in a new tab",
    openImageLabel: "Open image",
    viewerLabel: "Image viewer",
    closeViewerLabel: "Close image viewer",
    previousImageLabel: "Previous image",
    nextImageLabel: "Next image",
    facts: {
      category: "Category",
      type: "Project type",
      conceptType: "Concept project",
      websiteCollection: "Website collection",
      appType: "Mobile app",
      liveWebsites: "Live websites",
      screens: "Screens",
      views: "Design views",
    },
    ctaLabel: "Start a project",
    backLabel: "All work",
  },
};
