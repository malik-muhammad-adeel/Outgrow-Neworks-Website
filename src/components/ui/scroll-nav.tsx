"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type ScrollNavProps = {
  children: ReactNode;
  className?: string;
};

export function ScrollNav({ children, className = "" }: ScrollNavProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const update = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const maxScroll = list.scrollWidth - list.clientWidth;
    setCanScrollLeft(list.scrollLeft > 2);
    setCanScrollRight(maxScroll - list.scrollLeft > 2);
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [update]);

  return (
    <div className={`relative ${className}`}>
      <ul
        ref={listRef}
        onScroll={update}
        className="-mx-1 flex items-center gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6"
      >
        {children}
      </ul>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-surface via-surface/80 to-transparent transition-opacity duration-200 motion-reduce:transition-none ${
          canScrollLeft ? "opacity-100" : "opacity-0"
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-surface via-surface/80 to-transparent transition-opacity duration-200 motion-reduce:transition-none ${
          canScrollRight ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
