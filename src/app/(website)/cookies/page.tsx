import type { Metadata } from "next";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import { COOKIES_META } from "@/data/pages/legal/cookies-data";
import { CookiesPageView } from "@/features/legal/cookies";

export const metadata: Metadata = {
  title: COOKIES_META.title,
  description: COOKIES_META.description,
  alternates: {
    canonical: COOKIES_META.canonical,
  },
  openGraph: {
    title: COOKIES_META.title,
    description: COOKIES_META.description,
    url: COOKIES_META.canonical,
    siteName: SITE_METADATA.name,
    locale: SITE_METADATA.locale,
    type: "website",
    images: [
      {
        url: COOKIES_META.ogImage,
        type: "image/png",
        width: 1200,
        height: 630,
        alt: COOKIES_META.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: COOKIES_META.title,
    description: COOKIES_META.description,
    images: [
      {
        url: COOKIES_META.ogImage,
        type: "image/png",
        width: 1200,
        height: 630,
        alt: COOKIES_META.title,
      },
    ],
  },
};

export default function CookiesPage() {
  return <CookiesPageView />;
}
