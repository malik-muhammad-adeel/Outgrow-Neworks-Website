import type { HeadingCopy, SeoCopy } from "@/content/site";

export type LegalSectionCopy = {
  id: string;
  heading: string;
  paragraphs: readonly string[];
};

export type LegalNoticeCopy = {
  eyebrow: string;
  heading: string;
  paragraphs: readonly string[];
  ctaLabel: string;
  ctaHref: string;
  footnote: string;
};

export type LegalDocumentCopy = {
  seo: SeoCopy;
  h1: HeadingCopy;
  statusLabel: string;
  status: string;
  intro: string;
  tocLabel: string;
  notice: LegalNoticeCopy;
  sections: readonly LegalSectionCopy[];
};

// TODO(owner): replace the pending notice with an owner/lawyer-reviewed privacy policy before launch.
export const privacyCopy: LegalDocumentCopy = {
  seo: {
    title: "Privacy Policy | Outgrow Networks",
    description: "Privacy information for Outgrow Networks and how to reach us with privacy questions.",
  },
  h1: { before: "Privacy ", accent: "Policy" },
  statusLabel: "Status",
  status: "In preparation",
  intro:
    "Our full Privacy Policy is being finalized. Until it is published, this page explains how to reach us with privacy questions or requests.",
  tocLabel: "On this page",
  notice: {
    eyebrow: "NOTICE",
    heading: "Privacy Policy in preparation",
    paragraphs: [
      "We are preparing a full Privacy Policy with a reviewed template before publishing it here.",
      "For privacy questions or requests about the information you submit through this site, contact us and we will follow up.",
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
    footnote: "This page will be updated when the reviewed policy is published.",
  },
  sections: [],
};

// TODO(owner): replace the pending notice with owner/lawyer-reviewed terms before launch.
export const termsCopy: LegalDocumentCopy = {
  seo: {
    title: "Terms of Service | Outgrow Networks",
    description: "Terms information for Outgrow Networks and how to reach us with questions.",
  },
  h1: { before: "Terms of ", accent: "Service" },
  statusLabel: "Status",
  status: "In preparation",
  intro:
    "Our full website Terms of Service are being finalized. Specific client engagements are governed by the written proposal or agreement you approve.",
  tocLabel: "On this page",
  notice: {
    eyebrow: "NOTICE",
    heading: "Terms of Service in preparation",
    paragraphs: [
      "We are preparing the website terms with a reviewed template before publishing them here.",
      "For questions about website use or terms before they are published, contact us and we will follow up.",
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
    footnote: "This page will be updated when the reviewed terms are published.",
  },
  sections: [],
};
