import Link from "next/link";
import { STAGGER } from "@/components/motion/config";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";
import { ScrollNav } from "@/components/ui/scroll-nav";
import { Section } from "@/components/ui/section";
import { Tabs } from "@/components/ui/tabs";
import {
  packageComparisonMarkers,
  packagesPageCopy,
  type ComparisonGroupCopy,
  type PackageCopy,
} from "@/content/packages";
import { createPageMetadata } from "@/lib/seo";

const copy = packagesPageCopy;
const sectionOffset = "scroll-mt-[calc(var(--header-height)+3rem)]";

export const metadata = createPageMetadata("/packages", copy.seo);

function priceLabel(pkg: PackageCopy) {
  if (!pkg.priceFrom) return copy.priceFallback;
  return `${pkg.priceFrom}${pkg.priceMonthly ? copy.priceSuffix.monthly : copy.priceSuffix.oneTime}`;
}

function ComparisonTable({ group }: { group: ComparisonGroupCopy }) {
  const { comparison, labels } = copy;
  const hintId = `compare-hint-${group.tab.toLowerCase()}`;
  const lastRowIndex = group.rows.length - 1;

  return (
    <div>
      <p
        id={hintId}
        className="mb-3 flex items-start gap-2 text-xs font-medium text-text-muted md:hidden"
      >
        <svg
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 10h14M6.5 6.5 3 10l3.5 3.5M13.5 6.5 17 10l-3.5 3.5" />
        </svg>
        <span>{comparison.scrollHint}</span>
      </p>
      <div
        role="region"
        aria-label={`${comparison.caption}: ${group.tab}`}
        aria-describedby={hintId}
        tabIndex={0}
        className="max-h-[min(65vh,30rem)] overflow-auto overscroll-x-contain rounded-3xl border border-border bg-surface [contain:paint] md:max-h-none md:overflow-visible"
      >
        <table className="w-full min-w-[42rem] border-separate border-spacing-0 text-left text-sm">
          <caption className="sr-only">
            {comparison.caption}: {group.tab}
          </caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="sticky left-0 top-0 z-30 w-[24%] border-b border-border bg-background px-4 py-4 md:static md:w-[21%] md:bg-background/70 md:px-5"
              >
                <span className="sr-only">{comparison.criteriaLabel}</span>
              </th>
              {group.columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="sticky top-0 z-20 border-b border-border bg-background px-4 py-4 font-serif text-base text-primary md:static md:bg-background/70 md:px-5"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {group.rows.map((row, rowIndex) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className={`sticky left-0 z-10 bg-surface px-4 py-4 align-top font-medium text-primary md:static md:px-5 ${
                    rowIndex === lastRowIndex ? "" : "border-b border-border"
                  }`}
                >
                  {row.label}
                </th>
                {row.values.map((value, index) => (
                  <td
                    key={`${row.label}-${index}`}
                    className={`bg-surface px-4 py-4 align-top text-primary/78 md:px-5 ${
                      rowIndex === lastRowIndex ? "" : "border-b border-border"
                    }`}
                  >
                    {value === packageComparisonMarkers.included ? (
                      <span className="inline-flex items-center gap-2 text-primary">
                        <svg
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-accent"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4 10.5l4 4 8-9" />
                        </svg>
                        {labels.included}
                      </span>
                    ) : value === packageComparisonMarkers.notIncluded ? (
                      <>
                        <span aria-hidden="true">{value}</span>
                        <span className="sr-only">{labels.notIncluded}</span>
                      </>
                    ) : (
                      value
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function PackagesPage() {
  const comparisonItems = copy.comparison.groups.map((group) => ({
    id: group.tab.toLowerCase(),
    label: group.tab,
    content: <ComparisonTable group={group} />,
  }));

  const jumpLinks = [
    { href: "#packages-advertise", label: copy.nav.packages },
    { href: "#compare", label: copy.nav.compare },
    { href: "#standards", label: copy.nav.standards },
    { href: "#add-ons", label: copy.nav.addOns },
    { href: "#faqs", label: copy.nav.faqs },
  ];

  return (
    <main id="main-content" className="min-h-dvh">
      <Section className="pt-16 lg:pt-48">
        <Container>
          <Reveal>
            <PageHeading copy={copy.h1} />
            <p className="mt-8 max-w-[62ch] text-body text-white/76">{copy.intro}</p>
          </Reveal>
        </Container>
      </Section>

      <nav
        aria-label={copy.navLabel}
        className="sticky top-[var(--header-height)] z-30 border-y border-border bg-surface/95 backdrop-blur"
      >
        <Container>
          <ScrollNav>
            {jumpLinks.map((link) => (
              <li key={link.href} className="shrink-0">
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap text-sm text-primary/70 hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ScrollNav>
        </Container>
      </nav>

      {copy.groups.map((group, index) => {
        const id = `packages-${group.tab.toLowerCase()}`;
        const titleId = `${id}-title`;
        const variant = index % 2 === 0 ? "cream" : "cream-alt";

        return (
          <Section key={group.tab} id={id} variant={variant} labelledBy={titleId} className={sectionOffset}>
            <Container>
              <Reveal>
                <AccentHeading id={titleId} tone="cream" copy={group.heading} className="max-w-[24ch]" />
                <p className="mt-4 max-w-[56ch] text-body text-primary/78">{group.description}</p>
              </Reveal>
              <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.packages.map((pkg, packageIndex) => (
                  <Reveal
                    as="li"
                    key={pkg.name}
                    delay={packageIndex * STAGGER}
                    className="h-full"
                  >
                    <TiltCard className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-primary/30 lg:p-7">
                      <h3 className="text-eyebrow font-semibold uppercase text-accent">{pkg.name}</h3>
                      <CountUp
                        value={priceLabel(pkg)}
                        className={`mt-3 font-serif text-primary ${pkg.priceFrom ? "text-4xl" : "text-2xl"}`}
                      />
                      <ul className="mt-6 space-y-3">
                        {pkg.features.map((feature) => (
                          <li key={feature} className="flex gap-3 text-sm leading-relaxed text-primary/78">
                            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-6">
                        <div className="space-y-2 border-t border-border pt-5 text-xs leading-relaxed text-text-muted">
                          <p>
                            <span className="font-semibold text-primary">{copy.labels.bestFor}:</span>{" "}
                            {pkg.bestFor}
                          </p>
                          <p>
                            <span className="font-semibold text-primary">{copy.labels.whatWeManage}:</span>{" "}
                            {pkg.whatWeManage}
                          </p>
                        </div>
                      </div>
                    </TiltCard>
                  </Reveal>
                ))}
              </ul>
            </Container>
          </Section>
        );
      })}

      <Section id="compare" variant="cream-alt" labelledBy="compare-title" className={sectionOffset}>
        <Container>
          <Reveal className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-accent">{copy.comparison.eyebrow}</p>
            <AccentHeading id="compare-title" copy={copy.comparison.heading} tone="cream" className="mt-5" />
            <p className="mt-5 max-w-[56ch] text-body text-primary/78">{copy.comparison.body}</p>
          </Reveal>
          <Tabs label={copy.comparison.tabLabel} items={comparisonItems} className="mt-10" />
        </Container>
      </Section>

      <Section id="standards" variant="dark" labelledBy="standards-title" className={sectionOffset}>
        <Container>
          <Reveal className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-[#9EC2F0]">{copy.standards.eyebrow}</p>
            <AccentHeading id="standards-title" copy={copy.standards.heading} className="mt-5" />
            <p className="mt-5 max-w-[56ch] text-body text-white/76">{copy.standards.body}</p>
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {copy.standards.items.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * STAGGER}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 lg:p-7"
              >
                <span className="text-eyebrow font-medium text-[#9EC2F0]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-serif text-h3 text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/72">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="add-ons" variant="cream" labelledBy="add-ons-title" className={sectionOffset}>
        <Container>
          <Reveal className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-accent">{copy.addOns.eyebrow}</p>
            <AccentHeading id="add-ons-title" copy={copy.addOns.heading} tone="cream" className="mt-5" />
            <p className="mt-5 max-w-[56ch] text-body text-primary/78">{copy.addOns.body}</p>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.addOns.items.map((item, index) => (
              <Reveal
                as="li"
                key={item.name}
                delay={index * STAGGER}
                className="flex flex-col rounded-3xl border border-border bg-surface p-6"
              >
                <p className="text-eyebrow font-semibold uppercase text-accent">{item.priceLabel}</p>
                <h3 className="mt-4 font-serif text-[1.35rem] leading-snug text-primary">{item.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/72">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <FaqSection
        id="faqs"
        variant="cream-alt"
        eyebrow={copy.faqs.eyebrow}
        heading={copy.faqs.heading}
        items={copy.faqs.items}
        className={sectionOffset}
      />

      <FinalCta />
    </main>
  );
}
