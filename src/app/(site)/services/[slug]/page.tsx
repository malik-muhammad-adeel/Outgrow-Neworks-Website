import Link from "next/link";
import { notFound } from "next/navigation";
import { STAGGER } from "@/components/motion/config";
import { Reveal } from "@/components/motion/reveal";
import { WordReveal } from "@/components/motion/word-reveal";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ScrollNav } from "@/components/ui/scroll-nav";
import { Section } from "@/components/ui/section";
import { getService, services, type Service } from "@/content/services";
import { siteCopy } from "@/content/site";
import { absoluteUrl, createPageMetadata } from "@/lib/seo";

const copy = siteCopy.pages.services;
const detail = copy.detail;

type ServicePageProps = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return services
    .filter((service) => service.href.startsWith("/services/"))
    .map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service || service.href !== `/services/${service.slug}`) return {};
  return createPageMetadata(`/services/${service.slug}`, {
    title: `${service.name} | Outgrow Networks`,
    description: service.description,
  });
}

const navItems = [
  { id: "overview", label: detail.nav.overview },
  { id: "includes", label: detail.nav.includes },
  { id: "process", label: detail.nav.process },
  { id: "faqs", label: detail.nav.faqs },
  { id: "related", label: detail.nav.related },
];

const sectionOffset = "scroll-mt-[calc(var(--header-height)+3rem)]";

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service || service.href !== `/services/${service.slug}`) notFound();

  const related = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((item): item is Service => Boolean(item));

  return (
    <main id="main-content" className="min-h-dvh">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          description: service.description,
          url: absoluteUrl(service.href),
          provider: { "@id": absoluteUrl("/#organization") },
        }).replace(/</g, "\\u003c") }}
      />
      <Section className="pt-16 lg:pt-48">
        <Container>
          <Reveal>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-eyebrow font-medium uppercase text-[#9EC2F0]">
              <span>{service.group}</span>
              <span aria-hidden="true" className="h-px w-6 bg-[#9EC2F0]/50" />
              <span>{service.priceLabel}</span>
            </p>
            <WordReveal copy={{ before: service.name }} level={1} className="mt-6 max-w-[24ch]" />
            <p className="mt-8 max-w-[62ch] text-body text-white/76">{service.tagline}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact">{detail.primaryCtaLabel}</Button>
              <Button href="/services" variant="secondary">
                {detail.secondaryCtaLabel}
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <nav
        aria-label={detail.navLabel}
        className="sticky top-[var(--header-height)] z-30 border-y border-border bg-surface/95 backdrop-blur"
      >
        <Container>
          <ScrollNav>
            {navItems.map((item) => (
              <li key={item.id} className="shrink-0">
                <Link
                  href={`#${item.id}`}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap text-sm text-primary/70 hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ScrollNav>
        </Container>
      </nav>

      <Section id="overview" variant="cream" labelledBy="overview-title" className={sectionOffset}>
        <Container>
          <Reveal>
            <AccentHeading
              id="overview-title"
              copy={detail.overviewHeading}
              tone="cream"
              className="max-w-[24ch]"
            />
            <dl className="mt-10 grid gap-8 lg:grid-cols-3">
              <div>
                <dt className="text-eyebrow font-medium uppercase text-accent">{copy.labels.whatItIs}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-primary/78">{service.whatItIs}</dd>
              </div>
              <div>
                <dt className="text-eyebrow font-medium uppercase text-accent">{copy.labels.bestFor}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-primary/78">{service.bestFor}</dd>
              </div>
              <div>
                <dt className="text-eyebrow font-medium uppercase text-accent">{copy.labels.whatWeManage}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-primary/78">{service.whatWeManage}</dd>
              </div>
            </dl>
          </Reveal>
        </Container>
      </Section>

      <Section id="includes" variant="cream-alt" labelledBy="includes-title" className={sectionOffset}>
        <Container>
          <Reveal className="max-w-[44rem]">
            <AccentHeading id="includes-title" copy={detail.includesHeading} tone="cream" />
          </Reveal>
          <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {service.includes.map((item, index) => (
              <Reveal
                as="li"
                key={item}
                delay={index * STAGGER}
                className="flex gap-3 text-sm leading-relaxed text-primary/78"
              >
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="process" variant="cream" labelledBy="process-title" className={sectionOffset}>
        <Container>
          <Reveal className="max-w-[44rem]">
            <AccentHeading id="process-title" copy={detail.processHeading} tone="cream" />
          </Reveal>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
            {service.process.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * STAGGER}>
                <span className="text-eyebrow font-medium text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-serif text-h3 text-primary">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/72">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <FaqSection
        id="faqs"
        variant="cream-alt"
        heading={detail.faqsHeading}
        items={service.faqs}
        className={sectionOffset}
      />

      <Section id="related" variant="cream" labelledBy="related-title" className={sectionOffset}>
        <Container>
          <Reveal className="max-w-[44rem]">
            <AccentHeading id="related-title" copy={detail.relatedHeading} tone="cream" />
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal as="li" key={item.slug} delay={index * STAGGER} className="h-full">
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-primary/30 hover:bg-background focus-visible:border-primary/30 lg:p-7"
                >
                  <h3 className="font-serif text-h3 text-primary">{item.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary/72">{item.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-accent">
                    {copy.cardLinkLabel}
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 10h12M11 5l5 5-5 5" />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <FinalCta />
    </main>
  );
}
