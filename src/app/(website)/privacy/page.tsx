import type { Metadata } from "next";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import { PRIVACY_META } from "@/data/pages/legal/privacy-data";
import { PrivacyPageView } from "@/features/legal/privacy";

export const metadata: Metadata = {
  title: PRIVACY_META.title,
  description: PRIVACY_META.description,
  alternates: {
    canonical: PRIVACY_META.canonical,
  },
  openGraph: {
    title: PRIVACY_META.title,
    description: PRIVACY_META.description,
    url: PRIVACY_META.canonical,
    siteName: SITE_METADATA.name,
    locale: SITE_METADATA.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PRIVACY_META.title,
    description: PRIVACY_META.description,
  },
};

export default function PrivacyPage() {
  return <PrivacyPageView />;
}
