import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";

const copy = siteCopy.pages.privacy;

export const metadata: Metadata = {
  title: copy.seo.title,
  description: copy.seo.description,
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="min-h-dvh">
      <Section className="pt-40 lg:pt-48">
        <Container>
          <PageHeading copy={copy.h1} />
        </Container>
      </Section>

      <Section variant="cream" id="privacy-policy">
        <Container>
          <p className="max-w-[72ch] text-body text-green-950/80">{copy.intro}</p>
        </Container>
      </Section>
    </main>
  );
}
