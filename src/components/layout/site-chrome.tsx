import type { ReactNode } from "react";
import { SiteLayout } from "@/components/layout/site-layout";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SoundProvider } from "@/components/motion/sound-provider";
import { CustomCursor } from "@/components/ui/custom-cursor";

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <SoundProvider>
      <ScrollProgress />
      <SiteLayout>{children}</SiteLayout>
      <CustomCursor />
    </SoundProvider>
  );
}
