import { WordReveal } from "@/components/motion/word-reveal";
import type { HeadingCopy } from "@/content/site";

export function PageHeading({ copy, className = "" }: { copy: HeadingCopy; className?: string }) {
  return <WordReveal copy={copy} level={1} tone="dark" className={className} />;
}
