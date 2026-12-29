"use client";

import { gsap, ScrollTrigger } from "@/animations/gsap/config";
import { useEffect } from "react";
import {
  attachTypeSwap,
  detachTypeSwap,
  lockWidths,
} from "@/animations/utils/type-swap";

/**
 * Runtime effects for /about:
 * - Marks `html` with `motion-live` and `motion-revealed` so `.ab-me .f-w` is
 *   never left hidden and the 10s boot fallback never fires.
 * - Attaches the original `lekick-regular` hover type-swap to `.ab-me .f-lede`
 *   and `.ab .ab-sv__title` (matching module 17160 in
 *   reference-evidence/05-JAVASCRIPT/bundles/ccd0cbe141af36c8-1h0kehrxyu0kh.js).
 * - Runs GSAP scroll reveals for `[data-ab-reveal]` groups (`data-pr="rule"`,
 *   `data-pr="lines"`, `data-pr="el"`), respecting `prefers-reduced-motion`.
 */
export function AboutEffects() {
  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    html.classList.remove("f-loading");
    html.classList.add("motion-live", "motion-revealed");

    const root = document.querySelector<HTMLElement>(".ab-page");
    if (!root) return;

    const ac = new AbortController();
    const swapEntries: NonNullable<ReturnType<typeof attachTypeSwap>>[] = [];

    if (!reduced) {
      const swapTargets = root.querySelectorAll<HTMLElement>(
        ".ab-me .f-lede, .ab .ab-sv__title",
      );
      for (const el of swapTargets) {
        const entry = attachTypeSwap(el, ac.signal, "char");
        if (entry) swapEntries.push(entry);
      }

      if (swapEntries.length) {
        lockWidths(swapEntries);
        document.fonts
          .load('400 1em "lekick-regular"')
          .then(() => {
            if (!ac.signal.aborted) lockWidths(swapEntries);
          })
          .catch(() => {});
      }
    }

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (swapEntries.length) lockWidths(swapEntries);
      }, 150);
    };
    window.addEventListener("resize", onResize, { signal: ac.signal });

    if (reduced) {
      return () => {
        ac.abort();
        window.clearTimeout(resizeTimer);
        for (const entry of swapEntries) detachTypeSwap(entry);
      };
    }

    const ctx = gsap.context(() => {
      // 1. Hero entrance (words + face + 3 intro paragraphs)
      const heroWords = root.querySelectorAll<HTMLElement>(".ab-me .f-lede .f-w");
      if (heroWords.length) {
        gsap.fromTo(
          heroWords,
          { y: 12, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.035,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      const heroParagraphs = root.querySelectorAll<HTMLElement>(
        ".ab-me .f-about__body p",
      );
      if (heroParagraphs.length) {
        gsap.fromTo(
          heroParagraphs,
          { y: 10, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            delay: 0.14,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      // 2. Section scroll reveals
      const groups = root.querySelectorAll<HTMLElement>("[data-ab-reveal]");
      for (const group of groups) {
        const rules = group.querySelectorAll<HTMLElement>("[data-pr='rule']");
        const items = group.querySelectorAll<HTMLElement>(
          "[data-pr='lines'], [data-pr='el']",
        );
        if (!rules.length && !items.length) continue;

        const play = () => {
          if (rules.length) {
            gsap.to(rules, {
              scaleX: 1,
              duration: 0.65,
              stagger: 0.04,
              ease: "power2.out",
              clearProps: "transform",
            });
          }
          if (items.length) {
            gsap.to(items, {
              y: 0,
              autoAlpha: 1,
              duration: 0.55,
              stagger: { amount: Math.min(0.55, items.length * 0.03) },
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            });
          }
        };

        if (rules.length) gsap.set(rules, { scaleX: 0 });
        if (items.length) gsap.set(items, { y: 10, autoAlpha: 0 });

        if (group.getBoundingClientRect().top < window.innerHeight) {
          play();
          continue;
        }

        ScrollTrigger.create({
          trigger: group,
          start: "top 92%",
          once: true,
          onEnter: play,
        });
      }
    }, root);

    return () => {
      ac.abort();
      window.clearTimeout(resizeTimer);
      ctx.revert();
      for (const entry of swapEntries) detachTypeSwap(entry);
    };
  }, []);

  return null;
}
