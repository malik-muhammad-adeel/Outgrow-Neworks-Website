import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Outgrow Engine | Outgrow Networks",
  description:
    "An immersive interactive environment exploring how Outgrow Networks connects strategy, creativity, distribution, and optimization into growth.",
  robots: { index: false, follow: false },
};

export default function EngineLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-dvh bg-dark text-white">{children}</div>;
}
