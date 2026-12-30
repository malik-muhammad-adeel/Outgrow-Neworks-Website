import type { MetadataRoute } from "next";
import { portfolioProjects } from "@/content/portfolio";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/seo";

const staticRoutes = [
  { path: "/explore", priority: 0.7 },
  { path: "/engine", priority: 0.7 },
  { path: "/", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/portfolio", priority: 0.9 },
  { path: "/packages", priority: 0.8 },
  { path: "/approach", priority: 0.8 },
  { path: "/white-label", priority: 0.7 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.6 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

const serviceRoutes = services
  .filter((service) => service.href.startsWith("/services/"))
  .map((service) => ({ path: service.href, priority: 0.7 }));

const projectRoutes = portfolioProjects.map((project) => ({
  path: `/portfolio/${project.slug}`,
  priority: 0.6,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticRoutes, ...serviceRoutes, ...projectRoutes].map(({ path, priority }) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly" as const,
    priority,
  }));
}
