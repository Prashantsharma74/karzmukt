import type { Metadata } from "next";
import { site } from "@/lib/site";

const DEFAULT_SITE_URL = "https://karzmukt.com";

const defaultSocialImage = {
  url: "/karz-mukt-logo.png",
  width: 963,
  height: 335,
  alt: "Karz Mukt — Karz Se Azaadi, Behtar Kal Ki Shuruaat",
};

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  return DEFAULT_SITE_URL;
}

export function rootMetadata(): Metadata {
  const base = getSiteUrl();
  const defaultTitle = "Karz Mukt — Debt Resolution Desk in India";
  const defaultDescription =
    "Karz Mukt helps borrowers in India organise loans and credit cards, record recovery harassment, and seek a written settlement or revised EMI. Not a lender. No guaranteed waiver.";

  return {
    metadataBase: new URL(base),
    title: {
      default: defaultTitle,
      template: "%s",
    },
    description: defaultDescription,
    applicationName: site.name,
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      title: defaultTitle,
      description: defaultDescription,
      url: base,
      images: [defaultSocialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description: defaultDescription,
      images: [defaultSocialImage.url],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

type PageMetaOptions = {
  title: string;
  description: string;
  /** Path beginning with `/`, e.g. `/about` */
  path?: string;
  noIndex?: boolean;
  openGraphType?: "website" | "article";
  keywords?: string[];
};

export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
  openGraphType = "website",
  keywords,
}: PageMetaOptions): Metadata {
  const base = getSiteUrl();
  const url = path ? `${base}${path}` : undefined;

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: url ? { canonical: url } : undefined,
    robots: noIndex ? { index: false, follow: false, nocache: true } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_IN",
      type: openGraphType,
      images: [defaultSocialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultSocialImage.url],
    },
  };
}

export function organizationJsonLd(): Record<string, unknown> {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url,
    description: site.line,
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}