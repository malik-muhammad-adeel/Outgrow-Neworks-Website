"use client";

import { useSound } from "@/components/motion/sound-provider";
import { siteCopy } from "@/content/site";

export function SoundToggle() {
  const { enabled, toggle } = useSound();
  const hint = enabled ? siteCopy.global.sound.offLabel : siteCopy.global.sound.onLabel;

  return (
    <button
      type="button"
      data-sound-toggle=""
      aria-pressed={enabled}
      aria-label={siteCopy.global.sound.label}
      title={hint}
      onClick={toggle}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors hover:bg-primary/5"
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 9.5h3.2L11.5 6v12l-4.3-3.5H4z" />
        {enabled ? (
          <>
            <path d="M15 9.2a4 4 0 0 1 0 5.6" />
            <path d="M17.8 6.6a7.6 7.6 0 0 1 0 10.8" />
          </>
        ) : (
          <>
            <path d="M15.2 9.5l5 5" />
            <path d="M20.2 9.5l-5 5" />
          </>
        )}
      </svg>
    </button>
  );
}
