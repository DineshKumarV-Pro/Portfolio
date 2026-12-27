"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { InsightArticle, InsightBlock } from "@/lib/insights-content";
import { InsightCover } from "@/components/insight-cover";

interface InsightDetailSheetProps {
  article: InsightArticle;
  nextArticle?: InsightArticle;
}

function renderBlock(block: InsightBlock, index: number) {
  switch (block.type) {
    case "lede":
      return (
        <p key={index} className="pj-st__p pj-st__p--lede">
          {block.text}
        </p>
      );
    case "paragraph":
      return (
        <p key={index} className="pj-st__p">
          {block.text}
        </p>
      );
    case "list":
      return (
        <ul key={index} className="ins-ul">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div key={index} className="ps__table-wrap">
          <table className="ps__table">
            {block.caption ? <caption>{block.caption}</caption> : null}
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "code":
      return (
        <div key={index} className="ins-code-wrap">
          {block.label ? <p className="ins-code-label">{block.label}</p> : null}
          <pre className="ins-code">
            <code>{block.code}</code>
          </pre>
        </div>
      );
    case "statement":
      return (
        <blockquote key={index} className="ins-statement">
          {block.text}
        </blockquote>
      );
    case "figure":
      return (
        <figure key={index} className="ins-fig">
          {block.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt={block.alt} loading="lazy" src={block.src} />
          ) : (
            <div className="ins-fig__placeholder" role="img" aria-label={block.alt}>
              {block.alt}
            </div>
          )}
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );
    default:
      return null;
  }
}

export function InsightDetailSheet({
  article,
  nextArticle,
}: InsightDetailSheetProps) {
  const [copied, setCopied] = useState(false);
  const [closeInverted, setCloseInverted] = useState(false);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bodyEl = bodyRef.current;
    if (!bodyEl) return;

    const onScroll = () => {
      const rect = bodyEl.getBoundingClientRect();
      setCloseInverted(rect.top <= 72);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="ins-route-page">
      <div className="ov-bar">
        <Link
          href="/insights"
          className={`ov-close ins-close ${closeInverted ? "is-light-bg" : ""}`}
          aria-label="Close note and return to insights"
        >
          <span aria-hidden="true">×</span>
          <span>Close</span>
        </Link>
      </div>

      <article className="pj-sheet ins-sheet">
        <header className="pj__info ins-hero">
          <div className="pj__head">
            <nav className="ins-crumb" aria-label="Breadcrumb">
              <Link href="/insights">Insights</Link>
              <span aria-hidden="true"> › </span>
              <span>{article.title}</span>
            </nav>
            <h1 className="ins-hero__title">{article.title}</h1>
            <p className="pj__kind">
              {article.category}, {article.dateLabel}
            </p>
          </div>

          <div className="pj__body">
            <p className="ins-hero__desc">{article.excerpt}</p>
            <dl className="pj__meta ins-meta">
              <div>
                <dt>Topics</dt>
                <dd>{article.topics.join(" / ")}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  {article.status === "draft"
                    ? "Draft (unpublished)"
                    : article.dateLabel}
                </dd>
              </div>
              {article.updatedLabel ? (
                <div>
                  <dt>Updated</dt>
                  <dd>{article.updatedLabel}</dd>
                </div>
              ) : null}
              <div>
                <dt>Reading time</dt>
                <dd>{article.readTimeLabel}</dd>
              </div>
              <div>
                <dt>Author</dt>
                <dd>
                  <Link href="/#about">{article.author}</Link>
                </dd>
              </div>
            </dl>
            <button
              type="button"
              className="pp-copy"
              onClick={handleCopyLink}
            >
              {copied ? "Link copied" : "Copy link"}
            </button>
          </div>
        </header>

        <figure className="pj__fig pj__fig--hero ins-hero__fig">
          <InsightCover article={article} variant="hero" />
        </figure>

        <div ref={bodyRef} className="pj-sheet__b ins-body">
          {article.sections.map((section) => (
            <section key={section.number} className="pj-st ins-st">
              <span className="pj-st__n ins-st__n" aria-hidden="true">
                {section.number}
              </span>
              <div className="ins-st__content">
                <h2 className="pj-st__title ins-st__title">{section.title}</h2>
                {section.blocks.map((block, idx) => renderBlock(block, idx))}
              </div>
            </section>
          ))}

          <section className="pj-end pj-st ins-end">
            <div className="ins-end__inner">
              <h2 className="ins-end__title">More notes</h2>
              <div className="ins-end__links">
                <Link href="/insights" className="ins-end__link">
                  All notes →
                </Link>
                <Link href="/#insights" className="ins-end__link">
                  Back to home →
                </Link>
              </div>
            </div>
          </section>

          {nextArticle ? (
            <div className="pj-teaser ins-teaser">
              <Link
                href={`/insights/${nextArticle.slug}`}
                className="pj-teaser__card ins-teaser__card"
              >
                <div className="ins-teaser__media">
                  <InsightCover article={nextArticle} variant="card" />
                </div>
                <div className="ins-teaser__text">
                  <span className="ins-teaser__kicker">Next note</span>
                  <h3 className="ins-teaser__title">{nextArticle.title}</h3>
                </div>
              </Link>
            </div>
          ) : null}
        </div>
      </article>
    </div>
  );
}
