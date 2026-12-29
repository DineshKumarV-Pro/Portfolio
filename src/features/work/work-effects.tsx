"use client";

import { gsap } from "@/animations/gsap/config";
import { SplitText } from "@/animations/gsap/split-text";
import { useEffect } from "react";

/**
 * Runtime motion & reveal controller for /work.
 * Mirrors the original subpage reveal contract:
 * - Marks `html` with `motion-live` and `motion-revealed` so `.ew-title`
 *   never stays hidden and the 10s boot fallback never fires.
 * - Splits `.ew-lede` (`data-pg="true" data-pr="lines"`) into masked lines
 *   and reveals `.ew-title` + `.ew-lede` cleanly with full reduced-motion support.
 * - Handles smooth scroll-to-top for `.ew-up`.
 */
export function WorkEffects() {
  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    html.classList.remove("f-loading");
    html.classList.add("motion-live", "motion-revealed");

    const root = document.querySelector<HTMLElement>(".ew-main");
    if (!root) return;

    const upLink = root.querySelector<HTMLAnchorElement>(".ew-up");
    const onBackToTop = (event: MouseEvent) => {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: reduced ? "auto" : "smooth",
      });
    };
    upLink?.addEventListener("click", onBackToTop);

    if (reduced) {
      return () => {
        upLink?.removeEventListener("click", onBackToTop);
      };
    }

    const title = root.querySelector<HTMLElement>(".ew-title");
    const lede = root.querySelector<HTMLElement>(".ew-lede");
    const items = root.querySelectorAll<HTMLElement>(".ew-item");

    let ledeSplit: SplitText | null = null;
    const ctx = gsap.context(() => {
      if (title) {
        gsap.fromTo(
          title,
          { yPercent: 18, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      if (lede) {
        ledeSplit = SplitText.create(lede, {
          type: "lines",
          mask: "lines",
        });
        gsap.fromTo(
          ledeSplit.lines,
          { yPercent: 110, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.045,
            delay: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      if (items.length > 0) {
        gsap.fromTo(
          items,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.06,
            delay: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }
    }, root);

    return () => {
      upLink?.removeEventListener("click", onBackToTop);
      ctx.revert();
      ledeSplit?.revert();
    };
  }, []);

  return null;
}
