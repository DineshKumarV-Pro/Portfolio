import type { Metadata } from "next";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import { TERMS_META } from "@/data/pages/legal/terms-data";
import { TermsPageView } from "@/features/legal/terms";

export const metadata: Metadata = {
  title: TERMS_META.title,
  description: TERMS_META.description,
  alternates: {
    canonical: TERMS_META.canonical,
  },
  openGraph: {
    title: TERMS_META.title,
    description: TERMS_META.description,
    url: TERMS_META.canonical,
    siteName: SITE_METADATA.name,
    locale: SITE_METADATA.locale,
    type: "website",
    images: [
      {
        url: TERMS_META.ogImage,
        type: "image/png",
        width: 1200,
        height: 630,
        alt: TERMS_META.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TERMS_META.title,
    description: TERMS_META.description,
    images: [
      {
        url: TERMS_META.ogImage,
        type: "image/png",
        width: 1200,
        height: 630,
        alt: TERMS_META.title,
      },
    ],
  },
};

export default function TermsPage() {
  return <TermsPageView />;
}
