import { SITE_METADATA } from "@/data/metadata/site-metadata";
import {
  getInsightArticleDetail,
  getInsightListingMeta,
} from "@/data/pages/insights/insights-detail-data";
import { InsightsDetailPageView } from "@/features/insights/detail";
import type { Metadata } from "next";

const SLUG = "what-does-a-properly-designed-filter-system-look-like";
const detail = getInsightArticleDetail(SLUG)!;
const meta = getInsightListingMeta(SLUG)!;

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
    publishedTime: meta.dateTime,
    ...(detail.updated ? { modifiedTime: detail.updated.dateTime } : {}),
    images: [{ url: detail.seo.ogImage, alt: detail.heroImage.alt }],
  },
};

export default function WhatDoesAProperlyDesignedFilterSystemLookLikePage() {
  return <InsightsDetailPageView slug={SLUG} />;
}
