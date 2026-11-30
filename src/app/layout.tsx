import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { MotionProvider } from "@/components/layout/motion-provider";
import { SiteLayout } from "@/components/layout/site-layout";
import { siteCopy } from "@/content/site";
import { createPageMetadata, organizationJsonLd } from "@/lib/seo";
import "@/styles/globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  fallback: ["Inter", "sans-serif"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
  fallback: ["Newsreader", "serif"],
});

export const metadata: Metadata = createPageMetadata("/", siteCopy.global.seo);
const jsonLd = JSON.stringify(organizationJsonLd()).replace(/</g, "\\u003c");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${instrumentSerif.variable} h-full`}>
      <body className="min-h-full bg-ink-950 font-sans text-cream-100 antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-sage-300 focus:px-4 focus:py-2 focus:text-ink-950"
        >
          {siteCopy.global.skipLink}
        </a>
        <MotionProvider>
          <SiteLayout>{children}</SiteLayout>
        </MotionProvider>
      </body>
    </html>
  );
}
