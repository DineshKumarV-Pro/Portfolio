import { SITE_METADATA } from "@/data/metadata/site-metadata";
import { getWorkDetailBySlug } from "@/data/pages/work/work-detail-data";
import { WorkDetailPageView } from "@/features/work/detail";
import type { Metadata } from "next";

const SLUG = "allaces-games";
const detail = getWorkDetailBySlug(SLUG)!;

export const metadata: Metadata = {
  title: detail.seo.title,
  description: detail.seo.description,
  alternates: { canonical: detail.seo.canonical },
  openGraph: {
    type: "article",
    title: detail.seo.title,
    description: detail.seo.description,
    url: detail.seo.canonical,
    siteName: SITE_METADATA.name,
    locale: SITE_METADATA.locale,
  },
};

export default function AllAcesGamesPage() {
  return <WorkDetailPageView slug={SLUG} />;
}
