"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShowAllLink } from "@/components/show-all-link";
import { InsightCover } from "@/components/insight-cover";
import { INSIGHTS_ARTICLES, INSIGHTS_META } from "@/lib/insights-content";

gsap.registerPlugin(ScrollTrigger);

const TONE_BLACK = "#0f0000";
const TONE_WHITE = "#f6efed";

export function InsightsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeSlug, setActiveSlug] = useState<string>(
    INSIGHTS_ARTICLES[0]?.slug ?? ""
  );
  const [hotSlug, setHotSlug] = useState<string | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const html = document.documentElement;
    const pageBg = document.querySelector<HTMLElement>(".f-page");

    const ctx = gsap.context(() => {
      // Smoothly scrub .f-page from Experience (#0f0000) back to Insights (#f6efed)
      if (pageBg) {
        if (prefersReduced) {
          ScrollTrigger.create({
            trigger: sectionEl,
            start: "top 60%",
            end: "bottom 40%",
            onEnter: () => {
              pageBg.style.backgroundColor = TONE_WHITE;
              html.dataset.activeTone = "white";
            },
            onEnterBack: () => {
              pageBg.style.backgroundColor = TONE_WHITE;
              html.dataset.activeTone = "white";
            },
            onLeaveBack: () => {
              pageBg.style.backgroundColor = TONE_BLACK;
              html.dataset.activeTone = "black";
            },
          });
        } else {
          gsap.fromTo(
            pageBg,
            { backgroundColor: TONE_BLACK },
            {
              backgroundColor: TONE_WHITE,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionEl,
                start: "top 85%",
                end: "top 30%",
                scrub: true,
                onUpdate: (self) => {
                  html.dataset.activeTone =
                    self.progress >= 0.45 ? "white" : "black";
                },
                onLeaveBack: () => {
                  html.dataset.activeTone = "black";
                },
              },
            }
          );
        }
      }

      if (prefersReduced) return;

      // Draw each horizontal divider line across left-to-right as it enters
      const rules = gsap.utils.toArray<HTMLElement>(".f-rule", sectionEl);
      rules.forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rule,
              start: "top 92%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    // Sync tone on direct load / mid-page refresh inside Insights
    const rect = sectionEl.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.top <= vh * 0.3 && rect.bottom > 0) {
      if (pageBg) pageBg.style.backgroundColor = TONE_WHITE;
      html.dataset.activeTone = "white";
    }

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh);
    }

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="ch f-sec f-ins"
      id="insights"
      data-tone="white"
      aria-labelledby="insights-heading"
    >
      <div className="f-grid hb1">
        <header className="hb-head hb1-head">
          <h2 id="insights-heading" className="f-title">
            {INSIGHTS_META.heading}
          </h2>
          <ShowAllLink
            label={INSIGHTS_META.ctaLabel}
            href={INSIGHTS_META.ctaHref}
            className="hb-all"
          />
        </header>

        <div className="hb1-peek" aria-hidden="true">
          <div
            className="hb1-peek__frame hb-pic pfx"
            data-post-media="true"
            data-post={activeSlug}
          >
            {INSIGHTS_ARTICLES.map((post) => (
              <span
                key={post.slug}
                className={`pfx__l hb1-peek__l ${
                  activeSlug === post.slug ? "is-on" : ""
                }`}
                data-slug={post.slug}
              >
                <InsightCover article={post} variant="peek" />
              </span>
            ))}
          </div>
        </div>

        <ol className="f-list hb1-list" onMouseLeave={() => setHotSlug(null)}>
          {INSIGHTS_ARTICLES.map((post) => (
            <li key={post.slug} className="f-row" data-post-item="true">
              <span className="f-rule" aria-hidden="true" />
              <Link
                className={`hb1-a ${hotSlug === post.slug ? "is-hot" : ""}`}
                data-post={post.slug}
                href={`/insights/${post.slug}`}
                onMouseEnter={() => {
                  setActiveSlug(post.slug);
                  setHotSlug(post.slug);
                }}
                onFocus={() => {
                  setActiveSlug(post.slug);
                  setHotSlug(post.slug);
                }}
                onBlur={() => setHotSlug(null)}
              >
                <span className="hb-fill" aria-hidden="true" />
                {post.isoDate ? (
                  <time className="hb1-date" dateTime={post.isoDate}>
                    {post.dateLabel}
                  </time>
                ) : (
                  <span className="hb1-date">{post.dateLabel}</span>
                )}
                <div className="hb1-main">
                  <h3 className="hb1-title">{post.title}</h3>
                  <span className="hb1-ex">{post.excerpt}</span>
                </div>
                <span className="hb1-meta">
                  <span>{post.category}</span>
                  <span className="hb1-read">
                    {post.readTimeLabel}
                    <svg
                      className="hb-arr"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <path d="M2 8h11M9 4l4 4-4 4" />
                    </svg>
                  </span>
                </span>
                <span className="hb1-thumb hb-pic" aria-hidden="true">
                  <InsightCover article={post} variant="thumb" />
                </span>
              </Link>
            </li>
          ))}
          <li className="f-row f-row--end" aria-hidden="true">
            <span className="f-rule" />
          </li>
        </ol>
      </div>
    </section>
  );
}
