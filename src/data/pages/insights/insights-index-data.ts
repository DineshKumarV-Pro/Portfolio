import { SITE_METADATA } from "@/data/metadata/site-metadata";
import { INSIGHT_POSTS } from "@/data/shared/insights-data";

export type InsightTopicSlug = "product-design" | "web-design" | "ai" | "pricing";

export interface InsightTopic {
  slug: InsightTopicSlug;
  name: string;
  count: number;
}

export interface InsightIndexArticle {
  slug: string;
  topics: readonly InsightTopicSlug[];
  href: string;
  image: string;
  alt: string;
  loading: "eager" | "lazy";
  readTime: string;
  dateTime: string;
  dateLabel: string;
  category: string;
  title: string;
}

export const INSIGHTS_PAGE_COPY = {
  title: "Insights",
  lede: "Short notes on how I work: product design, websites, design systems and the craft of shipping product.",
  allLabel: "All",
  filterAriaLabel: "Filter by topic",
  emptyText: "No notes on this topic yet.",
} as const;

export const INSIGHTS_TOPICS: readonly InsightTopic[] = [
  { slug: "product-design", name: "Product design", count: 8 },
  { slug: "web-design", name: "Web design", count: 6 },
  { slug: "ai", name: "AI", count: 4 },
  { slug: "pricing", name: "Pricing", count: 3 },
] as const;

const homePostBySlug = new Map(INSIGHT_POSTS.map((post) => [post.slug, post]));

function fromHomePost(
  slug: string,
  topics: readonly InsightTopicSlug[],
  loading: "eager" | "lazy",
): InsightIndexArticle {
  const post = homePostBySlug.get(slug);
  if (!post) {
    throw new Error(`Missing shared home insight post for slug "${slug}"`);
  }
  return {
    slug: post.slug,
    topics,
    href: post.href,
    image: `/media/posts/${post.slug}/image/src.webp`,
    alt: post.thumbAlt,
    loading,
    readTime: post.readTime,
    dateTime: post.dateTime,
    dateLabel: post.dateLabel,
    category: post.category,
    title: post.title,
  };
}

/**
 * Complete 13-article listing in exact order extracted from
 * reference-evidence/03-DOM/raw/insights-a053832a-rendered.html.
 * Reuses metadata for the 5 homepage posts from src/data/shared/insights-data.ts.
 */
export const ALL_INSIGHTS_ARTICLES: readonly InsightIndexArticle[] = [
  fromHomePost("fractional-product-designer", ["pricing", "product-design"], "eager"),
  fromHomePost("how-much-does-a-ux-audit-cost", ["pricing", "product-design"], "eager"),
  fromHomePost("how-we-test-a-mobile-app", ["product-design", "ai"], "eager"),
  fromHomePost("design-system-for-ai-agents", ["ai", "product-design"], "lazy"),
  fromHomePost("can-you-vibe-code-a-real-app", ["ai", "product-design"], "lazy"),
  {
    slug: "rebuilding-a-design-system",
    topics: ["product-design"],
    href: "/insights/rebuilding-a-design-system",
    image: "/media/posts/rebuilding-a-design-system/image/src.webp",
    alt: 'A towering, leaning stack of paper beside a small stack topped with a red sheet, and "Design system 17,417 → 360"',
    loading: "lazy",
    readTime: "9 min read",
    dateTime: "2026-12-04",
    dateLabel: "4 Dec 2026",
    category: "Product design",
    title: "17,417 layers in the date pickers: how I rebuilt a design system",
  },
  {
    slug: "why-startup-websites-look-the-same",
    topics: ["ai", "web-design"],
    href: "/insights/why-startup-websites-look-the-same",
    image: "/media/posts/why-startup-websites-look-the-same/image/src.webp",
    alt: 'A grid of identical white plaster web-page tiles on red, one of them black, beside "They’re fine. That’s the problem."',
    loading: "lazy",
    readTime: "11 min read",
    dateTime: "2026-12-04",
    dateLabel: "4 Dec 2026",
    category: "AI",
    title: "I looked at 60 new startup homepages. They're fine. That's the problem.",
  },
  {
    slug: "how-much-does-a-website-cost",
    topics: ["pricing", "web-design"],
    href: "/insights/how-much-does-a-website-cost",
    image: "/media/posts/how-much-does-a-website-cost/image/src.webp",
    alt: '"Website cost in 2027" in white on blue, its W in blackletter',
    loading: "lazy",
    readTime: "8 min read",
    dateTime: "2026-12-01",
    dateLabel: "1 Dec 2026",
    category: "Pricing",
    title: "How much does a startup or SaaS website cost in 2027? Real prices",
  },
  {
    slug: "webflow-framer-wordpress-or-nextjs",
    topics: ["web-design"],
    href: "/insights/webflow-framer-wordpress-or-nextjs",
    image: "/media/posts/webflow-framer-wordpress-or-nextjs/image/src.webp",
    alt: '"Webflow vs Framer vs WordPress vs Next.js" in white on black, its W in blackletter',
    loading: "lazy",
    readTime: "10 min read",
    dateTime: "2026-12-01",
    dateLabel: "1 Dec 2026",
    category: "Web design",
    title: "Webflow, Framer, WordPress or Next.js? How to choose your website stack in 2027",
  },
  {
    slug: "redefining-navigation-for-interact-saas",
    topics: ["product-design"],
    href: "/insights/redefining-navigation-for-interact-saas",
    image: "/media/posts/redefining-navigation-for-interact-saas/image/src.webp",
    alt: "Interact's new side navigation beside its dark-mode home screen",
    loading: "lazy",
    readTime: "5 min read",
    dateTime: "2025-10-07",
    dateLabel: "7 Oct 2025",
    category: "Product design",
    title: "SaaS navigation redesign: merging the menu with breadcrumbs",
  },
  {
    slug: "webgpu-the-future-of-web-applications",
    topics: ["web-design"],
    href: "/insights/webgpu-the-future-of-web-applications",
    image: "/media/posts/webgpu-the-future-of-web-applications/image/src.webp",
    alt: 'A white plaster browser window with a plaster ribbon flowing out of its screen in a wave, on near-black, beside "WebGPU or WebGL?"',
    loading: "lazy",
    readTime: "6 min read",
    dateTime: "2024-10-14",
    dateLabel: "14 Oct 2024",
    category: "Web design",
    title: "WebGPU in 2027: where it runs, and when WebGL is still enough",
  },
  {
    slug: "what-does-a-properly-designed-filter-system-look-like",
    topics: ["product-design", "web-design"],
    href: "/insights/what-does-a-properly-designed-filter-system-look-like",
    image: "/media/posts/what-does-a-properly-designed-filter-system-look-like/image/src.webp",
    alt: "Kinderkraft's category page with its filter dropdowns open, beside the phone filter panel",
    loading: "lazy",
    readTime: "5 min read",
    dateTime: "2024-10-13",
    dateLabel: "13 Oct 2024",
    category: "Product design",
    title: "What does a properly designed filter system look like?",
  },
  {
    slug: "how-does-modern-website-design-attract-more-clients",
    topics: ["web-design"],
    href: "/insights/how-does-modern-website-design-attract-more-clients",
    image: "/media/posts/how-does-modern-website-design-attract-more-clients/image/src.webp",
    alt: "The Maritex shop's home page before and after its redesign, in two browser windows",
    loading: "lazy",
    readTime: "6 min read",
    dateTime: "2024-10-10",
    dateLabel: "10 Oct 2024",
    category: "Web design",
    title: "How does modern website design attract more clients in 2027?",
  },
] as const;

export const INSIGHTS_ITEM_LIST_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Insights",
  numberOfItems: ALL_INSIGHTS_ARTICLES.length,
  itemListElement: ALL_INSIGHTS_ARTICLES.map((article, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: article.title,
    url: `${SITE_METADATA.url}${article.href}`,
  })),
} as const;
