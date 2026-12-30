import type { Metadata } from "next";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import { ServicesPageView } from "@/features/services";

export const metadata: Metadata = {
  title: "Design services for startups and SaaS teams — melon studio",
  description:
    "SaaS product design from $8,000, websites designed and built in Next.js from $10,000, UX audits at $3,000 and white-label design for agencies.",
  alternates: {
    canonical: `${SITE_METADATA.url}/services`,
  },
  openGraph: {
    title: "Design services for startups and SaaS teams — melon studio",
    description:
      "SaaS product design from $8,000, websites designed and built in Next.js from $10,000, UX audits at $3,000 and white-label design for agencies.",
    url: `${SITE_METADATA.url}/services`,
    siteName: SITE_METADATA.name,
    locale: SITE_METADATA.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Design services for startups and SaaS teams — melon studio",
    description:
      "SaaS product design from $8,000, websites designed and built in Next.js from $10,000, UX audits at $3,000 and white-label design for agencies.",
  },
};

export default function ServicesPage() {
  return <ServicesPageView />;
}
