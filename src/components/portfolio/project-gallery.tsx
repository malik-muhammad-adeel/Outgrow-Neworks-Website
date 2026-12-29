"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { m } from "motion/react";
import { EASE, REVEAL_DURATION } from "@/components/motion/config";
import { usePrefersReducedMotion } from "@/components/motion/use-prefers-reduced-motion";
import {
  portfolioPageCopy,
  type ProjectCategory,
  type ProjectImage,
} from "@/content/portfolio";

type ProjectGalleryProps = {
  images: readonly ProjectImage[];
  category: ProjectCategory;
};

const detail = portfolioPageCopy.detail;

const controlClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/5 text-white transition-colors hover:border-white/70 hover:bg-white/10";

const imageHoverClass =
  "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.02]";

function ExpandBadge() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
    >
      <svg
        className="h-4 w-4"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 4h4v4M8 16H4v-4M16 4l-5 5M4 16l5-5" />
      </svg>
    </span>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 5l10 10M15 5L5 15" />
    </svg>
  );
}

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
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

export function ProjectGallery({ images, category }: ProjectGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduce = usePrefersReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = openIndex !== null;
  const activeImage = openIndex !== null ? images[openIndex] : undefined;

  const close = useCallback(() => setOpenIndex(null), []);

  const showPrevious = useCallback(() => {
    setOpenIndex((index) =>
      index === null ? index : (index - 1 + images.length) % images.length,
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setOpenIndex((index) => (index === null ? index : (index + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      openerRef.current?.focus();
      openerRef.current = null;
    };
  }, [isOpen]);

  useEffect(() => {
    if (openIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        ),
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;

      const active = document.activeElement;
      if (!dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openIndex, close, showPrevious, showNext]);

  if (images.length === 0) return null;

  const lightbox =
    activeImage && openIndex !== null
      ? createPortal(
          <div className="fixed inset-0 z-[100] flex">
            <m.div
              aria-hidden="true"
              onClick={close}
              className="absolute inset-0 bg-primary/95"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.2, ease: EASE }}
            />
            <m.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={detail.viewerLabel}
              tabIndex={-1}
              onClick={close}
              className="relative z-10 flex h-full w-full flex-col outline-none"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : REVEAL_DURATION * 0.5, ease: EASE }}
            >
              <div className="flex shrink-0 items-center justify-end px-4 pt-4 sm:px-8 sm:pt-6">
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label={detail.closeViewerLabel}
                  className={controlClass}
                >
                  <CloseIcon />
                </button>
              </div>

              <div className="relative min-h-0 flex-1 px-4 py-2 sm:px-20 sm:py-4">
                <div
                  className="relative h-full w-full"
                  onClick={(event) => event.stopPropagation()}
                >
                  <Image
                    key={activeImage.src}
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    sizes="(min-width: 1024px) 80vw, 100vw"
                    loading="eager"
                    className="object-contain"
                  />
                </div>
              </div>

              <div
                className="shrink-0 px-4 pb-4 sm:px-8 sm:pb-6"
                onClick={(event) => event.stopPropagation()}
              >
                <p
                  aria-live="polite"
                  className="mx-auto mb-3 line-clamp-2 max-w-[70ch] text-center text-sm leading-relaxed text-white/75"
                >
                  {activeImage.alt}
                </p>
                <div className="flex items-center justify-center gap-5">
                  {images.length > 1 ? (
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label={detail.previousImageLabel}
                      className={controlClass}
                    >
                      <ChevronIcon direction="left" />
                    </button>
                  ) : null}
                  <p className="min-w-[4.5rem] text-center text-sm font-medium tabular-nums text-white/85">
                    {openIndex + 1} / {images.length}
                  </p>
                  {images.length > 1 ? (
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label={detail.nextImageLabel}
                      className={controlClass}
                    >
                      <ChevronIcon direction="right" />
                    </button>
                  ) : null}
                </div>
              </div>
            </m.div>
          </div>,
          document.body,
        )
      : null;

  if (images.length === 1) {
    const image = images[0];

    return (
      <>
        <div className="mx-auto w-full" style={{ maxWidth: image.width }}>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={`${detail.openImageLabel}: ${image.alt}`}
            onClick={(event) => {
              openerRef.current = event.currentTarget;
              setOpenIndex(0);
            }}
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-[#EEF3F9]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 1100px, 100vw"
              className={`h-auto w-full ${imageHoverClass}`}
            />
            <ExpandBadge />
          </button>
        </div>
        {lightbox}
      </>
    );
  }

  if (category === "Mobile Apps") {
    return (
      <>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`${detail.openImageLabel}: ${image.alt}`}
                onClick={(event) => {
                  openerRef.current = event.currentTarget;
                  setOpenIndex(index);
                }}
                className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-[#EEF3F9] text-left"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 46vw"
                  className={`object-cover object-top ${imageHoverClass}`}
                />
                <ExpandBadge />
              </button>
            </li>
          ))}
        </ul>
        {lightbox}
      </>
    );
  }

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {images.map((image, index) => (
          <li key={image.src} className="mb-4 break-inside-avoid">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`${detail.openImageLabel}: ${image.alt}`}
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setOpenIndex(index);
              }}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-[#EEF3F9]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                className={`h-auto w-full ${imageHoverClass}`}
              />
              <ExpandBadge />
            </button>
          </li>
        ))}
      </ul>
      {lightbox}
    </>
  );
}
