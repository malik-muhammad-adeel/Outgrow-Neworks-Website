import { STAGGER } from "@/components/motion/config";
import { Reveal } from "@/components/motion/reveal";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { ProjectCard } from "@/components/ui/project-card";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { getFeaturedProjects, type Project } from "@/content/portfolio";
import { siteCopy } from "@/content/site";

export function PortfolioTeaser({ featured }: { featured?: readonly Project[] }) {
  const { portfolio } = siteCopy.home;
  const projects = featured ?? getFeaturedProjects(3);

  return (
    <Section variant="cream-alt" labelledBy="portfolio-teaser-title">
      <Container>
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-accent">{portfolio.eyebrow}</p>
            <AccentHeading
              id="portfolio-teaser-title"
              copy={portfolio.heading}
              tone="cream"
              className="mt-5"
            />
            <p className="mt-5 max-w-[56ch] text-body text-primary/78">{portfolio.body}</p>
          </div>
          <TextLink href={portfolio.linkHref} tone="cream">
            {portfolio.linkLabel}
          </TextLink>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal as="li" key={project.slug} delay={index * STAGGER} className="h-full">
              <ProjectCard project={project} linkLabel={portfolio.cardLinkLabel} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
