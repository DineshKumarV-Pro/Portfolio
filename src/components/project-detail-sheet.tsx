"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import {
  PROJECTS,
  getNextProject,
  type Project,
} from "@/lib/projects";

interface ProjectDetailSheetProps {
  project: Project;
  onSelectProject?: (slug: string) => void;
  onClose?: () => void;
}

export function ProjectDetailSheet({
  project,
  onSelectProject,
  onClose,
}: ProjectDetailSheetProps) {
  const sheetRef = useRef<HTMLElement | null>(null);
  const nextProject = getNextProject(project.slug);
  const totalCount = String(PROJECTS.length).padStart(2, "0");

  // Scroll-reveal animation for story sections and deliverable rows
  useEffect(() => {
    const root = sheetRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const targets = Array.from(
      root.querySelectorAll<HTMLElement>("[data-pj-reveal]")
    );

    if (prefersReduced) {
      targets.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => {
      el.classList.remove("is-in");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [project.slug]);

  const sheetStyle = {
    "--pj-hero-bg": project.theme.heroBg,
    "--pj-hero-fg": project.theme.heroFg,
    "--pj-sheet-bg": project.theme.sheetBg,
    "--pj-sheet-fg": project.theme.sheetFg,
    "--pj-accent": project.theme.accent ?? "#ff0000",
  } as CSSProperties;

  const handleProjectLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    slug: string
  ) => {
    if (
      !onSelectProject ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    onSelectProject(slug);
  };

  return (
    <article ref={sheetRef} className="pj-sheet" style={sheetStyle}>
      {/* Hero Media + Intro */}
      <div className="pj-top">
        <div className="pj-hero-media">
          <video
            key={project.video}
            src={project.video}
            poster={project.thumbnail}
            autoPlay
            muted
            loop
            playsInline
            aria-label={`${project.title} showcase preview`}
          />
        </div>

        <header className="pj__info">
          <div className="pj__head">
            <nav className="pj__crumb" aria-label="Breadcrumb">
              {onClose ? (
                <button
                  type="button"
                  className="pj__crumb-btn f-u"
                  onClick={onClose}
                >
                  Work
                </button>
              ) : (
                <Link href="/#work" className="f-u">
                  Work
                </Link>
              )}
              <span aria-hidden="true">/</span>
              <span>{project.title}</span>
            </nav>
            <h1 className="pj__title">{project.title}</h1>
            <p className="pj__kind">{project.caption}</p>
          </div>

          <div className="pj__body">
            <p className="pj__desc">{project.description}</p>

            <dl className="pj__meta">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Client</dt>
                <dd>
                  {project.clientUrl ? (
                    <a
                      href={project.clientUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="f-u"
                    >
                      {project.client} ↗
                    </a>
                  ) : (
                    project.client
                  )}
                </dd>
              </div>
              {project.credits.length > 0 && (
                <div>
                  <dt>{project.credits[0].role}</dt>
                  <dd className="pj__credits">
                    {project.credits.map((credit, idx) => (
                      <span key={credit.name}>
                        {idx > 0 ? ", " : ""}
                        {credit.url ? (
                          <a
                            href={credit.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="f-u"
                          >
                            {credit.name} ↗
                          </a>
                        ) : (
                          credit.name
                        )}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt>Services</dt>
                <dd>{project.services.join(", ")}</dd>
              </div>
            </dl>

            {project.liveUrl && (
              <div className="pj__live-wrap">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pj__live-btn"
                >
                  <span>Visit the live site</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}
          </div>
        </header>
      </div>

      {/* Light Editorial Case-Study Story */}
      <div className="pj-story" data-pj-light="true">
        {project.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="pj-sec"
            aria-labelledby={`pj-h-${project.slug}-${section.id}`}
          >
            {section.layout === "split" && section.splitImage ? (
              <div className="pj-split" data-pj-reveal>
                <div className="pj-split__text">
                  <p className="pj-kicker">
                    <span className="pj-kicker__num">{section.number}</span>
                    <span aria-hidden="true">—</span>
                    <span>{section.label}</span>
                  </p>
                  <h2
                    id={`pj-h-${project.slug}-${section.id}`}
                    className="pj-sec__title"
                  >
                    {section.heading}
                  </h2>
                  <div className="pj-sec__copy">
                    {section.body.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
                <figure className="pj-split__media">
                  <img
                    src={section.splitImage.src}
                    alt={section.splitImage.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
            ) : (
              <div className="pj-sec__head" data-pj-reveal>
                <p className="pj-kicker">
                  <span className="pj-kicker__num">{section.number}</span>
                  <span aria-hidden="true">—</span>
                  <span>{section.label}</span>
                </p>
                <h2
                  id={`pj-h-${project.slug}-${section.id}`}
                  className="pj-sec__title"
                >
                  {section.heading}
                </h2>
                <div className="pj-sec__copy">
                  {section.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            )}

            {section.deliverables && section.deliverables.length > 0 && (
              <dl className="pj__list" data-pj-reveal>
                {section.deliverables.map((item) => (
                  <div key={item.label} className="pj__list-row">
                    <dt className="pj__list-k">{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {section.pairImages && (
              <div className="pj-grid pj-grid--2" data-pj-reveal>
                {section.pairImages.map((img) => (
                  <figure key={img.src} className="pj-media-card">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                ))}
              </div>
            )}

            {section.quote && (
              <blockquote className="pj__statement" data-pj-reveal>
                {section.quote}
              </blockquote>
            )}

            {section.trioImages && (
              <div className="pj-grid pj-grid--3" data-pj-reveal>
                {section.trioImages.map((img) => (
                  <figure key={img.src} className="pj-media-card">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                ))}
              </div>
            )}

            {section.wideImages &&
              section.wideImages.map((img) => (
                <figure
                  key={img.src}
                  className="pj-media-wide"
                  data-pj-reveal
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ))}
          </section>
        ))}

        {/* Closing CTA */}
        <section className="pj-cta" data-pj-reveal aria-label="Project inquiry">
          <p className="pj-cta__title">
            Need a website, app or SaaS designed?
          </p>
          <div className="pj-cta__actions">
            {onClose ? (
              <button
                type="button"
                className="pj-cta__btn pj-cta__btn--fill"
                onClick={onClose}
              >
                Start a project
              </button>
            ) : (
              <Link href="/#contact" className="pj-cta__btn pj-cta__btn--fill">
                Start a project
              </Link>
            )}
            <Link href="/#work" className="pj-cta__btn" onClick={onClose}>
              {project.ctaServiceLabel}
            </Link>
            <Link href="/#work" className="pj-cta__btn" onClick={onClose}>
              All work
            </Link>
          </div>
        </section>
      </div>

      {/* Bottom Ending: Next Project (01–03) OR All Done (04 / 04) */}
      {nextProject ? (
        <a
          href={`/work/${nextProject.slug}`}
          className="pj-next"
          onClick={(e) => handleProjectLink(e, nextProject.slug)}
          style={
            {
              "--pj-next-bg": nextProject.theme.heroBg,
              "--pj-next-fg": nextProject.theme.heroFg,
            } as CSSProperties
          }
          aria-label={`Next project: ${nextProject.title}`}
        >
          <div className="pj-next__head">
            <span className="pj-next__kicker">
              Next project — {nextProject.orderLabel} / {totalCount}
            </span>
            <h2 className="pj-next__title">
              <span>{nextProject.title}</span>
              <span className="pj-next__arrow" aria-hidden="true">
                →
              </span>
            </h2>
            <p className="pj-next__kind">{nextProject.caption}</p>
          </div>
          <div className="pj-next__media">
            <img
              src={nextProject.heroImage}
              alt={`${nextProject.title} preview`}
              loading="lazy"
              decoding="async"
            />
          </div>
        </a>
      ) : (
        <section
          className="pj-done"
          data-pj-light="true"
          aria-label="All projects viewed"
        >
          <span className="pj-done__badge">
            <span>That was the last one</span>
            <span className="pj-done__count">
              {totalCount} / {totalCount}
            </span>
          </span>
          <h2 className="pj-done__title">All done</h2>
          <div className="pj-done__strip">
            {PROJECTS.map((item) => (
              <a
                key={item.slug}
                href={`/work/${item.slug}`}
                className="pj-done__thumb"
                aria-label={`Open ${item.title}`}
                onClick={(e) => handleProjectLink(e, item.slug)}
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                />
                <span className="pj-done__label">{item.title}</span>
              </a>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
