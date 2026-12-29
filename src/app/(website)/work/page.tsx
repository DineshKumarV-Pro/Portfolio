import type { Metadata } from "next";
import { WorkPageView } from "@/features/work";

export const metadata: Metadata = {
  title: "Website, app & SaaS design case studies — melon studio",
  description:
    "Case studies in SaaS product design, web apps and Next.js websites: Mastercard, Huuuge Games, IPG Mediabrands, All Aces Games and agency partners.",
  openGraph: {
    title: "Website, app & SaaS design case studies — melon studio",
    description:
      "Case studies in SaaS product design, web apps and Next.js websites: Mastercard, Huuuge Games, IPG Mediabrands, All Aces Games and agency partners.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Website, app & SaaS design case studies — melon studio",
    description:
      "Case studies in SaaS product design, web apps and Next.js websites: Mastercard, Huuuge Games, IPG Mediabrands, All Aces Games and agency partners.",
  },
};

export default function WorkPage() {
  return <WorkPageView />;
}
