import type { Metadata } from "next";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import { AboutPageView } from "@/features/about";

export const metadata: Metadata = {
  title: "Piotr Brzeziński — UX/UI & product designer — melon studio",
  description:
    "Product designer and design engineer in Poznań. I design SaaS products, apps, websites and design systems, and work in code with your developers.",
  alternates: {
    canonical: `${SITE_METADATA.url}/about`,
  },
  openGraph: {
    title: "Piotr Brzeziński — UX/UI & product designer — melon studio",
    description:
      "Product designer and design engineer in Poznań. I design SaaS products, apps, websites and design systems, and work in code with your developers.",
    url: `${SITE_METADATA.url}/about`,
    siteName: SITE_METADATA.name,
    locale: SITE_METADATA.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Piotr Brzeziński — UX/UI & product designer — melon studio",
    description:
      "Product designer and design engineer in Poznań. I design SaaS products, apps, websites and design systems, and work in code with your developers.",
  },
};

export default function AboutPage() {
  return <AboutPageView />;
}
