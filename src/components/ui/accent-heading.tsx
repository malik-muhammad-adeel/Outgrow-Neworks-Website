import type { HeadingCopy } from "@/content/site";

type AccentHeadingProps = {
  copy: HeadingCopy;
  id?: string;
  level?: 1 | 2;
  tone?: "dark" | "cream";
  className?: string;
};

export function AccentHeading({
  copy,
  id,
  level = 2,
  tone = "dark",
  className = "",
}: AccentHeadingProps) {
  const Tag = level === 1 ? "h1" : "h2";
  const headingClass = tone === "dark" ? "text-white" : "text-primary";
  const accentClass = tone === "dark" ? "text-[#9EC2F0]" : "text-accent";

  return (
    <Tag
      id={id}
      className={`font-serif ${level === 1 ? "text-h1" : "text-h2"} ${headingClass} ${className}`}
    >
      {copy.before}
      {copy.accent ? <em className={accentClass}>{copy.accent}</em> : null}
      {copy.after}
    </Tag>
  );
}
