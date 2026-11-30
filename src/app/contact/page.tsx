import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { Section } from "@/components/ui/section";
import { siteCopy } from "@/content/site";

const copy = siteCopy.pages.contact;

export const metadata: Metadata = {
  title: copy.seo.title,
  description: copy.seo.description,
};

export default function ContactPage() {
  return (
    <main id="main-content" className="min-h-dvh">
      <Section className="pt-40 lg:pt-48">
        <Container>
          <Reveal>
            <PageHeading copy={copy.h1} />
            <p className="mt-8 max-w-[62ch] text-body text-cream-100/75">{copy.intro}</p>
          </Reveal>
        </Container>
      </Section>

      <Section variant="cream" id="contact-form" labelledBy="contact-form-title">
        <Container>
          <h2 id="contact-form-title" className="sr-only">
            {copy.submitLabel}
          </h2>
          <Reveal>
            <ContactForm />
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
