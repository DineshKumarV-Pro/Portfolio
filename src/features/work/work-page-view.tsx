import Link from "next/link";
import { WorkEffects } from "./work-effects";
import {
  WORK_INDEX_PROJECTS,
  WORK_ITEM_LIST_JSON_LD,
  WORK_PAGE_COPY,
} from "@/data/pages/work/work-index-data";

function BackArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M14 8H3M7 4L3 8l4 4" />
    </svg>
  );
}

export function WorkPageView() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(WORK_ITEM_LIST_JSON_LD),
        }}
      />

      <div className="ew-main">
        <Link className="ew-back" href="/">
          <BackArrowIcon />
          <span>{WORK_PAGE_COPY.backToHome}</span>
        </Link>

        <header className="ew-hero">
          <h1 className="ew-title">{WORK_PAGE_COPY.title}</h1>
          <p className="ew-lede" data-pg="true" data-pr="lines">
            {WORK_PAGE_COPY.lede}
          </p>
        </header>

        <ol className="ew-grid" aria-label={WORK_PAGE_COPY.gridAriaLabel}>
          {WORK_INDEX_PROJECTS.map((project) => (
            <li key={project.slug} className="ew-item">
              <Link className="ew-card" href={project.href}>
                <span className="ew-img">
                  {/* eslint-disable-next-line @next/next/no-img-element -- exact original dimensions and unoptimized local WebP assets */}
                  <img
                    src={project.thumbnail}
                    alt={project.alt}
                    width={1280}
                    height={720}
                    loading={project.indexLoading}
                    decoding="async"
                    style={{ color: "transparent" }}
                  />
                </span>
                <span className="ew-cap">
                  <span className="ew-name">{project.title}</span>
                  <span className="ew-year">{project.year}</span>
                </span>
                <span className="ew-kind">{project.discipline}</span>
              </Link>
            </li>
          ))}
        </ol>

        <nav className="ew-end" aria-label={WORK_PAGE_COPY.endNavAriaLabel}>
          <Link className="ew-back" href="/">
            <BackArrowIcon />
            <span>{WORK_PAGE_COPY.backToHome}</span>
          </Link>
          <a className="ew-back ew-up" href="#main">
            <span>{WORK_PAGE_COPY.backToTop}</span>
            <BackArrowIcon />
          </a>
        </nav>
      </div>

      <WorkEffects />
    </>
  );
}
