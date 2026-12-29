import type { Metadata } from "next";
import { siteCopy } from "@/content/site";

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
const fallbackUrl = "https://outgrownetworks.com";
const origin = new URL(configuredUrl || fallbackUrl);
const isLoopback = ["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname);
const siteUrl = process.env.NODE_ENV === "production" && isLoopback ? fallbackUrl : origin.origin;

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
    logo: absoluteUrl("/brand/logo-mark-navy.svg"),
    description: siteCopy.global.footerLine,
    "@id": absoluteUrl("/#organization"),
  };
}
