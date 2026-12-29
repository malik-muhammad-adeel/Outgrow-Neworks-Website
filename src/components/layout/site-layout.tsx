import { Suspense, type ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Suspense><Header /></Suspense>
      <div className="flex-1">{children}</div>
      <Suspense><Footer /></Suspense>
    </div>
  );
}






