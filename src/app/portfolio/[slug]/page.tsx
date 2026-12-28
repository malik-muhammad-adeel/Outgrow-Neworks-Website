import Link from "next/link";
import { notFound } from "next/navigation";
import { STAGGER } from "@/components/motion/config";
import { Reveal } from "@/components/motion/reveal";
import { WordReveal } from "@/components/motion/word-reveal";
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

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const instant = false;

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

  return (
    <main id="main-content" className="min-h-dvh">
      <Section className="pt-40 lg:pt-48">
        <Container>
          <Reveal>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-eyebrow font-medium uppercase text-[#9EC2F0]">
              <span>{project.discipline}</span>
              <span aria-hidden="true" className="h-px w-6 bg-[#9EC2F0]/50" />
              <span>{project.industry}</span>
              <span aria-hidden="true" className="h-px w-6 bg-[#9EC2F0]/50" />
              <span>{project.year}</span>
            </p>
            <WordReveal copy={{ before: project.title }} level={1} className="mt-6 max-w-[24ch]" />
            <p className="mt-8 max-w-[62ch] text-body text-white/76">{project.summary}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact">{detail.ctaLabel}</Button>
              <Button href="/portfolio" variant="secondary">
                {detail.backLabel}
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section variant="cream" labelledBy="project-story-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            <Reveal>
              <AccentHeading
                id="project-story-title"
                copy={detail.storyHeading}
                tone="cream"
                className="max-w-[24ch]"
              />
              <div className="mt-10 space-y-8">
                <div>
                  <h3 className="text-eyebrow font-semibold uppercase text-accent">
                    {detail.challengeLabel}
                  </h3>
                  <p className="mt-3 text-body text-primary/78">{project.challenge}</p>
                </div>
                <div>
                  <h3 className="text-eyebrow font-semibold uppercase text-accent">
                    {detail.approachLabel}
                  </h3>
                  <p className="mt-3 text-body text-primary/78">{project.approach}</p>
                </div>
                <div>
                  <h3 className="text-eyebrow font-semibold uppercase text-accent">
                    {detail.outcomeLabel}
                  </h3>
                  <p className="mt-3 text-body text-primary/78">{project.outcome}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-border bg-surface p-6 lg:p-7">
                <dl className="space-y-4 text-sm">
                  <div className="flex justify-between gap-4 border-b border-border pb-4">
                    <dt className="text-text-muted">{detail.meta.client}</dt>
                    <dd className="text-right font-medium text-primary">{project.title}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-border pb-4">
                    <dt className="text-text-muted">{detail.meta.industry}</dt>
                    <dd className="text-right font-medium text-primary">{project.industry}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-border pb-4">
                    <dt className="text-text-muted">{detail.meta.discipline}</dt>
                    <dd className="text-right font-medium text-primary">{project.discipline}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-text-muted">{detail.meta.year}</dt>
                    <dd className="text-right font-medium text-primary">{project.year}</dd>
                  </div>
                </dl>

                <div className="mt-6 border-t border-border pt-6">
                  <p className="text-eyebrow font-semibold uppercase text-accent">
                    {detail.deliverablesLabel}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-primary/78">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-border pt-6">
                  <p className="text-eyebrow font-semibold uppercase text-accent">
                    {detail.servicesLabel}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {serviceLinks.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={service.href}
                          className="inline-flex min-h-11 items-center rounded-full border border-border px-4 py-2 text-sm text-primary hover:border-primary/30 hover:text-accent"
                        >
                          {service.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section variant="cream-alt" labelledBy="related-work-title">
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
