import { Reveal } from "@/components/motion/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import {
  portfolioPageCopy,
  portfolioProjects,
  projectDisciplines,
  projectIndustries,
} from "@/content/portfolio";
import { createPageMetadata } from "@/lib/seo";

const copy = portfolioPageCopy;

export const metadata = createPageMetadata("/portfolio", copy.seo);

export default function PortfolioPage() {
  return (
    <main id="main-content" className="min-h-dvh">
      <Section className="pt-40 lg:pt-48">
        <Container>
          <Reveal>
            <PageHeading copy={copy.h1} />
            <p className="mt-8 max-w-[62ch] text-body text-white/76">{copy.intro}</p>
          </Reveal>
        </Container>
      </Section>

      <Section variant="cream" labelledBy="portfolio-grid-title">
        <Container>
          <h2 id="portfolio-grid-title" className="sr-only">
            {copy.gridHeading}
          </h2>
          <PortfolioGrid
            projects={portfolioProjects}
            disciplines={projectDisciplines}
            industries={projectIndustries}
          />
        </Container>
      </Section>

      <FinalCta />
    </main>
  );
}
