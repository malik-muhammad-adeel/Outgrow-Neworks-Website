"use client";

import { m } from "motion/react";
import type { HeadingCopy } from "@/content/site";
import { EASE, REVEAL_DISTANCE, REVEAL_DURATION } from "./config";

type WordRevealProps = {
  copy: HeadingCopy;
  level?: 1 | 2;
  tone?: "dark" | "cream";
  className?: string;
};

type Segment = {
  text: string;
  accent: boolean;
};

function splitWords(value?: string) {
  return value?.split(/\s+/).filter(Boolean) ?? [];
}

export function WordReveal({
  copy,
  level = 1,
  tone = "dark",
  className = "",
}: WordRevealProps) {
  const Tag = level === 1 ? "h1" : "h2";
  const headingClass = tone === "dark" ? "text-cream-100" : "text-green-950";
  const accentClass = tone === "dark" ? "text-sage-300" : "text-green-900";
  const segments: Segment[] = [
    ...splitWords(copy.before).map((text) => ({ text, accent: false })),
    ...splitWords(copy.accent).map((text) => ({ text, accent: true })),
    ...splitWords(copy.after).map((text) => ({ text, accent: false })),
  ];

  return (
    <Tag
      className={`font-serif ${level === 1 ? "text-h1" : "text-h2"} ${headingClass} ${className}`}
    >
      {segments.map((segment, index) => (
        <m.span
          key={`${segment.text}-${index}`}
          data-motion-word
          className={`inline-block ${index < segments.length - 1 ? "mr-[0.24em]" : ""}`}
          initial={{ opacity: 0, y: REVEAL_DISTANCE }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: REVEAL_DURATION,
            delay: index * 0.06,
            ease: EASE,
          }}
        >
          {segment.accent ? <em className={accentClass}>{segment.text}</em> : segment.text}
        </m.span>
      ))}
    </Tag>
  );
}
