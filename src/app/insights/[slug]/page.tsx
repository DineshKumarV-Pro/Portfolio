import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightDetailSheet } from "@/components/insight-detail-sheet";
import {
  INSIGHTS_ARTICLES,
  getInsightBySlug,
  getNextInsight,
} from "@/lib/insights-content";

export function generateStaticParams() {
  return INSIGHTS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: "Note not found" };

  return {
    title: `${article.title} — Dinesh Kumar`,
    description: article.excerpt,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  const nextArticle = getNextInsight(article.slug);

  return <InsightDetailSheet article={article} nextArticle={nextArticle} />;
}
