"use client";

import { m, useScroll, useTransform } from "motion/react";

const OUTER_STRIPES = [
  "M0 0h200.8L0 200.8V0Z",
  "M0 275.1 275.1 0h200.8L0 475.9v-200.8Z",
  "M0 551.3 551.3 0h200.8L0 752V551.3Z",
  "M0 752v-64.7L687.3 0h119.7L119.7 752H0Z",
  "M195.5 752 807 140.5v120.7L316.2 752H195.5Z",
  "M416.8 752 807 361.8v121.4L538.2 752H416.8Z",
];

const INNER_STRIPES = [
  "M0 0h140.6L0 140.6V0Z",
  "M0 192.6 192.6 0h140.6L0 333.2V192.6Z",
  "M0 385.9 385.9 0h140.6L0 526.5V385.9Z",
  "M0 579.2 579.2 0h140.6L119.7 752H0V579.2Z",
  "M316.2 752 807 261.2v120.7L436.9 752H316.2Z",
  "M537.5 752 807 482.5v121.4L658.9 752H537.5Z",
];

const HAIRLINES = [
  "M20 600 500 120",
  "M20 480 380 120",
  "M20 360 260 120",
  "M140 600 500 240",
  "M260 600 500 360",
  "M380 600 500 480",
];

export function HeroArt() {
  const { scrollY } = useScroll();
  const stripeY = useTransform(scrollY, [0, 800], [0, -24]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-64 w-64 translate-x-12 opacity-40 lg:hidden"
      >
        <svg
          className="h-full w-full text-green-900"
          viewBox="0 0 807 752"
          fill="currentColor"
        >
          {OUTER_STRIPES.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      </div>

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
          {OUTER_STRIPES.map((d) => (
            <path key={d} d={d} />
          ))}
        </m.svg>
        <m.svg
          className="absolute right-[8%] top-[18%] h-[72%] w-auto text-green-800/80"
          viewBox="0 0 807 752"
          fill="currentColor"
          style={{ y: stripeY }}
        >
          {INNER_STRIPES.map((d) => (
            <path key={d} d={d} />
          ))}
        </m.svg>
        <svg
          className="absolute right-[12%] top-[12%] h-[78%] w-[58%] text-sage-300"
          viewBox="0 0 520 620"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="1"
        >
          {HAIRLINES.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      </div>
    </>
  );
}
