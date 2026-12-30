import type { Metadata } from "next";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import { getServiceDetail } from "@/data/pages/services/service-detail-data";
import { ServiceDetailPageView } from "@/features/services/detail";

const data = getServiceDetail("design-for-agencies");

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
  alternates: { canonical: data.meta.canonical },
  openGraph: {
    title: data.meta.title,
    description: data.meta.description,
    url: data.meta.canonical,
    siteName: SITE_METADATA.name,
    locale: SITE_METADATA.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: data.meta.title,
    description: data.meta.description,
  },
};

export default function DesignForAgenciesPage() {
  return <ServiceDetailPageView data={data} />;
}
