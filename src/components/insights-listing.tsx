"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  INSIGHTS_ARTICLES,
  INSIGHTS_META,
  INSIGHT_CATEGORIES,
  type InsightCategory,
} from "@/lib/insights-content";
import { HERO_IDENTITY, HERO_NAV_ITEMS } from "@/lib/hero-content";
import { InsightCover } from "@/components/insight-cover";

type FilterValue = "all" | InsightCategory;

export function InsightsListing() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const activeCategories = useMemo(() => {
    return INSIGHT_CATEGORIES.map((category) => ({
      category,
      count: INSIGHTS_ARTICLES.filter((a) => a.topics.includes(category)).length,
    })).filter((entry) => entry.count > 0);
  }, []);

  const visibleArticles = useMemo(() => {
    if (filter === "all") return INSIGHTS_ARTICLES;
    return INSIGHTS_ARTICLES.filter((article) =>
      article.topics.includes(filter)
    );
  }, [filter]);

  return (
    <div className="ix-page" data-tone="white">
      <header className="topbar ix-topbar">
        <Link
          className="topbar__logo"
          href="/#hero"
          aria-label={HERO_IDENTITY.logoLabel}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={HERO_IDENTITY.logoSrc}
            alt={HERO_IDENTITY.logoAlt}
            loading="eager"
            width={114}
            height={50}
          />
        </Link>

        <nav className="topbar__nav" aria-label="Main">
          {HERO_NAV_ITEMS.map((item) => {
            const isArticles = item.label === "articles";
            return (
              <Link
                key={item.label}
                className={`f-u ${isArticles ? "is-u" : ""}`.trim()}
                href={isArticles ? "/insights" : `/${item.href}`}
                aria-current={isArticles ? "page" : undefined}
              >
                <span className="f-nav__in">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <Link href="/#insights" className="ix-mobile-back">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M14 8H3M7 4L3 8l4 4" />
          </svg>
          <span>Home</span>
        </Link>
      </header>

      <main id="main" className="ix-main">
        <section className="ix-hero">
          <h1 className="ix-hero__title">{INSIGHTS_META.heading}</h1>
          <p className="ix-hero__lede">{INSIGHTS_META.listingIntro}</p>
        </section>

        <nav className="ix-filter" aria-label="Filter insights by topic">
          <span className="ix-filter__rule" aria-hidden="true" />
          <div className="ix-filter__list">
            <button
              type="button"
              className={`ix-filter__btn ${filter === "all" ? "is-on" : ""}`}
              aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}
            >
              <span>All</span>
              <sup>({INSIGHTS_ARTICLES.length})</sup>
            </button>
            {activeCategories.map(({ category, count }) => (
              <button
                key={category}
                type="button"
                className={`ix-filter__btn ${
                  filter === category ? "is-on" : ""
                }`}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                <span>{category}</span>
                <sup>({count})</sup>
              </button>
            ))}
          </div>
        </nav>

        <div className="ix2-grid">
          {visibleArticles.map((article) => (
            <article key={article.slug} className="ix2-card">
              <Link href={`/insights/${article.slug}`} className="ix2-a">
                <div className="ix2-img">
                  <InsightCover article={article} variant="card" />
                </div>
                <p className="ix2-meta">
                  <span>{article.readTimeLabel}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{article.dateLabel}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{article.category}</span>
                </p>
                <h2 className="ix2-title">{article.title}</h2>
              </Link>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
