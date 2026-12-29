import type { Metadata } from "next";
import { InsightsPageView } from "@/features/insights";

export const metadata: Metadata = {
  title: "Product design, design systems & AI notes — melon studio",
  description:
    "Pricing guides, stack comparisons, original data on startup websites, and notes on design systems and AI agents, by Piotr Brzeziński.",
  openGraph: {
    title: "Product design, design systems & AI notes — melon studio",
    description:
      "Pricing guides, stack comparisons, original data on startup websites, and notes on design systems and AI agents, by Piotr Brzeziński.",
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
