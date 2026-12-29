"use client";

import { gsap, ScrollTrigger } from "@/animations/gsap/config";
import { SplitText } from "@/animations/gsap/split-text";
import { useEffect } from "react";
import {
  attachTypeSwap,
  detachTypeSwap,
  lockWidths,
} from "@/animations/utils/type-swap";

/**
 * Runtime effects for /services:
 * - Marks `html` with `motion-live` and `motion-revealed` so `.sv-title`
 *   is never left hidden and the 10s boot fallback never fires.
 * - Attaches the original `lekick-regular` character hover type-swap to
 *   `.sv .sv-title` (matching module 8521 in ff87268cfe716955-0xmbzx6rp8vxk.js).
 * - Runs GSAP line/element entrance reveals for the hero and below-the-fold
 *   sections (`What I do`, `Who I work with`, `.ab-cta`), respecting reduced motion.
 */
export function ServicesEffects() {
  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    html.classList.remove("f-loading");
    html.classList.add("motion-live", "motion-revealed");

    const root = document.querySelector<HTMLElement>(".sv");
    if (!root) return;

    const ac = new AbortController();
    const swapEntries: NonNullable<ReturnType<typeof attachTypeSwap>>[] = [];
    const splits: SplitText[] = [];

    // 1. Character hover type-swap on hero heading (reuses shared utility)
    if (!reduced) {
      const title = root.querySelector<HTMLElement>(".sv-title");
      if (title) {
        const entry = attachTypeSwap(title, ac.signal, "char");
        if (entry) {
          swapEntries.push(entry);
          lockWidths(swapEntries);
          document.fonts
            .load('400 1em "lekick-regular"')
            .then(() => {
              if (!ac.signal.aborted) lockWidths(swapEntries);
            })
            .catch(() => {});
        }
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

    // 2. Hero & section reveal animations
    const ctx = gsap.context(() => {
      const heroLead = root.querySelector<HTMLElement>(".sv-lead");
      const heroCta = root.querySelector<HTMLElement>(".sv-hero__side [data-pr='el']");

      if (heroLead) {
        const leadSplit = SplitText.create(heroLead, {
          type: "lines",
          mask: "lines",
        });
        splits.push(leadSplit);
        gsap.fromTo(
          leadSplit.lines,
          { yPercent: 110, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.045,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      if (heroCta) {
        gsap.fromTo(
          heroCta,
          { y: 10, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            delay: 0.16,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      const revealGroups = root.querySelectorAll<HTMLElement>("[data-sv-reveal]");
      for (const group of revealGroups) {
        const targets = group.querySelectorAll<HTMLElement>("[data-pr]");
        if (!targets.length) continue;

        if (group.getBoundingClientRect().top < window.innerHeight) {
          gsap.fromTo(
            targets,
            { y: 10, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.04,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            },
          );
          continue;
        }

        gsap.set(targets, { y: 10, autoAlpha: 0 });
        ScrollTrigger.create({
          trigger: group,
          start: "top 92%",
          once: true,
          onEnter: () => {
            gsap.to(targets, {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.035,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            });
          },
        });
      }
    }, root);

    return () => {
      ac.abort();
      window.clearTimeout(resizeTimer);
      ctx.revert();
      for (const split of splits) split.revert();
      for (const entry of swapEntries) detachTypeSwap(entry);
    };
  }, []);

  return null;
}
