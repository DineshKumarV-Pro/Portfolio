import Link from "next/link";
import { InsightsEffects } from "./insights-effects";
import { InsightsFilter } from "./insights-filter";
import {
  ALL_INSIGHTS_ARTICLES,
  INSIGHTS_ITEM_LIST_JSON_LD,
  INSIGHTS_PAGE_COPY,
  INSIGHTS_TOPICS,
} from "@/data/pages/insights/insights-index-data";

export function InsightsPageView() {
  return (
    <div className="ix-page" data-tone="white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(INSIGHTS_ITEM_LIST_JSON_LD),
        }}
      />

      <div className="ix">
        <header className="ix-hero ix-pg" data-pg="true">
          <h1 className="ix-title" data-pr="lines">
            {INSIGHTS_PAGE_COPY.title}
          </h1>
          <p className="ix-lede" data-pr="lines">
            {INSIGHTS_PAGE_COPY.lede}
          </p>
        </header>

        <InsightsFilter
          topics={INSIGHTS_TOPICS}
          total={ALL_INSIGHTS_ARTICLES.length}
          allLabel={INSIGHTS_PAGE_COPY.allLabel}
          ariaLabel={INSIGHTS_PAGE_COPY.filterAriaLabel}
        />

        <ul className="ix2-grid" data-pg="true">
          {ALL_INSIGHTS_ARTICLES.map((article) => (
            <li
              key={article.slug}
              className="ix2-card"
              data-topics={article.topics.join(" ")}
              data-post-item="true"
              data-pr="el"
            >
              <Link
                className="ix2-a"
                data-post={article.slug}
                href={article.href}
              >
                <div className="ix2-img" data-post-media="true">
                  {/* eslint-disable-next-line @next/next/no-img-element -- exact original dimensions and unoptimized local WebP assets */}
                  <img
                    src={article.image}
                    alt={article.alt}
                    width={2800}
                    height={1575}
                    loading={article.loading}
                    decoding="async"
                    style={{ color: "transparent" }}
                  />
                </div>
                <p className="ix2-meta">
                  <span>{article.readTime}</span>
                  <span aria-hidden="true"> · </span>
                  <time dateTime={article.dateTime}>{article.dateLabel}</time>
                  <span aria-hidden="true"> · </span>
                  <span>{article.category}</span>
                </p>
                <h2 className="ix2-title" data-post-title="true">
                  {article.title}
                </h2>
              </Link>
            </li>
          ))}
        </ul>

        <p className="ix-empty" hidden aria-hidden="true">
          {INSIGHTS_PAGE_COPY.emptyText}
        </p>

        <div className="ix-end" />
      </div>

      <InsightsEffects />
    </div>
  );
}
