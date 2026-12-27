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
      if (!pageBg) return;

      const color = tone === "white" ? TONE_WHITE : TONE_BLACK;
      if (prefersReduced) {
        pageBg.style.backgroundColor = color;
        return;
      }

      gsap.to(pageBg, {
        backgroundColor: color,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const ctx = gsap.context(() => {
      // Crossfade page background between dark (#work) and light (#about)
      ScrollTrigger.create({
        trigger: sectionEl,
        start: "top 52%",
        end: "bottom 52%",
        onEnter: () => setPageTone("white"),
        onEnterBack: () => setPageTone("white"),
        onLeave: () => setPageTone("black"),
        onLeaveBack: () => setPageTone("black"),
      });

      const workEl = document.querySelector("#work");
      if (workEl) {
        ScrollTrigger.create({
          trigger: workEl,
          start: "top 52%",
          end: "bottom 52%",
          onEnter: () => setPageTone("black"),
          onEnterBack: () => setPageTone("black"),
        });
      }

      // Word-by-word scroll-scrubbed opacity reveal matching Melon reference
      const words = gsap.utils.toArray<HTMLElement>(".f-lede .f-w", sectionEl);
      if (words.length > 0 && !prefersReduced) {
        gsap.set(words, { opacity: 0.18 });
        gsap.to(words, {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl.querySelector(".f-lede"),
            start: "top 80%",
            end: "bottom 45%",
            scrub: 0.5,
          },
        });
      }
    }, sectionRef);

    // Sync initial tone accurately on direct load or refresh mid-page
    const rect = sectionEl.getBoundingClientRect();
    const midY = window.innerHeight * 0.52;
    setPageTone(rect.top <= midY && rect.bottom >= midY ? "white" : "black");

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
