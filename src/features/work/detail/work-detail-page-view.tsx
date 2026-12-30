import {
  getAllStripProjects,
  getWorkDetailBySlug,
  type ProjectFigure,
  type ProjectStoryBlock,
} from "@/data/pages/work/work-detail-data";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WorkDetailEffects } from "./work-detail-effects";
import "./work-detail.css";

interface WorkDetailPageViewProps {
  slug: string;
}

function ExternalArrow() {
  return (
    <svg className="pj__arr" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4.5 11.5l7-7M6 4.5h5.5V10" />
    </svg>
  );
}

function EndArrow() {
  return (
    <svg className="pj-end__arr" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

function StoryFigure({
  figure,
  extraClass = "",
}: {
  figure: ProjectFigure;
  extraClass?: string;
}) {
  const classes = ["pj__fig", "pj__fig--extra", extraClass]
    .filter(Boolean)
    .join(" ");

  return (
    <figure className={classes}>
      <div className="pj__frame" style={{ aspectRatio: figure.aspectRatio }}>
        <div className="pj__par">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={figure.src}
            alt={figure.alt}
            width={figure.width}
            height={figure.height}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
      {figure.caption ? (
        <figcaption className="pj__cap">{figure.caption}</figcaption>
      ) : null}
    </figure>
  );
}

function renderStoryBlock(block: ProjectStoryBlock, idx: number) {
  switch (block.type) {
    case "text":
      return (
        <section key={`text-${idx}`} className="pj-st pj-st--text">
          <p className="pj-st__label">
            <span className="pj-st__n">{block.label.number}</span> —{" "}
            {block.label.text}
          </p>
          <h2 className="pj-st__title">
            <span className="mask">
              <span className="up">{block.title}</span>
            </span>
          </h2>
          <div className="pj-st__body">
            {block.paragraphs.map((p, pIdx) => (
              <p
                key={pIdx}
                className={p.lede ? "pj-st__p pj-st__p--lede" : "pj-st__p"}
              >
                {p.text}
              </p>
            ))}
          </div>
        </section>
      );

    case "split":
      return (
        <section
          key={`split-${idx}`}
          className={
            block.flip ? "pj-st pj-st--split is-flip" : "pj-st pj-st--split"
          }
        >
          <div className="pj-st__side">
            <p className="pj-st__label">
              <span className="pj-st__n">{block.label.number}</span> —{" "}
              {block.label.text}
            </p>
            <h2 className="pj-st__title">
              <span className="mask">
                <span className="up">{block.title}</span>
              </span>
            </h2>
            <div className="pj-st__body">
              {block.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className={p.lede ? "pj-st__p pj-st__p--lede" : "pj-st__p"}
                >
                  {p.text}
                </p>
              ))}
            </div>
          </div>
          {block.figure ? (
            <StoryFigure figure={block.figure} extraClass="pj-st__img" />
          ) : null}
        </section>
      );

    case "statement":
      return (
        <section key={`stmt-${idx}`} className="pj-st pj-st--statement">
          <p className="pj-st__statement">
            <span className="mask">
              <span className="up">{block.text}</span>
            </span>
          </p>
        </section>
      );

    case "list":
      return (
        <section key={`list-${idx}`} className="pj-st pj-st--list">
          <p className="pj-st__label">
            <span className="pj-st__n">{block.label.number}</span> —{" "}
            {block.label.text}
          </p>
          <h2 className="pj-st__title">
            <span className="mask">
              <span className="up">{block.title}</span>
            </span>
          </h2>
          <dl className="pj-st__list">
            {block.items.map((item, itemIdx) => (
              <div key={itemIdx} className="pj-rise">
                <dt>{item.term}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      );

    case "figure":
      return <StoryFigure key={`fig-${idx}`} figure={block} />;

    case "pair":
      return (
        <div key={`pair-${idx}`} className="pj-st-pair">
          {block.items.map((fig, figIdx) => (
            <StoryFigure key={figIdx} figure={fig} />
          ))}
        </div>
      );

    case "trio":
      return (
        <div key={`trio-${idx}`} className="pj-st-trio">
          {block.items.map((fig, figIdx) => (
            <StoryFigure
              key={figIdx}
              figure={fig}
              extraClass="pj__fig--third"
            />
          ))}
        </div>
      );

    case "outcome":
      return (
        <section key={`outcome-${idx}`} className="pj-st pj-st--outcome">
          <dl className="pj-outcome" data-n={block.items.length}>
            {block.items.map((item, itemIdx) => (
              <div key={itemIdx} className="pj-outcome__item">
                <dt className="pj-outcome__label">{item.label}</dt>
                <dd className="pj-outcome__value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      );
  }
}

export function WorkDetailPageView({ slug }: WorkDetailPageViewProps) {
  const detail = getWorkDetailBySlug(slug);
  if (!detail) {
    notFound();
  }

  const { project, total, prev, next, isLast, theme } = detail;
  const totalNum = String(total).padStart(2, "0");
  const nextDetail = next ? getWorkDetailBySlug(next.slug) : null;
  const stripProjects = isLast ? getAllStripProjects() : [];

  const pjStyle = {
    "--pj-bg": theme.a.bg,
    "--pj-fg": theme.a.fg,
    "--pj-b-bg": theme.b.bg,
    "--pj-b-fg": theme.b.fg,
  } as React.CSSProperties;

  const endStyle = {
    "--pj-bg": theme.a.bg,
    "--pj-fg": theme.a.fg,
  } as React.CSSProperties;

  const prevLabel = prev ? `Previous: ${prev.title}` : "Back to Work";

  return (
    <div className="pj-case" style={pjStyle} data-lenis-prevent tabIndex={-1}>
      <div className="ov-bar">
        <Link href="/work" className="ov-close" data-close="true">
          Close
        </Link>
      </div>

      <button type="button" className="ov-pull" aria-label={prevLabel}>
        <span className="ov-pull__ring-wrap" aria-hidden="true">
          <svg className="ov-pull__svg" viewBox="0 0 24 24">
            <circle className="ov-pull__track" cx="12" cy="12" r="10" />
            <circle className="ov-pull__ring" cx="12" cy="12" r="10" />
          </svg>
        </span>
        <span className="ov-pull__text">{prevLabel}</span>
      </button>

      <div className="pj">
        <main className="pj-wrap" id="main" tabIndex={-1}>
          <article className="pj-sheet">
            <figure className="pj__fig pj__fig--hero">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.thumbnail}
                alt={project.alt}
                width={1280}
                height={720}
                fetchPriority="high"
                decoding="async"
              />
              <video
                poster={project.thumbnail}
                autoPlay
                muted
                loop
                playsInline
                disablePictureInPicture
                preload="auto"
                aria-hidden="true"
              >
                <source
                  src={`/media/projects/${project.slug}/${project.video}.webm`}
                  type="video/webm"
                />
              </video>
            </figure>

            <div className="pj__info">
              <div className="pj__head">
                <nav className="pj-crumb" aria-label="Breadcrumb">
                  <span className="mask">
                    <span className="up">
                      <Link className="pj-crumb__up" href="/work">
                        Work
                      </Link>
                      <span className="pj-crumb__sep" aria-hidden="true">
                        ›
                      </span>
                      <span className="pj-crumb__here" aria-current="page">
                        {project.title}
                      </span>
                    </span>
                  </span>
                </nav>
                <h1 className="pj__title" tabIndex={-1}>
                  <span className="mask">
                    <span className="up">{project.title}</span>
                  </span>
                </h1>
                <p className="pj__kind">
                  <span className="mask">
                    <span className="up">{project.kind}</span>
                  </span>
                </p>
              </div>

              <div className="pj__body">
                <p className="pj__desc">{detail.description}</p>
                {detail.heroLink ? (
                  <p className="pj__link">
                    <span className="mask">
                      <span className="up">
                        <a
                          href={detail.heroLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {detail.heroLink.label}
                          <ExternalArrow />
                        </a>
                      </span>
                    </span>
                  </p>
                ) : null}

                <dl className="pj__meta">
                  {detail.meta.map((entry) => (
                    <div key={entry.label}>
                      <dt>
                        <span className="mask">
                          <span className="up">{entry.label}</span>
                        </span>
                      </dt>
                      <dd>
                        {entry.href ? (
                          <span className="mask">
                            <span className="up">
                              <a
                                className="pj__ext"
                                href={entry.href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {entry.values[0]}
                                <ExternalArrow />
                              </a>
                            </span>
                          </span>
                        ) : (
                          entry.values.map((val, valIdx) => (
                            <span key={valIdx} className="mask">
                              <span className="up">{val}</span>
                            </span>
                          ))
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="pj-sheet__b">
              <div className="pj-story">
                {detail.story.map((block, bIdx) =>
                  renderStoryBlock(block, bIdx)
                )}
              </div>
            </div>

            <section className="pj-end pj-st" style={endStyle}>
              <h2 className="pj-st__title pj-end__title">
                <span className="mask">
                  <span className="up">{detail.end.title}</span>
                </span>
              </h2>
              <p className="pj-end__links">
                {detail.end.links.map((link, linkIdx) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={
                      linkIdx === 0
                        ? "pj-end__go pj-end__go--main"
                        : "pj-end__go"
                    }
                  >
                    {link.label}
                    <EndArrow />
                  </Link>
                ))}
              </p>
            </section>
          </article>

          <div className="pj-teaser">
            {!isLast && next && nextDetail ? (
              <Link
                href={next.href}
                className="pj-teaser__card"
                data-next={next.slug}
                aria-label={`Next project: ${next.title}`}
                style={
                  {
                    "--pj-bg": nextDetail.theme.a.bg,
                    "--pj-fg": nextDetail.theme.a.fg,
                  } as React.CSSProperties
                }
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={next.thumbnail}
                  alt=""
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="pj-teaser__img"
                />
              </Link>
            ) : (
              <Link
                href="/work"
                className="pj-teaser__card pj-teaser__card--all"
                data-close="true"
                aria-label="All done: back to the projects"
              >
                <span className="pj-teaser__label">
                  That was the last one{" "}
                  <span className="pj-teaser__n">
                    {totalNum} / {totalNum}
                  </span>
                </span>
                <span className="pj-all">
                  <span className="pj-all__t">All done</span>
                  <span
                    className="pj-all__strip"
                    style={
                      {
                        "--strip-n": stripProjects.length,
                      } as React.CSSProperties
                    }
                  >
                    {stripProjects.map((p) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={p.slug}
                        src={p.thumbnail}
                        alt=""
                        width={1280}
                        height={720}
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

        <WorkDetailEffects
          slug={slug}
          theme={theme}
          prevHref={prev?.href ?? null}
          prevLabel={prevLabel}
          nextHref={next?.href ?? null}
          isLast={isLast}
        />
      </div>
    </div>
  );
}
