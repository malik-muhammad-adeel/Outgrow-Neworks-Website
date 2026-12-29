"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { m } from "motion/react";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import { EASE, REVEAL_DURATION } from "@/components/motion/config";
import { Reveal } from "@/components/motion/reveal";
import { AccentHeading } from "@/components/ui/accent-heading";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ProjectFallbackCover } from "@/components/ui/project-card";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { getFeaturedProjects } from "@/content/portfolio";
import { siteCopy } from "@/content/site";

const shelfProjects = getFeaturedProjects();

const spineTones: Record<string, string> = {
  "test-master": "bg-[#1D5FA8]",
  "ludo-safari": "bg-[#7A1F2B]",
  "pure-lite": "bg-[#16181D]",
  "s3r-security": "bg-[#0B6B59]",
  "ez-network-solution": "bg-[#102A4C]",
  "auto-os-virtual-assistant": "bg-[#8F4A2C]",
};

function spineTone(slug: string) {
  return spineTones[slug] ?? "bg-primary";
}

function spineTitleClass(title: string) {
  return title.length > 13
    ? "text-[0.8rem] sm:text-[0.9rem] lg:text-[0.92rem] xl:text-[1rem]"
    : "text-[0.98rem] sm:text-[1.1rem] lg:text-[1.12rem] xl:text-[1.22rem]";
}

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direction === "left" ? "M12 4l-6 6 6 6" : "M8 4l6 6-6 6"} />
    </svg>
  );
}

export function PortfolioShelf() {
  const { portfolio } = siteCopy.home;
  const shelf = portfolio.shelf;
  const projects = shelfProjects;
  const count = projects.length;
  const reduce = usePrefersReducedMotion();
  const uid = useId();
  const baseId = `shelf-${uid.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const panelId = `${baseId}-panel`;

  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const rowRef = useRef<HTMLDivElement | null>(null);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);

  const select = useCallback(
    (index: number) => {
      if (count === 0) return;
      setActiveIndex(((index % count) + count) % count);
    },
    [count],
  );

  const showPrevious = useCallback(() => select(activeIndex - 1), [select, activeIndex]);
  const showNext = useCallback(() => select(activeIndex + 1), [select, activeIndex]);

  useEffect(() => {
    const row = rowRef.current;
    const tab = tabRefs.current[activeIndex];
    if (!row || !tab) return;
    if (activeIndex === 0 && row.scrollLeft === 0) return;
    const target = tab.offsetLeft - (row.clientWidth - tab.clientWidth) / 2;
    row.scrollTo({ left: Math.max(0, target), behavior: reduce ? "auto" : "smooth" });
  }, [activeIndex, reduce]);

  const handleTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (count === 0) return;
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (activeIndex + 1) % count;
    else if (event.key === "ArrowLeft") nextIndex = (activeIndex - 1 + count) % count;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = count - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    select(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button")) return;
    swipeRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start || event.pointerType === "mouse") return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) showNext();
      else showPrevious();
    }
  };

  const handlePointerCancel = () => {
    swipeRef.current = null;
  };

  const active = projects[activeIndex] ?? projects[0];
  if (!active) return null;

  const activeLinkCount = active.links?.length ?? 0;
  const activeScreenCount = active.gallery.length;
  const activeMeta = active.concept
    ? shelf.conceptLabel
    : activeLinkCount > 0
      ? `${activeLinkCount} ${
          activeLinkCount === 1 ? shelf.liveWebsitesSingular : shelf.liveWebsitesPlural
        }`
      : active.category === "Mobile Apps" && activeScreenCount > 0
        ? `${activeScreenCount} ${
            activeScreenCount === 1 ? shelf.screensSingular : shelf.screensPlural
          }`
        : null;

  const position = String(activeIndex + 1).padStart(2, "0");
  const total = String(count).padStart(2, "0");

  return (
    <Section variant="cream-alt" labelledBy="portfolio-shelf-title">
      <Container>
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[44rem]">
            <p className="text-eyebrow font-medium uppercase text-accent">{portfolio.eyebrow}</p>
            <AccentHeading
              id="portfolio-shelf-title"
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

        <Reveal
          delay={0.05}
          className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-12"
        >
          <div className="min-w-0">
            <div
              ref={rowRef}
              role="tablist"
              aria-label={shelf.tabsLabel}
              aria-orientation="horizontal"
              className="relative flex snap-x snap-mandatory gap-1.5 overflow-x-auto px-2 pb-2 pt-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-2.5 lg:gap-2"
            >
              {projects.map((project, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={project.slug}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    id={`${baseId}-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={panelId}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => select(index)}
                    onFocus={() => select(index)}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") select(index);
                    }}
                    onKeyDown={handleTabKeyDown}
                    className={`group relative flex h-[17rem] w-11 shrink-0 snap-start flex-col items-center justify-between overflow-hidden rounded-b-md rounded-t-2xl px-1 pb-3 pt-4 text-white shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-safe:transition-[transform,opacity,box-shadow] motion-safe:duration-300 motion-safe:ease-out sm:h-[20rem] sm:w-16 sm:pb-4 sm:pt-5 lg:h-[21rem] lg:w-14 xl:h-[22rem] xl:w-16 ${spineTone(project.slug)} ${
                      isActive
                        ? "translate-y-0 opacity-100 shadow-lg motion-safe:-translate-y-3"
                        : "translate-y-0 shadow-sm motion-safe:hover:-translate-y-1.5"
                    }`}
                  >
                    <span aria-hidden="true" className="flex flex-col items-center gap-1.5">
                      <span className="h-px w-5 bg-current opacity-60 sm:w-6" />
                      <span className="h-1.5 w-1.5 rotate-45 bg-current opacity-70" />
                      <span className="h-px w-5 bg-current opacity-60 sm:w-6" />
                    </span>

                    <span className="flex min-h-0 flex-1 items-center justify-center py-2">
                      <span
                        className={`block rotate-180 whitespace-nowrap font-serif font-medium leading-none tracking-[0.01em] [writing-mode:vertical-rl] ${spineTitleClass(project.title)}`}
                      >
                        {project.title}
                      </span>
                    </span>

                    <span aria-hidden="true" className="flex flex-col items-center gap-1.5">
                      <span className="text-[0.65rem] font-semibold leading-none tracking-[0.18em]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="h-2 w-2 rounded-full border border-current opacity-70" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div aria-hidden="true" className="-mt-2">
              <div className="h-3 rounded-full bg-primary shadow-[0_10px_20px_-10px_rgba(16,29,53,0.55)] sm:h-3.5" />
              <div className="mx-3 mt-1.5 h-px bg-border" />
            </div>
            <p className="mt-4 text-sm text-text-muted">{shelf.hint}</p>
          </div>

          <div
            id={panelId}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${activeIndex}`}
            className="min-w-0 touch-pan-y"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >
            <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_28px_60px_-36px_rgba(16,29,53,0.38)]">
              <m.div
                key={active.slug}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : REVEAL_DURATION * 0.75, ease: EASE }}
                className="grid sm:grid-cols-[0.78fr_1.22fr]"
              >
                <div
                  aria-hidden="true"
                  className="relative aspect-[4/3] overflow-hidden bg-[#EEF3F9] sm:aspect-auto sm:min-h-[19rem]"
                >
                  {active.cover ? (
                    <>
                      <Image
                        src={active.cover.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 34vw, 100vw"
                        className="scale-110 object-cover opacity-60 blur-2xl"
                      />
                      <Image
                        src={active.cover.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 34vw, 100vw"
                        className="object-contain"
                      />
                    </>
                  ) : (
                    <ProjectFallbackCover project={active} />
                  )}
                </div>

                <div className="flex flex-col p-6 sm:p-7 xl:p-8">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="text-eyebrow font-semibold uppercase text-accent">
                      {active.category}
                    </span>
                    {activeMeta ? (
                      <>
                        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-text-muted" />
                        <span className="text-xs font-medium text-text-muted">{activeMeta}</span>
                      </>
                    ) : null}
                  </div>
                  <h3 className="mt-3 font-serif text-[1.6rem] leading-[1.15] text-primary sm:text-[1.75rem] xl:text-[2rem]">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary/72">{active.summary}</p>
                  <div className="mt-auto pt-6">
                    <Button href={`/portfolio/${active.slug}`} className="w-full sm:w-auto">
                      {portfolio.cardLinkLabel}
                    </Button>
                  </div>
                </div>
              </m.div>

              <div className="flex items-center justify-between gap-4 border-t border-border px-4 py-3 sm:px-5">
                <p className="text-sm font-medium tabular-nums text-text-muted">
                  <span className="sr-only">{shelf.positionLabel(activeIndex + 1, count)}</span>
                  <span aria-hidden="true">
                    {position} / {total}
                  </span>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label={shelf.previousLabel}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary transition-colors hover:border-primary/40 hover:bg-background"
                  >
                    <ChevronIcon direction="left" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={shelf.nextLabel}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary bg-primary text-white transition-colors hover:bg-dark"
                  >
                    <ChevronIcon direction="right" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
