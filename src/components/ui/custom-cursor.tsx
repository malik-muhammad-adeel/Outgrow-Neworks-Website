"use client";

import { useEffect, useRef, useState } from "react";

const HOVER_SELECTOR =
  'a, button, input, textarea, select, [role="button"], .interactive, [data-cursor-interactive], summary, label';

const LERP = 0.28;
const SNAP_THRESHOLD = 0.15;

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const ringWrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotWrapRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    sync();
    finePointer.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);

    return () => {
      finePointer.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let pointerX = -100;
    let pointerY = -100;
    let ringX = -100;
    let ringY = -100;
    let needsSnap = true;
    let isHovered = false;
    let rafId: number | null = null;
    let isAnimating = false;

    const writePositions = () => {
      const ringWrap = ringWrapRef.current;
      const dotWrap = dotWrapRef.current;
      if (ringWrap) ringWrap.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      if (dotWrap) dotWrap.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
    };

    const step = () => {
      const dx = pointerX - ringX;
      const dy = pointerY - ringY;
      ringX += dx * LERP;
      ringY += dy * LERP;
      writePositions();

      if (Math.abs(dx) < SNAP_THRESHOLD && Math.abs(dy) < SNAP_THRESHOLD) {
        ringX = pointerX;
        ringY = pointerY;
        writePositions();
        isAnimating = false;
        rafId = null;
        return;
      }

      rafId = window.requestAnimationFrame(step);
    };

    const show = (x: number, y: number) => {
      pointerX = x;
      pointerY = y;
      ringX = x;
      ringY = y;
      needsSnap = false;
      writePositions();
      if (ringWrapRef.current) ringWrapRef.current.style.opacity = "1";
      if (dotWrapRef.current) dotWrapRef.current.style.opacity = "1";
    };

    const onMouseMove = (event: MouseEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;

      if (needsSnap) {
        show(pointerX, pointerY);
      }

      if (!isAnimating) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(step);
      }
    };

    const onMouseOver = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const interactive = target.closest(HOVER_SELECTOR);
      const nextHovered =
        interactive !== null &&
        !interactive.matches(":disabled, [aria-disabled='true']");

      if (nextHovered === isHovered) return;
      isHovered = nextHovered;
      ringRef.current?.classList.toggle("is-hovered", isHovered);
      dotRef.current?.classList.toggle("is-hovered", isHovered);
    };

    const onMouseDown = () => {
      ringRef.current?.classList.add("is-clicked");
      dotRef.current?.classList.add("is-clicked");
    };

    const onMouseUp = () => {
      ringRef.current?.classList.remove("is-clicked");
      dotRef.current?.classList.remove("is-clicked");
    };

    const hide = () => {
      needsSnap = true;
      if (ringWrapRef.current) ringWrapRef.current.style.opacity = "0";
      if (dotWrapRef.current) dotWrapRef.current.style.opacity = "0";
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      isAnimating = false;
      rafId = null;
    };

    const onMouseEnter = (event: MouseEvent) => {
      show(event.clientX, event.clientY);
    };

    const onVisibilityChange = () => {
      if (document.hidden) hide();
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", hide);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", hide);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotWrapRef} aria-hidden="true" className="custom-cursor-dot-wrap">
        <div ref={dotRef} className="custom-cursor-dot" />
      </div>
      <div ref={ringWrapRef} aria-hidden="true" className="custom-cursor-ring-wrap">
        <div ref={ringRef} className="custom-cursor-ring" />
      </div>
    </>
  );
}
