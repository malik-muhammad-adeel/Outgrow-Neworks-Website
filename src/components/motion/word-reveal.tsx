import type { CSSProperties } from "react";
import type { HeadingCopy } from "@/content/site";

type WordRevealProps = {
  copy: HeadingCopy;
  level?: 1 | 2;
  tone?: "dark" | "cream";
  className?: string;
};

type Segment = { text: string; accent: boolean };

function splitWords(value?: string) {
  return value?.split(/\s+/).filter(Boolean) ?? [];
}

export function WordReveal({ copy, level = 1, tone = "dark", className = "" }: WordRevealProps) {
  const Tag = level === 1 ? "h1" : "h2";
  const headingClass = tone === "dark" ? "text-white" : "text-primary";
  const accentClass = tone === "dark" ? "text-[#9EC2F0]" : "text-accent";
  const segments: Segment[] = [
    ...splitWords(copy.before).map((text) => ({ text, accent: false })),
    ...splitWords(copy.accent).map((text) => ({ text, accent: true })),
    ...splitWords(copy.after).map((text) => ({ text, accent: false })),
  ];

  return (
    <Tag className={`font-serif ${level === 1 ? "text-h1" : "text-h2"} ${headingClass} ${className}`}>
      {segments.map((segment, index) => (
        <span key={`${segment.text}-${index}`}>
          <span
            data-motion-word
            className="inline-block"
            style={{ "--word-delay": index * 0.06 + "s" } as CSSProperties}
          >
            {segment.accent ? <em className={accentClass}>{segment.text}</em> : segment.text}
          </span>
          {index < segments.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
