"use client";

import { m, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
};

export function TiltCard({ children, className = "", maxTilt = 4 }: TiltCardProps) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => setActive(finePointer.matches && !reducedMotion.matches);

    sync();
    finePointer.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      finePointer.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  if (!active) {
    return <div data-tilt-card="" data-tilt-active="false" className={className}>{children}</div>;
  }
  return <InteractiveTiltCard className={className} maxTilt={maxTilt}>{children}</InteractiveTiltCard>;
}

function InteractiveTiltCard({ children, className, maxTilt = 4 }: TiltCardProps) {
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlowX = useMotionValue(0);
  const rawGlowY = useMotionValue(0);
  const rawGlowOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24, mass: 0.4 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24, mass: 0.4 });
  const glowX = useSpring(rawGlowX, { stiffness: 300, damping: 30, mass: 0.4 });
  const glowY = useSpring(rawGlowY, { stiffness: 300, damping: 30, mass: 0.4 });
  const glowOpacity = useSpring(rawGlowOpacity, { stiffness: 220, damping: 26 });

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set(-(py - 0.5) * maxTilt * 2);
    rawGlowX.set(event.clientX - rect.left);
    rawGlowY.set(event.clientY - rect.top);
    rawGlowOpacity.set(1);
  }

  function reset() {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlowOpacity.set(0);
  }

  return (
    <m.div
      data-tilt-card=""
      data-tilt-active="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      className={`relative isolate ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 900, transformStyle: "preserve-3d" }}
    >
      <m.div
        aria-hidden="true"
        data-tilt-glow=""
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
        style={{ opacity: glowOpacity }}
      >
        <m.div
          className="absolute -left-24 -top-24 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(77,131,197,0.38),transparent_70%)] blur-2xl"
          style={{ x: glowX, y: glowY }}
        />
      </m.div>
      {children}
    </m.div>
  );
}
