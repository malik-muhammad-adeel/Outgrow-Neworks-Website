import { demoEmail, demoPrivacyIntro } from "@/content/demo";
import type { HeadingCopy, SeoCopy } from "@/content/site";

export type LegalSectionCopy = {
  id: string;
  heading: string;
  paragraphs: readonly string[];
};

export type LegalDocumentCopy = {
  seo: SeoCopy;
  h1: HeadingCopy;
  updatedLabel: string;
  updated: string;
  intro: string;
  tocLabel: string;
  sections: readonly LegalSectionCopy[];
};

// DEMO [PLACEHOLDER: privacy policy text. Use a reviewed template and have a lawyer check it.]
export const privacyCopy: LegalDocumentCopy = {
  seo: {
    title: "Privacy Policy | Outgrow Networks",
    description: "How Outgrow Networks collects, uses, and protects personal information.",
  },
  h1: { before: "Privacy ", accent: "Policy" },
  updatedLabel: "Last updated",
  updated: "December 2026",
  intro: demoPrivacyIntro,
  tocLabel: "On this page",
  sections: [
    {
      id: "information-we-collect",
      heading: "Information we collect",
      paragraphs: [
        "When you submit our contact form, we collect the details you provide: your name, work email, company, website, role, contact number, monthly ad budget range, and your message.",
        "We also collect basic technical information such as browser type, device type, referring pages, and pages visited through standard server logs and, where enabled, analytics tools.",
      ],
    },
    {
      id: "how-we-use-information",
      heading: "How we use information",
      paragraphs: [
        "We use the information you submit to respond to your inquiry, prepare proposals, provide services, and send updates you ask to receive.",
        "We use technical information to keep the site secure, understand how visitors use it, and improve its content and performance.",
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "Cookies and analytics",
      paragraphs: [
        "We may use cookies and similar technologies for essential site functions and, where enabled, to measure site usage. You can control or delete cookies through your browser settings.",
      ],
    },
    {
      id: "sharing",
      heading: "How we share information",
      paragraphs: [
        "We do not sell or rent personal information. We share it only with service providers who help us operate our website and communications, or when required by law.",
      ],
    },
    {
      id: "retention",
      heading: "How long we keep information",
      paragraphs: [
        "We keep inquiry information for as long as needed to respond to your request and maintain business records, then delete or anonymize it.",
      ],
    },
    {
      id: "your-choices",
      heading: "Your choices and rights",
      paragraphs: [
        "You may ask to access, correct, or delete personal information we hold about you, or ask us to stop sending you updates. Contact us to make a request.",
        "Depending on where you live, you may have additional rights under applicable privacy law.",
      ],
    },
    {
      id: "security",
      heading: "Security",
      paragraphs: [
        "We use reasonable technical and organizational measures to protect personal information. No method of transmission or storage is completely secure.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      paragraphs: [
        "We may update this policy from time to time. The date at the top of this page shows when it was last revised.",
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      paragraphs: [
        `Questions about this policy can be sent to ${demoEmail}.`,
      ],
    },
  ],
};

// DEMO [PLACEHOLDER: terms of service text. Use a reviewed template and have a lawyer check it.]
export const termsCopy: LegalDocumentCopy = {
  seo: {
    title: "Terms of Service | Outgrow Networks",
    description: "Terms that apply to use of the Outgrow Networks website and services.",
  },
  h1: { before: "Terms of ", accent: "Service" },
  updatedLabel: "Last updated",
  updated: "December 2026",
  intro:
    "These terms apply to your use of the Outgrow Networks website and to services we provide. Specific engagements are also governed by the written proposal or agreement you approve.",
  tocLabel: "On this page",
  sections: [
    {
      id: "acceptance",
      heading: "Acceptance of terms",
      paragraphs: [
        "By using this website or engaging Outgrow Networks for services, you agree to these terms. If you do not agree, please do not use the site or our services.",
      ],
    },
    {
      id: "services",
      heading: "Services",
      paragraphs: [
        "We provide advertising, web and app development, design, search, and related growth services. The specific scope, deliverables, timeline, and fees for any engagement are set out in a written proposal or agreement that both parties approve.",
      ],
    },
    {
      id: "fees-and-payment",
      heading: "Fees and payment",
      paragraphs: [
        "Fees, billing schedule, and payment terms are stated in your proposal or agreement. Ad spend, platform fees, hosting, and similar third-party costs are paid by you directly unless stated otherwise.",
        "Work may be paused if invoices are overdue.",
      ],
    },
    {
      id: "client-responsibilities",
      heading: "Client responsibilities",
      paragraphs: [
        "You agree to provide accurate information, timely feedback and approvals, and access to the accounts, platforms, and materials needed for the work. Delays in feedback or access can affect timelines.",
      ],
    },
    {
      id: "intellectual-property",
      heading: "Intellectual property",
      paragraphs: [
        "On full payment, you own the final deliverables created specifically for your engagement, except for our pre-existing tools, templates, and third-party components, which remain the property of their owners and are licensed to you for use with the deliverables.",
      ],
    },
    {
      id: "third-party-platforms",
      heading: "Third-party platforms",
      paragraphs: [
        "We do not control advertising platforms, hosting providers, or other third-party services. Their terms, policies, availability, and pricing may change, and we are not responsible for their actions or outages.",
      ],
    },
    {
      id: "no-guarantee-of-results",
      heading: "No guarantee of results",
      paragraphs: [
        "We do not guarantee specific rankings, traffic, leads, sales, or revenue. Marketing and advertising results depend on many factors outside our control. We commit to the scope, process, and reporting described in your agreement.",
      ],
    },
    {
      id: "confidentiality",
      heading: "Confidentiality",
      paragraphs: [
        "Each party may receive confidential information from the other. Both parties agree to use it only for the engagement and to protect it with reasonable care.",
      ],
    },
    {
      id: "limitation-of-liability",
      heading: "Limitation of liability",
      paragraphs: [
        "To the maximum extent permitted by law, Outgrow Networks is not liable for indirect, incidental, or consequential damages arising from use of this website or our services. Our total liability for an engagement is limited to the fees paid to us for that engagement, unless the written agreement states otherwise.",
      ],
    },
    {
      id: "termination",
      heading: "Termination",
      paragraphs: [
        "Either party may end an engagement as described in the written agreement. Terms that by their nature should survive termination, including fees owed and intellectual property, will survive.",
      ],
    },
    {
      id: "website-use",
      heading: "Website use",
      paragraphs: [
        "You agree not to misuse this website, including attempting to interfere with its operation, accessing it through automated means that place an unreasonable load on our systems, or using its content for unlawful purposes.",
      ],
    },
    {
      id: "governing-law",
      heading: "Governing law",
      paragraphs: [
        "These terms are governed by the laws applicable in the jurisdiction where Outgrow Networks is established, unless your written agreement says otherwise.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to these terms",
      paragraphs: [
        "We may update these terms from time to time. The date at the top of this page shows when they were last revised. Continued use of the website after changes means you accept the updated terms.",
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      paragraphs: [`Questions about these terms can be sent to ${demoEmail}.`],
    },
  ],
};
