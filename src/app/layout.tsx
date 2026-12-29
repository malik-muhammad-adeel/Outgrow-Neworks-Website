import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/layout/motion-provider";
import { SiteLayout } from "@/components/layout/site-layout";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SoundProvider } from "@/components/motion/sound-provider";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { siteCopy } from "@/content/site";
import { createPageMetadata, organizationJsonLd } from "@/lib/seo";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = createPageMetadata("/", siteCopy.global.seo);
const jsonLd = JSON.stringify(organizationJsonLd()).replace(/</g, "\\u003c");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${plusJakarta.variable} h-full`}>
      <body className="min-h-full bg-background font-sans text-text antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
        >
          {siteCopy.global.skipLink}
        </a>
        <MotionProvider>
          <SoundProvider>
            <ScrollProgress />
            <SiteLayout>{children}</SiteLayout>
          </SoundProvider>
        </MotionProvider>
        <CustomCursor />
      </body>
    </html>
  );
}
