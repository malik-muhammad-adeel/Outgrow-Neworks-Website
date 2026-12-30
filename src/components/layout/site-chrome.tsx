import type { ReactNode } from "react";
import { SiteLayout } from "@/components/layout/site-layout";

import { SoundProvider } from "@/components/motion/sound-provider";
import { CustomCursor } from "@/components/ui/custom-cursor";

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <SoundProvider>

      <SiteLayout>{children}</SiteLayout>
      <CustomCursor />
    </SoundProvider>
  );
}
