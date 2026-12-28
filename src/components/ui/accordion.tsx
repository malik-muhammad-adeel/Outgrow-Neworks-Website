import type { ReactNode } from "react";

export type AccordionItem = { question: string; answer: ReactNode };

export function Accordion({ items }: { items: readonly AccordionItem[] }) {
  return (
    <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-surface">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <span className="font-serif text-lg leading-snug text-primary">{item.question}</span>
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-accent transition-transform duration-200 group-open:rotate-45"
            >
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M10 4v12M4 10h12" />
              </svg>
            </span>
          </summary>
          <div className="px-6 pb-6 text-sm leading-relaxed text-primary/78">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
