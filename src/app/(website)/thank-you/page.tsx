import type { Metadata } from "next";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import { ThankYouPageView } from "@/features/thank-you";

export const metadata: Metadata = {
  title: `Thank you — ${SITE_METADATA.name}`,
  description:
    "Confirmation step for inquiries sent to Dinesh Kumar, with direct email fallback and links back to the portfolio.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return <ThankYouPageView />;
}
