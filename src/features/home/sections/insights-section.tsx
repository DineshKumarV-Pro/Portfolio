import { INSIGHT_POSTS } from "@/data/shared/insights-data";
import { InsightsEffects } from "../effects/insights-effects";

export function InsightsSection() {
  return (
    <section className="f-sec f-ins" id="insights" data-tone="white">
      <div className="f-grid hb1">
        <header className="hb-head hb1-head">
          <h2 className="f-title">Insights</h2>
          <a className="f-showall hb-all" href="/insights">
            <span className="f-roll">
              <span className="f-roll__in">
                <span className="f-roll__t">All notes</span>
                <span className="f-roll__t f-roll__t--b" aria-hidden="true">
                  All notes
                </span>
              </span>
            </span>
            <span className="f-showall__arrs" aria-hidden="true">
              <svg className="f-showall__arr" viewBox="0 0 16 16">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
              <svg
                className="f-showall__arr f-showall__arr--b"
                viewBox="0 0 16 16"
              >
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </span>
          </a>
        </header>

        <div className="hb1-peek" aria-hidden="true">
          <div
            className="hb1-peek__frame hb-pic pfx"
            data-post-media="true"
            data-post={INSIGHT_POSTS[0].slug}
          >
            {INSIGHT_POSTS.map((post, idx) => (
                <span
                  key={post.slug}
                  className={`pfx__l hb1-peek__l${idx === 0 ? " is-on" : ""}`}
                  data-slug={post.slug}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- exact original dimensions and unoptimized local WebP assets */}
                  <img
                  alt=""
                  loading="lazy"
                  width={1600}
                  height={2000}
                  decoding="async"
                  className="hb-img"
                  style={{ color: "transparent" }}
                  src={post.homeImage}
                />
              </span>
            ))}
          </div>
        </div>

        <ol className="f-list hb1-list">
          {INSIGHT_POSTS.map((post) => (
            <li className="f-row" data-post-item="true" key={post.slug}>
              <span className="f-rule" aria-hidden="true" />
              <a
                className="hb1-a"
                data-post={post.slug}
                href={post.href}
              >
                <span className="hb-fill" aria-hidden="true" />
                <time className="hb1-date" dateTime={post.dateTime}>
                  {post.dateLabel}
                </time>
                <div className="hb1-main">
                  <h3
                    className="hb1-title"
                    data-no-swap=""
                    data-post-title="true"
                  >
                    {post.title}
                  </h3>
                  <span className="hb1-ex">{post.excerpt}</span>
                </div>
                <span className="hb1-meta">
                  <span>{post.category}</span>
                  <span className="hb1-read">
                    {post.readTime}
                    <svg className="hb-arr" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M2 8h11M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </span>
                <span
                  className="hb1-thumb hb-pic"
                  aria-hidden="true"
                  data-post-media="true"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- exact original dimensions and unoptimized local WebP assets */}
                  <img
                    alt={post.thumbAlt}
                    loading="lazy"
                    width={720}
                    height={900}
                    decoding="async"
                    className="hb-img"
                    style={{ color: "transparent" }}
                    src={post.thumb}
                  />
                </span>
              </a>
            </li>
          ))}
          <li className="f-row f-row--end" aria-hidden="true">
            <span className="f-rule" />
          </li>
        </ol>
      </div>
      <InsightsEffects />
    </section>
  );
}
