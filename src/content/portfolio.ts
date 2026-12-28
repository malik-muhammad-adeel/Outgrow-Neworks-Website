import type { HeadingCopy, SeoCopy } from "@/content/site";

export type ProjectDiscipline =
  | "Websites"
  | "UI/UX"
  | "Mobile Apps"
  | "SEO"
  | "Paid Ads"
  | "Social Media"
  | "2D Animation"
  | "Brand Identity";

export type ProjectIndustry =
  | "Healthcare"
  | "Home Services"
  | "Professional Services"
  | "Consumer & Retail"
  | "B2B & SaaS";

export type Project = {
  slug: string;
  title: string;
  discipline: ProjectDiscipline;
  industry: ProjectIndustry;
  year: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: readonly string[];
  serviceSlugs: readonly string[];
  featured?: boolean;
};

export const projectDisciplines: readonly ProjectDiscipline[] = [
  "Websites",
  "UI/UX",
  "Mobile Apps",
  "SEO",
  "Paid Ads",
  "Social Media",
  "2D Animation",
  "Brand Identity",
];

export const projectIndustries: readonly ProjectIndustry[] = [
  "Healthcare",
  "Home Services",
  "Professional Services",
  "Consumer & Retail",
  "B2B & SaaS",
];

// DEMO â€” all projects below are illustrative sample case studies; replace with real,
// approved client work before launch.
export const portfolioProjects: readonly Project[] = [
  {
    slug: "harbor-pine-dental",
    title: "Harbor & Pine Dental",
    discipline: "Websites",
    industry: "Healthcare",
    year: "2025",
    featured: true,
    summary: "A calm, fast website that makes booking a first visit simple.",
    challenge:
      "Harbor & Pine had a dated site that buried new-patient information and made booking feel harder than it needed to be.",
    approach:
      "We rebuilt the site around the questions new patients ask first, put booking on every page, and cut the page weight so the site loads quickly on phones.",
    outcome:
      "A clearer path from first visit to booked appointment, with a site the practice can update without help.",
    deliverables: [
      "Content and page plan",
      "Custom responsive design",
      "Custom development and launch",
      "Online booking and contact flows",
      "On-page search setup",
    ],
    serviceSlugs: ["custom-websites", "ui-ux-design", "seo-ai-search"],
  },
  {
    slug: "ridgeline-roofing",
    title: "Ridgeline Roofing",
    discipline: "Paid Ads",
    industry: "Home Services",
    year: "2025",
    featured: true,
    summary: "Local search and social campaigns built around qualified estimate requests.",
    challenge:
      "Ridgeline was spending on broad campaigns that generated plenty of clicks but too few qualified estimate requests.",
    approach:
      "We rebuilt campaigns around the services the company wants to sell, tightened geographic targeting, and set up tracking that follows inquiries through to booked estimates.",
    outcome:
      "A simpler account structure with budget focused on the searches and neighborhoods that turn into estimate requests.",
    deliverables: [
      "Account audit and rebuild",
      "Search and display campaign structure",
      "Conversion tracking setup",
      "Ad copy and landing page recommendations",
      "Monthly reporting",
    ],
    serviceSlugs: ["google-search-display", "meta-ads", "paid-media-strategy"],
  },
  {
    slug: "northgate-capital",
    title: "Northgate Capital",
    discipline: "Brand Identity",
    industry: "Professional Services",
    year: "2024",
    featured: true,
    summary: "A composed identity system that reads clearly across digital and print.",
    challenge:
      "Northgate's materials had drifted in color, typography, and tone across decks, documents, and its website.",
    approach:
      "We defined a restrained visual system, including a wordmark, color, type hierarchy, and layout rules, then packaged practical templates for everyday documents.",
    outcome:
      "One consistent identity the team can apply quickly without a designer on call.",
    deliverables: [
      "Brand discovery and direction",
      "Primary logo and lockup system",
      "Colour palette and typography hierarchy",
      "Brand guidelines document",
      "Presentation and document templates",
    ],
    serviceSlugs: ["brand-identity", "ui-ux-design"],
  },
  {
    slug: "fieldnote",
    title: "Fieldnote",
    discipline: "Mobile Apps",
    industry: "B2B & SaaS",
    year: "2024",
    summary: "A focused field app that replaces paper notes with a few clear taps.",
    challenge:
      "Field crews relied on paper notes and end-of-day phone calls, so job details reached the office late and incomplete.",
    approach:
      "We scoped a focused first version around the three tasks crews do on site, designed it for one-handed use, and tested it in real conditions before launch.",
    outcome:
      "A first release that fits the way crews already work, with room to add capabilities in later versions.",
    deliverables: [
      "Product scoping and feature prioritization",
      "UI/UX for the first release",
      "iOS and Android development",
      "On-device testing",
      "App Store and Google Play launch support",
    ],
    serviceSlugs: ["mobile-apps", "ui-ux-design"],
  },
  {
    slug: "sable-interiors",
    title: "Sable Interiors",
    discipline: "UI/UX",
    industry: "Consumer & Retail",
    year: "2024",
    summary: "An editorial-feeling browsing experience that helps shoppers picture pieces at home.",
    challenge:
      "Shoppers were browsing several products per visit but struggled to narrow the catalog to pieces that fit their space.",
    approach:
      "We mapped the browsing journey, simplified filtering, and redesigned product pages around scale, materials, and room context.",
    outcome:
      "A calmer shopping flow that helps visitors compare pieces with confidence before they inquire.",
    deliverables: [
      "User flows and information architecture",
      "Wireframes and page designs",
      "Interactive prototype",
      "Reusable design system",
      "Developer handoff files",
    ],
    serviceSlugs: ["ui-ux-design", "custom-websites"],
  },
  {
    slug: "clearwater-plumbing",
    title: "Clearwater Plumbing",
    discipline: "SEO",
    industry: "Home Services",
    year: "2025",
    summary: "Service and location pages organized around the questions homeowners search.",
    challenge:
      "Clearwater had years of expertise online but no clear structure, so individual service pages rarely appeared in search results.",
    approach:
      "We audited the site, fixed technical issues, and built a clear service and service-area page structure around the searches homeowners actually use.",
    outcome:
      "A site search engines can read cleanly, with service pages that answer real questions and local listings that match.",
    deliverables: [
      "Technical SEO audit and fixes",
      "Keyword and local search research",
      "Service and service-area page structure",
      "On-page improvements",
      "Monthly monitoring and reporting",
    ],
    serviceSlugs: ["seo-ai-search", "custom-websites"],
  },
  {
    slug: "cobalt-fitness",
    title: "Cobalt Fitness",
    discipline: "Social Media",
    industry: "Consumer & Retail",
    year: "2024",
    summary: "A practical content calendar and on-brand posts for a growing gym.",
    challenge:
      "Cobalt's social feeds were updated in bursts, and the look changed from post to post.",
    approach:
      "We set content themes around member questions, created a consistent set of templates, and planned a monthly calendar the team could review ahead of time.",
    outcome:
      "A steady, recognizable feed that keeps members informed and gives prospective members a feel for the gym.",
    deliverables: [
      "Content pillars and monthly calendar",
      "Custom post templates",
      "Graphics and captions",
      "Scheduled publishing",
      "Monthly performance summaries",
    ],
    serviceSlugs: ["social-media-management", "animation-motion"],
  },
  {
    slug: "atlas-movers",
    title: "Atlas Movers",
    discipline: "2D Animation",
    industry: "Home Services",
    year: "2024",
    summary: "An explainer animation that makes a moving day feel manageable.",
    challenge:
      "Atlas needed to explain its packing and moving process quickly, without a long sales call.",
    approach:
      "We wrote a short script around the three moments customers worry about most, storyboarded it, and produced an animation sized for the website and social.",
    outcome:
      "A short video the team can share on quote pages, listings, and social to set expectations early.",
    deliverables: [
      "Concept and storyboard",
      "Script and voiceover coordination",
      "2D animation production",
      "Sound design",
      "Multi-format delivery",
    ],
    serviceSlugs: ["animation-motion", "youtube-ads"],
  },
  {
    slug: "meridian-legal-group",
    title: "Meridian Legal Group",
    discipline: "Websites",
    industry: "Professional Services",
    year: "2025",
    summary: "A clear, credible website for a firm that handles complex matters.",
    challenge:
      "Meridian's website presented practice areas in dense paragraphs, making it hard for prospective clients to know where to start.",
    approach:
      "We restructured the site around the situations clients bring through the door, set a calm typographic hierarchy, and made initial consultation requests easy to reach.",
    outcome:
      "A site that explains what the firm does in plain language and makes the first conversation simple to start.",
    deliverables: [
      "Content strategy and page plan",
      "Custom responsive design",
      "Custom development and launch",
      "Consultation request flow",
      "Editorial walkthrough and handover",
    ],
    serviceSlugs: ["custom-websites", "brand-identity", "seo-ai-search"],
  },
];

export function getProject(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(limit = 3) {
  return portfolioProjects.filter((project) => project.featured).slice(0, limit);
}

export function getRelatedProjects(slug: string, limit = 3) {
  const current = getProject(slug);
  const others = portfolioProjects.filter((project) => project.slug !== slug);
  if (!current) return others.slice(0, limit);
  const sameFocus = others.filter(
    (project) =>
      project.discipline === current.discipline || project.industry === current.industry,
  );
  const rest = others.filter(
    (project) =>
      project.discipline !== current.discipline && project.industry !== current.industry,
  );
  return [...sameFocus, ...rest].slice(0, limit);
}

export const portfolioPageCopy: {
  seo: SeoCopy;
  h1: HeadingCopy;
  intro: string;
  cardLinkLabel: string;
  gridHeading: string;
  filters: {
    label: string;
    disciplineLabel: string;
    industryLabel: string;
    allLabel: string;
    clearLabel: string;
    showingLabel: string;
    resultsSingular: string;
    resultsPlural: string;
  };
  empty: string;
  detail: {
    storyHeading: HeadingCopy;
    challengeLabel: string;
    approachLabel: string;
    outcomeLabel: string;
    deliverablesLabel: string;
    servicesLabel: string;
    meta: { client: string; industry: string; discipline: string; year: string };
    relatedHeading: HeadingCopy;
    ctaLabel: string;
    backLabel: string;
  };
} = {
  seo: {
    title: "Portfolio | Outgrow Networks",
    description:
      "Websites, apps, brand systems, and paid media projects built by Outgrow Networks for growth-focused businesses.",
  },
  h1: { before: "Work built to ", accent: "perform." },
  intro:
    "A sample of websites, apps, campaigns, and brand systems built for growth-focused businesses.",
  cardLinkLabel: "View project",
  gridHeading: "Projects",
  filters: {
    label: "Filter projects",
    disciplineLabel: "Discipline",
    industryLabel: "Industry",
    allLabel: "All",
    clearLabel: "Clear filters",
    showingLabel: "Showing",
    resultsSingular: "project",
    resultsPlural: "projects",
  },
  empty: "No projects match those filters yet.",
  detail: {
    storyHeading: { before: "From challenge to ", accent: "outcome." },
    challengeLabel: "The challenge",
    approachLabel: "Our approach",
    outcomeLabel: "The outcome",
    deliverablesLabel: "What we delivered",
    servicesLabel: "Services in this project",
    meta: { client: "Client", industry: "Industry", discipline: "Discipline", year: "Year" },
    relatedHeading: { before: "More ", accent: "work" },
    ctaLabel: "Start a project",
    backLabel: "All work",
  },
};
