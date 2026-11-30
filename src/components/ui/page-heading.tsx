import type { HeadingCopy } from "@/content/site";

export function PageHeading({ copy, className = "" }: { copy: HeadingCopy; className?: string }) {
  return (
    <h1 className={`font-serif text-h1 text-cream-100 ${className}`}>
      {copy.before}
      {copy.accent ? <em className="text-sage-300">{copy.accent}</em> : null}
      {copy.after}
    </h1>
  );
}
