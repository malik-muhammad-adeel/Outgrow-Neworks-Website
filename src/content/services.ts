export type ServiceGroup = "Advertise" | "Build" | "Grow";

export type ServiceNavItem = {
  name: string;
  slug: string;
  href: string;
  group: ServiceGroup;
  description: string;
  bestFor?: string;
  whatWeManage?: string;
};

export const serviceGroups: { name: ServiceGroup; description: string }[] = [
  { name: "Advertise", description: "Paid media that reaches ready buyers." },
  { name: "Build", description: "Websites, apps, and design built to perform." },
  { name: "Grow", description: "Search, content, and brand systems that compound." },
];

export const services: ServiceNavItem[] = [
  { name: "Meta Ads", slug: "meta-ads", href: "/services/meta-ads", group: "Advertise", description: "Facebook and Instagram campaigns built around buyers." },
  { name: "Google Search & Display", slug: "google-search-display", href: "/services/google-search-display", group: "Advertise", description: "Capture demand and stay visible while prospects decide." },
  { name: "YouTube Ads", slug: "youtube-ads", href: "/services/youtube-ads", group: "Advertise", description: "Video that builds trust before the first conversation." },
  { name: "TikTok Ads", slug: "tiktok-ads", href: "/services/tiktok-ads", group: "Advertise", description: "Native creative that reaches new audiences." },
  { name: "LinkedIn Ads", slug: "linkedin-ads", href: "/services/linkedin-ads", group: "Advertise", description: "Reach decision-makers by role, industry, and company." },
  { name: "Paid Media Strategy", slug: "paid-media-strategy", href: "/services/paid-media-strategy", group: "Advertise", description: "Planning and optimization tied to business outcomes." },
  { name: "Custom Websites", slug: "custom-websites", href: "/services/custom-websites", group: "Build", description: "Fast, custom-built sites made to convert." },
  { name: "WordPress, Shopify & Wix", slug: "wordpress-shopify-wix", href: "/services/wordpress-shopify-wix", group: "Build", description: "Flexible CMS and store builds on proven platforms." },
  { name: "iOS & Android Apps", slug: "mobile-apps", href: "/services/mobile-apps", group: "Build", description: "Mobile products designed for real use." },
  { name: "UI/UX Design", slug: "ui-ux-design", href: "/services/ui-ux-design", group: "Build", description: "Clear interfaces that make every action easier." },
  { name: "SEO & AI Search (GEO)", slug: "seo-ai-search", href: "/services/seo-ai-search", group: "Grow", description: "Organic visibility across search and AI answers." },
  { name: "Social Media Management", slug: "social-media-management", href: "/services/social-media-management", group: "Grow", description: "Consistent social presence with a clear point of view." },
  { name: "2D Animation & Motion", slug: "animation-motion", href: "/services/animation-motion", group: "Grow", description: "Motion that explains, launches, and stands out." },
  { name: "Brand Identity", slug: "brand-identity", href: "/services/brand-identity", group: "Grow", description: "A visual identity people recognize and trust." },
  { name: "White-label for Agencies", slug: "white-label", href: "/white-label", group: "Grow", description: "Delivery support behind your agency brand." },
];

export const servicesByGroup = serviceGroups.map((group) => ({
  ...group,
  items: services.filter((service) => service.group === group.name),
}));
