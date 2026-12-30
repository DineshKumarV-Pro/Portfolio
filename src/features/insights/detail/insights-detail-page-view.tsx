import Link from "next/link";
import type { ReactNode } from "react";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import {
  ALL_INSIGHTS_ARTICLES,
  type InsightIndexArticle,
} from "@/data/pages/insights/insights-index-data";
import {
  getInsightArticleDetail,
  getInsightListingMeta,
  getNextInsightArticle,
  getPrevInsightArticle,
  type ArticleBodyBlock,
  type InsightArticleDetail,
} from "@/data/pages/insights/insights-detail-data";
import { InsightsCopyLink } from "./insights-detail-copy-link";
import { InsightsDetailEffects } from "./insights-detail-effects";
import "./insights-detail.css";

interface InsightsDetailPageViewProps {
  slug: string;
}

const WHO_LABELS: Record<string, string> = {
  me: "me",
  model: "model",
  both: "model + me",
  people: "people",
};

const END_COPY = {
  title: "Need a website, app or SaaS designed?",
  start: "Start a project",
  allInsights: "All insights",
  allDoneLabel: "That was the last one",
  allDoneTitle: "All done",
};

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function Mask({ children }: { children: ReactNode }) {
  return (
    <span className="mask">
      <span className="up">{children}</span>
    </span>
  );
}

function EndArrow() {
  return (
    <svg className="pj-end__arr" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

/**
 * Parses markdown-style inline links `[label](href)` produced by the original
 * Melon Studio bundle's `g.Z` formatter, rendering internal links via Next Link
 * and external links with safe target/rel attributes.
 */
function RichText({
  text,
  className = "ps__a",
}: {
  text: string;
  className?: string;
}) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIdx = 0;
  let m: RegExpExecArray | null;
  let key = 0;

  while ((m = re.exec(text)) !== null) {
    if (m.index > lastIdx) {
      parts.push(text.slice(lastIdx, m.index));
    }
    const label = m[1];
    const href = m[2];
    if (href.startsWith("/")) {
      parts.push(
        <Link key={key++} className={className} href={href}>
          {label}
        </Link>
      );
    } else {
      parts.push(
        <a
          key={key++}
          className={className}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {label}
        </a>
      );
    }
    lastIdx = m.index + m[0].length;
  }

  if (lastIdx < text.length) {
    parts.push(text.slice(lastIdx));
  }

  return <>{parts}</>;
}

function ArticleCrumb({
  current,
  peek = false,
}: {
  current: string;
  peek?: boolean;
}) {
  const inner = (
    <Mask>
      {peek ? (
        <span className="pj-crumb__up">Insights</span>
      ) : (
        <Link className="pj-crumb__up" href="/insights">
          Insights
        </Link>
      )}
      <span className="pj-crumb__sep" aria-hidden="true">
        ›
      </span>
      <span className="pj-crumb__here" aria-current={peek ? undefined : "page"}>
        {current}
      </span>
    </Mask>
  );
  return peek ? (
    <p className="pj-crumb">{inner}</p>
  ) : (
    <nav className="pj-crumb" aria-label="Breadcrumb">
      {inner}
    </nav>
  );
}

function ArticleHeaderInfo({
  detail,
  meta,
  peek = false,
}: {
  detail: InsightArticleDetail;
  meta: InsightIndexArticle;
  peek?: boolean;
}) {
  const topicNames = meta.topics.map((t) => {
    switch (t) {
      case "product-design":
        return "Product design";
      case "web-design":
        return "Web design";
      case "ai":
        return "AI";
      case "pricing":
        return "Pricing";
      default:
        return t;
    }
  });

  const rows: { label: string; values: ReactNode[] }[] = [
    {
      label: topicNames.length > 1 ? "Topics" : "Topic",
      values: topicNames.map((name) => name),
    },
    {
      label: "Published",
      values: [
        <time key="date" dateTime={meta.dateTime}>
          {meta.dateLabel}
        </time>,
      ],
    },
    ...(detail.updated
      ? [
          {
            label: "Updated",
            values: [
              <time key="updated" dateTime={detail.updated.dateTime}>
                {detail.updated.label}
              </time>,
            ],
          },
        ]
      : []),
    {
      label: "Reading time",
      values: [meta.readTime],
    },
    {
      label: "Author",
      values: [
        peek ? (
          detail.author
        ) : (
          <Link key="author" className="pj__topic" href="/about">
            {detail.author}
          </Link>
        ),
      ],
    },
  ];

  return (
    <div
      className="pj__info"
      data-pg={peek ? undefined : "true"}
      aria-hidden={peek || undefined}
    >
      <div className="pj__head">
        <ArticleCrumb current={detail.title} peek={peek} />
        {peek ? (
          <p className="pj__title">{detail.title}</p>
        ) : (
          <h1 className="pj__title" tabIndex={-1} data-pr="lines">
            {detail.title}
          </h1>
        )}
        <p className="pj__kind">
          <Mask>{`${meta.category}, ${meta.dateLabel}`}</Mask>
        </p>
      </div>

      <div className="pj__body">
        <p className="pj__desc" data-pr={peek ? undefined : "lines"}>
          {detail.excerpt}
        </p>
        <dl className="pj__meta">
          {rows.map(({ label, values }) => (
            <div key={label}>
              <dt>
                <Mask>{label}</Mask>
              </dt>
              <dd>
                {values.map((v, idx) => (
                  <Mask key={idx}>{v}</Mask>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="pj__link">
          <Mask>
            {peek ? (
              <span className="pp-copy">Copy link</span>
            ) : (
              <InsightsCopyLink />
            )}
          </Mask>
        </p>
      </div>
    </div>
  );
}

function ArticleStory({ body }: { body: ArticleBodyBlock[] }) {
  // Compute sequential section numbers for `h` blocks (01, 02, ...)
  const headingNums = new Map<number, string>();
  let hCount = 0;
  body.forEach((b, idx) => {
    if (b.type === "h") {
      hCount += 1;
      headingNums.set(idx, pad2(hCount));
    }
  });

  const sections: ReactNode[] = [];
  const headingIndices = [-1, ...body.flatMap((b, i) => (b.type === "h" ? [i] : []))];

  headingIndices.forEach((startIdx, groupPos) => {
    const endIdx = headingIndices[groupPos + 1] ?? body.length;
    const isIntro = startIdx === -1;
    let firstChunk = true;
    let textItems: { b: ArticleBodyBlock; i: number }[] = [];

    const flush = () => {
      if (!textItems.length && !(firstChunk && !isIntro)) return;
      const headingBlock =
        firstChunk && !isIntro ? body[startIdx] : null;
      const key = textItems[0]?.i ?? startIdx;
      const ledeIdx =
        isIntro && firstChunk
          ? textItems.findIndex(({ b }) => b.type === "p")
          : -1;

      sections.push(
        <section
          key={`sec-${key}`}
          className={isIntro && firstChunk ? "pj-st ps--text ps--intro" : "pj-st ps--text"}
          data-pg="true"
        >
          {!isIntro && (
            <span className="ps__rule" data-pr="rule" aria-hidden="true" />
          )}
          {headingBlock && headingBlock.type === "h" && (
            <>
              <p className="pj-st__label">
                <Mask>
                  <span className="pj-st__n">{headingNums.get(startIdx)}</span>
                </Mask>
              </p>
              <h2 className="pj-st__title" data-pr="lines">
                {headingBlock.text}
              </h2>
            </>
          )}
          {textItems.length > 0 && (
            <div className="pj-st__body">
              {textItems.map(({ b }, idx) => {
                switch (b.type) {
                  case "p":
                    return (
                      <p
                        key={idx}
                        className={
                          idx === ledeIdx ? "pj-st__p pj-st__p--lede" : "pj-st__p"
                        }
                        data-pr="lines"
                      >
                        <RichText text={b.text} />
                      </p>
                    );
                  case "ul":
                    return (
                      <ul key={idx} className="ps__rows">
                        {b.items.map((item, j) => (
                          <li key={j} data-pr="el">
                            <RichText text={item} />
                          </li>
                        ))}
                      </ul>
                    );
                  case "ol":
                    return (
                      <dl key={idx} className="pj-st__list ps__list--n">
                        {b.items.map((item, j) => (
                          <div key={j} data-pr="el">
                            <dt>{pad2(j + 1)}</dt>
                            <dd>
                              <RichText text={item} />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    );
                  case "code":
                    return (
                      <figure
                        key={idx}
                        className="ps__fig ps__fig--code"
                        data-pr="fig"
                      >
                        <div className="pj__frame">
                          <pre className="ps__code">{b.text}</pre>
                        </div>
                        {b.file && (
                          <figcaption className="pj__cap" data-pr="lines">
                            {b.file}
                          </figcaption>
                        )}
                      </figure>
                    );
                  default:
                    return null;
                }
              })}
            </div>
          )}
        </section>
      );

      firstChunk = false;
      textItems = [];
    };

    for (let i = startIdx + 1; i < endIdx; i++) {
      const b = body[i];
      switch (b.type) {
        case "q":
          flush();
          sections.push(
            <section
              key={`q-${i}`}
              className="pj-st pj-st--statement"
              data-pg="true"
            >
              <p className="pj-st__statement" data-pr="lines">
                <RichText text={b.text} />
              </p>
            </section>
          );
          break;
        case "loop":
          flush();
          sections.push(
            <section
              key={`loop-${i}`}
              className="pj-st ps--list"
              data-pg="true"
            >
              <span className="ps__rule" data-pr="rule" aria-hidden="true" />
              <h2 className="pj-st__title" data-pr="lines">
                {b.title}
              </h2>
              <dl className="pj-st__list ps__list--n ps__list--loop">
                {b.steps.map((step, sIdx) => {
                  const whoKey = step.who.toLowerCase();
                  const isMe = whoKey === "me" || whoKey.includes("me");
                  return (
                    <div key={sIdx} data-pr="el">
                      <dt>{pad2(sIdx + 1)}</dt>
                      <dd>
                        <span className="ps__step">{step.name}</span>
                        <span
                          className={isMe ? "ps__who ps__who--me" : "ps__who"}
                        >
                          {WHO_LABELS[whoKey] ?? step.who}
                        </span>
                        <span className="ps__t">{step.text}</span>
                      </dd>
                    </div>
                  );
                })}
              </dl>
              {b.caption && (
                <p className="pj__cap ps__cap--list" data-pr="lines">
                  {b.caption}
                </p>
              )}
            </section>
          );
          break;
        case "table":
          flush();
          sections.push(
            <section
              key={`tbl-${i}`}
              className={
                b.columns.length >= 5
                  ? "pj-st ps--table ps--wide"
                  : "pj-st ps--table"
              }
              data-pg="true"
            >
              <div className="ps__tw" data-pr="el">
                <table className="ps__table">
                  {b.caption && (
                    <caption className="ps__tcap">{b.caption}</caption>
                  )}
                  <thead>
                    <tr>
                      {b.columns.map((col, cIdx) => (
                        <th key={cIdx} scope="col">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) =>
                          cIdx === 0 ? (
                            <th key={cIdx} scope="row">
                              <RichText text={cell} />
                            </th>
                          ) : (
                            <td key={cIdx} data-label={b.columns[cIdx]}>
                              <RichText text={cell} />
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
          break;
        case "fig":
          flush();
          sections.push(
            <figure
              key={`fig-${i}`}
              className="pj__fig pj__fig--extra"
              data-pg="true"
              data-pr="fig"
            >
              <div
                className="pj__frame"
                style={{ aspectRatio: "16 / 9" }}
              >
                <div className="pj__par">
                  {/* eslint-disable-next-line @next/next/no-img-element -- exact original dimensions and unoptimized local WebP assets */}
                  <img
                    src={b.src}
                    alt={b.alt}
                    width={b.width}
                    height={b.height}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              {b.cap && (
                <figcaption className="pj__cap" data-pr="lines">
                  {b.cap}
                </figcaption>
              )}
            </figure>
          );
          break;
        case "h":
          break;
        default:
          textItems.push({ b, i });
      }
    }

    flush();
  });

  return <div className="pj-story">{sections}</div>;
}

export function InsightsDetailPageView({ slug }: InsightsDetailPageViewProps) {
  const detail = getInsightArticleDetail(slug);
  const meta = getInsightListingMeta(slug);
  if (!detail || !meta) return null;

  const prev = getPrevInsightArticle(slug);
  const next = getNextInsightArticle(slug);
  const totalCount = pad2(ALL_INSIGHTS_ARTICLES.length);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: detail.title,
        description: detail.seo.description,
        url: detail.seo.canonical,
        mainEntityOfPage: detail.seo.canonical,
        datePublished: meta.dateTime,
        ...(detail.updated ? { dateModified: detail.updated.dateTime } : {}),
        image: detail.seo.ogImage,
        author: {
          "@type": "Person",
          name: detail.author,
          url: `${SITE_METADATA.url}/about`,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_METADATA.name,
          url: SITE_METADATA.url,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Insights",
            item: `${SITE_METADATA.url}/insights`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: detail.title,
            item: detail.seo.canonical,
          },
        ],
      },
    ],
  };

  return (
    <div
      className="pa-case"
      data-slug={slug}
      data-lenis-prevent="true"
      data-lenis-prevent-wheel="true"
      data-lenis-prevent-touch="true"
      tabIndex={-1}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div
        className="pa"
        style={
          {
            "--pj-bg": detail.theme.bg,
            "--pj-fg": detail.theme.fg,
            "--pj-b-bg": detail.theme.bBg,
            "--pj-b-fg": detail.theme.bFg,
          } as React.CSSProperties
        }
      >
        <div className="pj">
          {/* Fixed top Close pill */}
          <div className="ov-bar">
            <Link
              className="ov-close"
              href="/insights"
              data-close="true"
              prefetch={false}
            >
              Close
            </Link>
          </div>

          {/* Edge pull-down indicator pill */}
          <button
            type="button"
            className="ov-pull"
            aria-label={prev ? `Previous note: ${prev.detail.title}` : "All notes"}
          >
            <span className="ov-pull__ring-wrap" aria-hidden="true">
              <svg className="ov-pull__svg" viewBox="0 0 24 24">
                <circle className="ov-pull__track" cx="12" cy="12" r="10" />
                <circle className="ov-pull__ring" cx="12" cy="12" r="10" />
              </svg>
            </span>
            <span className="ov-pull__label">
              {prev ? "Newer note" : "All notes"}
            </span>
          </button>

          <main className="pj-wrap" id="main" tabIndex={-1}>
            <article className="pj-sheet">
              <ArticleHeaderInfo detail={detail} meta={meta} />

              <figure
                className="pj__fig pj__fig--hero"
                data-pg="true"
                data-pr="fig"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- exact original dimensions and unoptimized local WebP assets */}
                <img
                  src={detail.heroImage.src}
                  alt={detail.heroImage.alt}
                  width={detail.heroImage.width}
                  height={detail.heroImage.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </figure>

              <div className="pj-sheet__b">
                <ArticleStory body={detail.body} />
              </div>

              <section
                className={
                  detail.endRuled ? "pj-end pj-end--ruled pj-st" : "pj-end pj-st"
                }
                data-pg="true"
                style={
                  {
                    "--pj-bg": detail.theme.bg,
                    "--pj-fg": detail.theme.fg,
                  } as React.CSSProperties
                }
              >
                <h2 className="pj-st__title pj-end__title" data-pr="lines">
                  {END_COPY.title}
                </h2>
                <p className="pj-end__links">
                  <span data-pr="el">
                    <Link
                      className="pj-end__go pj-end__go--main"
                      href="/contact"
                    >
                      {END_COPY.start}
                      <EndArrow />
                    </Link>
                  </span>
                  {detail.service && (
                    <span data-pr="el">
                      <Link
                        className="pj-end__go"
                        href={`/services/${detail.service.slug}`}
                      >
                        {detail.service.name}
                        <EndArrow />
                      </Link>
                    </span>
                  )}
                  <span data-pr="el">
                    <Link className="pj-end__go" href="/insights">
                      {END_COPY.allInsights}
                      <EndArrow />
                    </Link>
                  </span>
                </p>
              </section>
            </article>

            {/* Next article teaser or All-done card (matches original R()/J() peek structure) */}
            <div className="pj-teaser">
              {next ? (
                <Link
                  className="pj-teaser__card"
                  href={`/insights/${next.detail.slug}`}
                  data-next={next.detail.slug}
                  aria-label={`Next note: ${next.detail.title}`}
                  prefetch={false}
                  style={
                    {
                      "--pj-bg": next.detail.theme.bg,
                      "--pj-fg": next.detail.theme.fg,
                    } as React.CSSProperties
                  }
                >
                  <ArticleHeaderInfo
                    detail={next.detail}
                    meta={next.meta}
                    peek
                  />
                  <div className="pj__fig pj__fig--hero" aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element -- teaser peek image */}
                    <img
                      src={next.detail.heroImage.src}
                      width={next.detail.heroImage.width}
                      height={next.detail.heroImage.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </Link>
              ) : (
                <Link
                  className="pj-teaser__card pj-teaser__card--all"
                  href="/insights"
                  data-close="true"
                  aria-label="All done: back to the articles"
                  prefetch={false}
                >
                  <span className="pj-teaser__label">
                    {END_COPY.allDoneLabel}{" "}
                    <span className="pj-teaser__n">
                      {totalCount} / {totalCount}
                    </span>
                  </span>
                  <span className="pj-all">
                    <span className="pj-all__t">{END_COPY.allDoneTitle}</span>
                    <span
                      className="pj-all__strip"
                      style={
                        {
                          "--strip-n": ALL_INSIGHTS_ARTICLES.length,
                        } as React.CSSProperties
                      }
                    >
                      {ALL_INSIGHTS_ARTICLES.map((art) => (
                        /* eslint-disable-next-line @next/next/no-img-element -- strip thumbnails */
                        <img
                          key={art.slug}
                          src={art.image}
                          alt=""
                          width={2800}
                          height={1575}
                          loading="lazy"
                          decoding="async"
                        />
                      ))}
                    </span>
                  </span>
                </Link>
              )}
            </div>
          </main>
        </div>
      </div>

      <InsightsDetailEffects
        slug={slug}
        theme={detail.theme}
        prevHref={prev ? `/insights/${prev.detail.slug}` : null}
        nextHref={next ? `/insights/${next.detail.slug}` : null}
      />
    </div>
  );
}
