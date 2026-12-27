"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShowAllLink } from "@/components/show-all-link";
import { ABOUT_CONTENT } from "@/lib/about-content";

gsap.registerPlugin(ScrollTrigger);

const TONE_BLACK = "#0f0000";
const TONE_WHITE = "#f6efed";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const html = document.documentElement;
    const pageBg = document.querySelector<HTMLElement>(".f-page");

    html.classList.add("tone-live");

    const setPageTone = (tone: "white" | "black") => {
      html.dataset.activeTone = tone;
      if (prefersReduced && pageBg) {
        pageBg.style.backgroundColor = tone === "white" ? TONE_WHITE : TONE_BLACK;
      }
    };

    const ctx = gsap.context(() => {
      // Smoothly scrub the unified full-viewport .f-page background
      // from #0f0000 through warm taupe to #f6efed with zero hard seam.
      if (pageBg) {
        if (prefersReduced) {
          ScrollTrigger.create({
            trigger: sectionEl,
            start: "top 60%",
            end: "bottom 40%",
            onEnter: () => setPageTone("white"),
            onEnterBack: () => setPageTone("white"),
            onLeave: () => setPageTone("black"),
            onLeaveBack: () => setPageTone("black"),
          });
        } else {
          gsap.fromTo(
            pageBg,
            { backgroundColor: TONE_BLACK },
            {
              backgroundColor: TONE_WHITE,
              ease: "none",
              scrollTrigger: {
                trigger: sectionEl,
                start: "top 95%",
                end: "top 30%",
                scrub: true,
                onUpdate: (self) => {
                  html.dataset.activeTone =
                    self.progress >= 0.45 ? "white" : "black";
                },
              },
            }
          );
        }
      }

      // Word-by-word scroll-scrubbed opacity reveal matched to Melon's timing
      const words = gsap.utils.toArray<HTMLElement>(".f-lede .f-w", sectionEl);
      const ledeEl = sectionEl.querySelector(".f-lede");
      if (words.length > 0 && ledeEl && !prefersReduced) {
        gsap.set(words, { opacity: 0.18 });
        gsap.to(words, {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: ledeEl,
            start: "top 92%",
            end: "top 30%",
            scrub: 0.4,
          },
        });
      }
    }, sectionRef);

    // Sync initial tone accurately on direct load or refresh mid-page
    const rect = sectionEl.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.top <= vh * 0.3) {
      if (pageBg) pageBg.style.backgroundColor = TONE_WHITE;
      html.dataset.activeTone = "white";
    } else if (rect.top >= vh * 0.95) {
      if (pageBg) pageBg.style.backgroundColor = TONE_BLACK;
      html.dataset.activeTone = "black";
    }

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh);
    }

    return () => {
      ctx.revert();
      html.classList.remove("tone-live");
      delete html.dataset.activeTone;
      if (pageBg) {
        gsap.killTweensOf(pageBg);
        pageBg.style.removeProperty("background-color");
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="ch f-sec f-about"
      id="about"
      data-tone="white"
      aria-labelledby="about-heading"
    >
      <div className="f-grid">
        <h2 id="about-heading" className="sr-only">
          {ABOUT_CONTENT.srHeading}
        </h2>

        <p className="f-lede">
          {ABOUT_CONTENT.ledeBefore.map((word, idx) => (
            <span key={`b-${idx}`}>
              <span className="f-w">{word}</span>{" "}
            </span>
          ))}
          <span
            className={`f-w f-face${ABOUT_CONTENT.badge.isMark ? " f-face--mark" : ""}`}
            role="img"
            aria-label={ABOUT_CONTENT.badge.ariaLabel}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={ABOUT_CONTENT.badge.alt}
              loading="lazy"
              width={120}
              height={120}
              decoding="async"
              className="f-face__img"
              src={ABOUT_CONTENT.badge.src}
            />
          </span>{" "}
          {ABOUT_CONTENT.ledeAfter.map((word, idx) => (
            <span key={`a-${idx}`}>
              <span className="f-w">{word}</span>
              {idx < ABOUT_CONTENT.ledeAfter.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        <div className="f-about__body">
          {ABOUT_CONTENT.bodyParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <ShowAllLink
          label={ABOUT_CONTENT.cta.label}
          href={ABOUT_CONTENT.cta.href}
          className="f-about__more"
        />
      </div>
    </section>
  );
}
