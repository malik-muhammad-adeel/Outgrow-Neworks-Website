import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";

export default function ApproachPage() {
  const copy = siteCopy.pages.approach;

  return (
    <main id="main-content">
      <Section className="pt-40 lg:pt-48">
        <Container>
          <PageHeading copy={copy.h1} />
          <p className="mt-8 max-w-[62ch] text-body text-cream-100/70">{copy.intro}</p>
        </Container>
      </Section>
    </main>
  );
}
