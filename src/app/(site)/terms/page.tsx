import { LegalDocument } from "@/components/sections/legal-document";
import { termsCopy } from "@/content/legal";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/terms", termsCopy.seo);

export default function TermsPage() {
  return (
    <main id="main-content" className="min-h-dvh">
      <LegalDocument copy={termsCopy} />
    </main>
  );
}
