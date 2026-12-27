export type InsightCategory =
  | "Engineering"
  | "Product"
  | "Systems"
  | "Notes";

export type InsightBlock =
  | {
      type: "lede";
      text: string;
    }
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "list";
      items: string[];
    }
  | {
      type: "table";
      caption?: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: "code";
      label?: string;
      code: string;
    }
  | {
      type: "statement";
      text: string;
    }
  | {
      type: "figure";
      src?: string;
      alt: string;
      caption?: string;
    };

export interface InsightSection {
  number: string;
  title: string;
  blocks: InsightBlock[];
}

export interface InsightArticle {
  slug: string;
  status: "draft" | "published";
  /** Display date once published; keep clearly marked while draft. */
  dateLabel: string;
  /** ISO date string (YYYY-MM-DD) when published. */
  isoDate?: string;
  updatedLabel?: string;
  readTimeLabel: string;
  title: string;
  coverLabel: string;
  thumbLabel: string;
  excerpt: string;
  category: InsightCategory;
  topics: InsightCategory[];
  author: string;
  /** Optional real image assets — leave undefined to render typographic draft plates. */
  homeImage?: string;
  thumb?: string;
  heroImage?: string;
  coverAlt: string;
  coverTheme: "red" | "black" | "cream";
  sections: InsightSection[];
}

export const INSIGHTS_META = {
  heading: "Insights",
  ctaLabel: "All notes",
  ctaHref: "/insights",
  listingIntro:
    "Working notes on software engineering, product building, and shipping interfaces.",
  emptyNotice: "Draft template — unpublished content.",
} as const;

/**
 * Reusable Insights data store.
 * No articles are published yet: entries below are clearly marked draft slots
 * demonstrating the full homepage row/peek experience, /insights filtering,
 * and modular /insights/[slug] article blocks without fabricating publications,
 * dates, authors, or reading times.
 */
export const INSIGHTS_ARTICLES: readonly InsightArticle[] = [
  {
    slug: "engineering-notes-template",
    status: "draft",
    dateLabel: "Draft",
    readTimeLabel: "TBD",
    title: "[Draft] Engineering notes & architecture write-up",
    coverLabel: "Engineering\nnote template",
    thumbLabel: "ENG",
    excerpt:
      "Unpublished placeholder slot for future technical notes covering frontend architecture, systems decisions, and implementation tradeoffs.",
    category: "Engineering",
    topics: ["Engineering", "Systems"],
    author: "Dinesh Kumar",
    coverAlt: "Red typographic draft cover for an engineering note template",
    coverTheme: "red",
    sections: [
      {
        number: "01",
        title: "Section heading placeholder",
        blocks: [
          {
            type: "lede",
            text: "This is an unpublished draft template showing the exact editorial structure of an article page. Replace the content inside src/lib/insights-content.ts when a real note is ready.",
          },
          {
            type: "paragraph",
            text: "Body paragraphs follow a controlled reading measure (648px max width at 18px / 1.55 line-height) so long-form technical notes stay comfortable to scan on desktop and mobile.",
          },
          {
            type: "list",
            items: [
              "Numbered red monospace section labels (.pj-st__n).",
              "Optional structured tables for comparisons or benchmarks.",
              "Optional code blocks for technical walkthroughs.",
            ],
          },
        ],
      },
      {
        number: "02",
        title: "Comparison table & code block support",
        blocks: [
          {
            type: "table",
            caption: "Draft schema fields (replace with article data)",
            headers: ["Field", "Role", "Status"],
            rows: [
              ["title", "Primary headline on row, card, and hero", "Template"],
              ["dateLabel", "Publication date once published", "Draft"],
              ["readTimeLabel", "Estimated reading duration", "TBD"],
            ],
          },
          {
            type: "code",
            label: "Example entry structure",
            code: `{
  slug: "your-article-slug",
  status: "published",
  dateLabel: "DD MMM YYYY",
  readTimeLabel: "X min read",
  category: "Engineering",
}`,
          },
        ],
      },
    ],
  },
  {
    slug: "product-building-template",
    status: "draft",
    dateLabel: "Draft",
    readTimeLabel: "TBD",
    title: "[Draft] Product building & iteration log",
    coverLabel: "Product\nlog template",
    thumbLabel: "PRD",
    excerpt:
      "Unpublished placeholder slot for notes on scoping early products, shipping iterations, and learning from real user feedback.",
    category: "Product",
    topics: ["Product", "Notes"],
    author: "Dinesh Kumar",
    coverAlt: "Black typographic draft cover for a product log template",
    coverTheme: "black",
    sections: [
      {
        number: "01",
        title: "Context placeholder",
        blocks: [
          {
            type: "lede",
            text: "Reserved for a real product build log. No publication date, metric, or outcome is claimed while this entry remains in draft.",
          },
          {
            type: "statement",
            text: "Statement blocks highlight a single key takeaway between regular prose sections.",
          },
        ],
      },
    ],
  },
  {
    slug: "systems-and-ui-template",
    status: "draft",
    dateLabel: "Draft",
    readTimeLabel: "TBD",
    title: "[Draft] Interface systems & motion breakdown",
    coverLabel: "UI systems\ntemplate",
    thumbLabel: "SYS",
    excerpt:
      "Unpublished placeholder slot for breakdowns of layout grids, design tokens, scroll choreography, and responsive UI engineering.",
    category: "Systems",
    topics: ["Systems", "Engineering"],
    author: "Dinesh Kumar",
    coverAlt: "Cream typographic draft cover for a UI systems template",
    coverTheme: "cream",
    sections: [
      {
        number: "01",
        title: "Breakdown placeholder",
        blocks: [
          {
            type: "lede",
            text: "Reserved for future interface and motion breakdowns. Set homeImage, thumb, and heroImage in src/lib/insights-content.ts once original cover art is ready.",
          },
          {
            type: "paragraph",
            text: "When real image paths are supplied, the homepage sticky preview, mobile thumbnail, /insights cards, and article hero automatically render them instead of the typographic draft plate.",
          },
        ],
      },
    ],
  },
];

export const INSIGHT_CATEGORIES: readonly InsightCategory[] = [
  "Engineering",
  "Product",
  "Systems",
  "Notes",
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS_ARTICLES.find((article) => article.slug === slug);
}

export function getNextInsight(slug: string): InsightArticle | undefined {
  if (INSIGHTS_ARTICLES.length <= 1) return undefined;
  const idx = INSIGHTS_ARTICLES.findIndex((article) => article.slug === slug);
  if (idx === -1) return INSIGHTS_ARTICLES[0];
  return INSIGHTS_ARTICLES[(idx + 1) % INSIGHTS_ARTICLES.length];
}
