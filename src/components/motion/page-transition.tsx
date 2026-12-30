import type { ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  return <div data-motion-page>{children}</div>;
}
