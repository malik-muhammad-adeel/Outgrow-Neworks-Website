"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  as?: "div" | "li";
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ as: Tag = "div", children, className = "", delay = 0 }: RevealProps) {
  const root = useRef<HTMLDivElement & HTMLLIElement>(null);
  const [pending, setPending] = useState(false);
  useEffect(() => {
    const element = root.current;
    if (!element || !("IntersectionObserver" in window)) return;
    // Observe only after this component hydrates, including delayed Suspense content.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        setPending(!entry.isIntersecting);
        if (entry.isIntersecting) observer.unobserve(entry.target);
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <Tag ref={root} data-motion-reveal data-reveal-pending={pending ? "" : undefined} className={className} style={{ "--reveal-delay": `${delay}s` } as CSSProperties}>
      {children}
    </Tag>
  );
}
