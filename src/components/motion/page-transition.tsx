"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          entry.target.setAttribute("data-reveal-pending", "");
          continue;
        }
        entry.target.removeAttribute("data-reveal-pending");
        observer.unobserve(entry.target);
      }
    });
    for (const element of container.querySelectorAll("[data-motion-reveal]")) {
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return <div ref={root} data-motion-page>{children}</div>;
}
