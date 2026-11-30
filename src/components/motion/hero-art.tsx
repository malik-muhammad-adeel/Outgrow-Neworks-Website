"use client";

import { m, useScroll, useTransform } from "motion/react";

export function HeroArt() {
  const { scrollY } = useScroll();
  const stripeY = useTransform(scrollY, [0, 800], [0, -24]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] overflow-hidden opacity-70 lg:block"
    >
      <m.div
        data-motion-static
        className="absolute right-[-10%] top-[6%] h-[62%] w-[62%] rounded-full bg-sage-300/[0.06] blur-3xl"
        animate={{ x: [0, 24, 0], y: [0, -16, 0] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      />
      <m.svg
        className="absolute right-[-14%] top-[2%] h-[96%] w-auto text-green-900"
        viewBox="0 0 807 752"
        fill="currentColor"
        style={{ y: stripeY }}
      >
        <path d="M0 0h200.8L0 200.8V0Z" />
        <path d="M0 275.1 275.1 0h200.8L0 475.9v-200.8Z" />
        <path d="M0 551.3 551.3 0h200.8L0 752V551.3Z" />
        <path d="M0 752v-64.7L687.3 0h119.7L119.7 752H0Z" />
        <path d="M195.5 752 807 140.5v120.7L316.2 752H195.5Z" />
        <path d="M416.8 752 807 361.8v121.4L538.2 752H416.8Z" />
      </m.svg>
      <m.svg
        className="absolute right-[8%] top-[18%] h-[72%] w-auto text-green-800/80"
        viewBox="0 0 807 752"
        fill="currentColor"
        style={{ y: stripeY }}
      >
        <path d="M0 0h140.6L0 140.6V0Z" />
        <path d="M0 192.6 192.6 0h140.6L0 333.2V192.6Z" />
        <path d="M0 385.9 385.9 0h140.6L0 526.5V385.9Z" />
        <path d="M0 579.2 579.2 0h140.6L119.7 752H0V579.2Z" />
        <path d="M316.2 752 807 261.2v120.7L436.9 752H316.2Z" />
        <path d="M537.5 752 807 482.5v121.4L658.9 752H537.5Z" />
      </m.svg>
      <svg
        className="absolute right-[12%] top-[12%] h-[78%] w-[58%] text-sage-300"
        viewBox="0 0 520 620"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1"
      >
        <path d="M20 600 500 120" />
        <path d="M20 480 380 120" />
        <path d="M20 360 260 120" />
        <path d="M140 600 500 240" />
        <path d="M260 600 500 360" />
        <path d="M380 600 500 480" />
      </svg>
    </div>
  );
}
