import type { Metadata } from "next";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import { InsightsPageView } from "@/features/insights";

export const metadata: Metadata = {
  title: "Product design, design systems & AI notes — melon studio",
  description:
    "Pricing guides, stack comparisons, original data on startup websites, and notes on design systems and AI agents, by Piotr Brzeziński.",
  alternates: {
    canonical: `${SITE_METADATA.url}/insights`,
  },
  openGraph: {
    title: "Product design, design systems & AI notes — melon studio",
    description:
      "Pricing guides, stack comparisons, original data on startup websites, and notes on design systems and AI agents, by Piotr Brzeziński.",
    url: `${SITE_METADATA.url}/insights`,
    siteName: SITE_METADATA.name,
    locale: SITE_METADATA.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Product design, design systems & AI notes — melon studio",
    description:
      "Pricing guides, stack comparisons, original data on startup websites, and notes on design systems and AI agents, by Piotr Brzeziński.",
  },
};

export default function InsightsPage() {
  return <InsightsPageView />;
}
