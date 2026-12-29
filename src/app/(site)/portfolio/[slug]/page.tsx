import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { STAGGER } from "@/components/motion/config";
import { Reveal } from "@/components/motion/reveal";
import { WordReveal } from "@/components/motion/word-reveal";
import { ProjectGallery } from "@/components/portfolio/project-gallery";
import { FinalCta } from "@/components/sections/final-cta";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ProjectCard } from "@/components/ui/project-card";
import { Section } from "@/components/ui/section";
import {
  getProject,
  getRelatedProjects,
  portfolioPageCopy,
  portfolioProjects,
} from "@/content/portfolio";
import { getService } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";

const copy = portfolioPageCopy;
const detail = copy.detail;
const sectionOffset = "scroll-mt-[calc(var(--header-height)+3rem)]";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const instant = false;

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-text-muted transition-colors group-hover:text-accent"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 4h5v5M16 4l-7 7M8 5H5.5A1.5 1.5 0 0 0 4 6.5v8A1.5 1.5 0 0 0 5.5 16h8a1.5 1.5 0 0 0 1.5-1.5V12" />
    </svg>
  );
}

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return createPageMetadata(`/portfolio/${project.slug}`, {
    title: `${project.title} | Outgrow Networks`,
    description: project.summary,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.slug, 3);
  const serviceLinks = project.serviceSlugs.flatMap((serviceSlug) => {
    const service = getService(serviceSlug);
    return service ? [service] : [];
  });

  const linkCount = project.links?.length ?? 0;
  const screenCount = project.gallery.length;
  const isApp = project.category === "Mobile Apps";
  const hasGallery = project.gallery.length > 0;
  const heroBadge = project.concept
    ? copy.conceptBadge
    : linkCount > 0
      ? `${linkCount} ${
          linkCount === 1
            ? copy.liveWebsiteSingular.toLowerCase()
            : copy.liveWebsitePlural.toLowerCase()
        }`
      : null;

  const factRows: { label: string; value: string }[] = [
    { label: detail.facts.category, value: project.category },
    {
      label: detail.facts.type,
      value: project.concept
        ? detail.facts.conceptType
        : linkCount > 0
          ? detail.facts.websiteCollection
          : detail.facts.appType,
    },
  ];
  if (linkCount > 0) {
    factRows.push({ label: detail.facts.liveWebsites, value: String(linkCount) });
  }
  if (isApp && screenCount > 0) {
    factRows.push({ label: detail.facts.screens, value: String(screenCount) });
  }
  if (project.concept && screenCount > 1) {
    factRows.push({ label: detail.facts.views, value: String(screenCount) });
  }

  const linksVariant = hasGallery ? "cream" : "cream-alt";
  const relatedVariant = hasGallery ? "cream-alt" : "cream";
  const linkCardBackground = linksVariant === "cream" ? "bg-surface" : "bg-background";

  return (
    <main id="main-content" className="min-h-dvh">
      <Section className="pt-16 lg:pt-48">
        <Container>
          <div
            className={
              project.cover
                ? "grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14"
                : "max-w-[52rem]"
            }
          >
            <Reveal>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-eyebrow font-medium uppercase text-[#9EC2F0]">
                <span>{project.category}</span>
                {heroBadge ? (
                  <>
                    <span aria-hidden="true" className="h-px w-6 bg-[#9EC2F0]/50" />
                    <span>{heroBadge}</span>
                  </>
                ) : null}
              </p>
              <WordReveal copy={{ before: project.title }} level={1} className="mt-6 max-w-[24ch]" />
              <p className="mt-8 max-w-[62ch] text-body text-white/76">{project.summary}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                {linkCount > 0 ? (
                  <>
                    <Button href="#live-websites">
                      {linkCount === 1
                        ? detail.websiteLinkLabelSingular
                        : detail.websiteLinkLabel}
                    </Button>
                    <Button href="/contact" variant="secondary">
                      {detail.ctaLabel}
                    </Button>
                  </>
                ) : (
                  <>
                    <Button href="/contact">{detail.ctaLabel}</Button>
                    <Button href="/portfolio" variant="secondary">
                      {detail.backLabel}
                    </Button>
                  </>
                )}
              </div>
            </Reveal>

            {project.cover ? (
              <Reveal delay={0.08}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-[#EEF3F9]">
                  <Image
                    src={project.cover.src}
                    alt=""
                    fill
                    preload
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            ) : null}
          </div>
        </Container>
      </Section>

      <Section variant="cream" labelledBy="project-overview-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
            <Reveal>
              <AccentHeading
                id="project-overview-title"
                copy={detail.overviewHeading}
                tone="cream"
                className="max-w-[24ch]"
              />
              <div className="mt-8 space-y-5">
                {project.description.map((paragraph) => (
                  <p key={paragraph} className="max-w-[68ch] text-body text-primary/78">
                    {paragraph}
                  </p>
                ))}
              </div>
              {project.highlights && project.highlights.length > 0 ? (
                <div className="mt-10">
                  <h3 className="text-eyebrow font-semibold uppercase text-accent">
                    {detail.highlightsLabel}
                  </h3>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-x-8">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-primary/80">
                        <CheckIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-border bg-surface p-6 lg:p-7">
                <dl className="space-y-4 text-sm">
                  {factRows.map((row, index) => (
                    <div
                      key={row.label}
                      className={`flex justify-between gap-4 ${
                        index < factRows.length - 1 ? "border-b border-border pb-4" : ""
                      }`}
                    >
                      <dt className="text-text-muted">{row.label}</dt>
                      <dd className="text-right font-medium text-primary">{row.value}</dd>
                    </div>
                  ))}
                </dl>

                {serviceLinks.length > 0 ? (
                  <div className="mt-6 border-t border-border pt-6">
                    <p className="text-eyebrow font-semibold uppercase text-accent">
                      {detail.servicesLabel}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {serviceLinks.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={service.href}
                            className="inline-flex min-h-11 items-center rounded-full border border-border px-4 py-2 text-sm text-primary transition-colors hover:border-primary/30 hover:text-accent"
                          >
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {hasGallery ? (
        <Section variant="cream-alt" labelledBy="project-gallery-title">
          <Container>
            <Reveal className="max-w-[44rem]">
              <AccentHeading
                id="project-gallery-title"
                copy={detail.galleryHeading}
                tone="cream"
              />
              <p className="mt-4 text-sm text-text-muted">{detail.galleryHint}</p>
            </Reveal>
            <div className="mt-10">
              <ProjectGallery images={project.gallery} category={project.category} />
            </div>
          </Container>
        </Section>
      ) : null}

      {linkCount > 0 ? (
        <Section
          id="live-websites"
          variant={linksVariant}
          labelledBy="live-websites-title"
          className={sectionOffset}
        >
          <Container>
            <Reveal className="max-w-[44rem]">
              <AccentHeading
                id="live-websites-title"
                copy={linkCount === 1 ? detail.linksHeadingSingular : detail.linksHeading}
                tone="cream"
              />
              <p className="mt-4 text-sm text-text-muted">{detail.linksNote}</p>
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.links?.map((link, index) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex min-h-11 items-center gap-3 rounded-2xl border border-border px-4 py-3 text-sm text-primary transition-colors hover:border-primary/30 hover:text-accent ${linkCardBackground}`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-6 shrink-0 text-xs tabular-nums text-text-muted"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 break-words font-medium">{link.label}</span>
                    <ExternalLinkIcon />
                    <span className="sr-only">{detail.newTabLabel}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <Section variant={relatedVariant} labelledBy="related-work-title">
        <Container>
          <Reveal className="max-w-[44rem]">
            <AccentHeading id="related-work-title" copy={detail.relatedHeading} tone="cream" />
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal as="li" key={item.slug} delay={index * STAGGER} className="h-full">
                <ProjectCard project={item} linkLabel={copy.cardLinkLabel} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <FinalCta />
    </main>
  );
}
