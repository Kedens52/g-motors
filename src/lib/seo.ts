import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

const baseUrl = siteConfig.url;

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function createMetadata({
  title,
  description,
  path = "/",
  image = "/images/services/hero-bay.jpg",
  noIndex = false,
  keywords,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = title.includes("G-Motors") ? title : `${title} — G-Motors`;
  const ogImage = absoluteUrl(image);

  return {
    title: fullTitle,
    description,
    keywords: keywords?.length ? keywords : undefined,
    metadataBase: new URL(baseUrl),
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "ru_RU",
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
