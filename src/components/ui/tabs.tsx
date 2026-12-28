"use client";

import { useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

export type TabItem = { id: string; label: string; content: ReactNode };

type TabsProps = {
  label: string;
  items: readonly TabItem[];
  className?: string;
  tone?: "cream" | "dark";
};

export function Tabs({ label, items, className = "", tone = "cream" }: TabsProps) {
  const baseId = useId();
  const [active, setActive] = useState(items[0]?.id ?? "");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeItem = items.find((item) => item.id === active) ?? items[0];

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % items.length;
    if (event.key === "ArrowLeft") next = (index - 1 + items.length) % items.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = items.length - 1;
    const target = items[next];
    if (!target) return;
    setActive(target.id);
    tabRefs.current[next]?.focus();
  };

  if (!activeItem) return null;

  const pillBase =
    "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors";
  const activeClass = tone === "dark" ? "bg-white text-primary" : "bg-primary text-white";
  const inactiveClass =
    tone === "dark" ? "text-white/75 hover:text-white" : "text-primary/70 hover:text-primary";

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className={`inline-flex flex-wrap gap-1 rounded-full border p-1 ${
          tone === "dark" ? "border-white/15 bg-white/5" : "border-border bg-surface"
        }`}
      >
        {items.map((item, index) => {
          const selected = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={`${pillBase} ${selected ? activeClass : inactiveClass}`}
              onClick={() => setActive(item.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel-${activeItem.id}`}
        aria-labelledby={`${baseId}-tab-${activeItem.id}`}
        tabIndex={0}
        className="mt-8"
      >
        {activeItem.content}
      </div>
    </div>
  );
}
