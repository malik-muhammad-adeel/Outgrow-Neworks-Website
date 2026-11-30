"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { EASE } from "./config";

type ParsedValue = {
  prefix: string;
  target: number;
  suffix: string;
  decimals: number;
};

function parseValue(value: string): ParsedValue | null {
  const match = value.trim().match(/^([+-]?)(\d+(?:\.\d+)?)(%?)$/);

  if (!match) {
    return null;
  }

  return {
    prefix: match[1],
    target: Number(match[2]),
    suffix: match[3],
    decimals: match[2].includes(".") ? match[2].split(".")[1].length : 0,
  };
}

export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const parsed = useMemo(() => parseValue(value), [value]);

  useEffect(() => {
    if (!parsed || reduceMotion !== false || !inView) {
      return;
    }

    const proxy = { current: 0 };
    const controls = animate(proxy, { current: parsed.target }, {
      duration: 0.8,
      ease: EASE,
      onUpdate: () => {
        setDisplay(`${parsed.prefix}${proxy.current.toFixed(parsed.decimals)}${parsed.suffix}`);
      },
    });

    return () => controls.stop();
  }, [inView, parsed, reduceMotion]);

  return (
    <span ref={ref} data-motion-static className={className}>
      {display}
    </span>
  );
}
