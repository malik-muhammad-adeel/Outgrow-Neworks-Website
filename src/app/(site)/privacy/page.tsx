import { LegalDocument } from "@/components/sections/legal-document";
import { privacyCopy } from "@/content/legal";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/privacy", privacyCopy.seo);

export default function PrivacyPage() {
  return (
    <main id="main-content" className="min-h-dvh">
      <LegalDocument copy={privacyCopy} />
    </main>
  );
}
