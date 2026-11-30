import type { Metadata } from "next";
import { siteCopy } from "@/content/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}

export function createPageMetadata(
  path: string,
  seo: { title: string; description: string },
): Metadata {
  const url = absoluteUrl(path);
  const image = absoluteUrl("/opengraph-image");

  return {
    metadataBase: new URL(siteUrl),
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteCopy.global.brandName,
      url,
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: siteCopy.global.brandName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [image],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteCopy.global.brandName,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/logo-mark-green.svg"),
    description: siteCopy.global.footerLine,
    email: siteCopy.global.footerContact.email,
    telephone: siteCopy.global.footerContact.phone,
    sameAs: siteCopy.global.footerContact.socials.map((social) => social.href),
  };
}
