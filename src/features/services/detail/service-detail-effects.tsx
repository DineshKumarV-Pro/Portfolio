"use client";

import { gsap, ScrollTrigger } from "@/animations/gsap/config";
import { SplitText } from "@/animations/gsap/split-text";
import {
  attachTypeSwap,
  detachTypeSwap,
  lockWidths,
} from "@/animations/utils/type-swap";
import { useEffect } from "react";

/**
 * Runtime effects for /services/<slug>:
 * - Marks `html` with `motion-live` and `motion-revealed`.
 * - Attaches the original `lekick-regular` character hover type-swap to `.sv-title`.
 * - Runs GSAP reveals for hero elements, `[data-sv-reveal]` groups, and `.dc-rule`
 *   hairlines, respecting `prefers-reduced-motion`.
 */
export function ServiceDetailEffects() {
  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    html.classList.remove("f-loading");
    html.classList.add("motion-live", "motion-revealed");

    const root = document.querySelector<HTMLElement>(".sv-detail");
    if (!root) return;

    const ac = new AbortController();
    const swapEntries: NonNullable<ReturnType<typeof attachTypeSwap>>[] = [];
    const splits: SplitText[] = [];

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

    const ctx = gsap.context(() => {
      const heroLead = root.querySelector<HTMLElement>(".sv-lead");
      const heroMeta = root.querySelectorAll<HTMLElement>(
        ".sv-hero__side [data-pr='el']",
      );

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

      if (heroMeta.length) {
        gsap.fromTo(
          heroMeta,
          { y: 10, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            stagger: 0.08,
            delay: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      const groups = root.querySelectorAll<HTMLElement>("[data-sv-reveal]");
      for (const group of groups) {
        const targets = group.querySelectorAll<HTMLElement>(
          "[data-pr='lines'], [data-pr='el']",
        );
        const rules = group.querySelectorAll<HTMLElement>("[data-pr='rule']");

        if (group.getBoundingClientRect().top < window.innerHeight) {
          if (targets.length) {
            gsap.fromTo(
              targets,
              { y: 10, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.6,
                stagger: 0.035,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
            );
          }
          if (rules.length) {
            gsap.fromTo(
              rules,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.65,
                stagger: 0.06,
                ease: "power2.out",
                clearProps: "transform",
              },
            );
          }
          continue;
        }

        if (targets.length) gsap.set(targets, { y: 10, autoAlpha: 0 });
        if (rules.length) gsap.set(rules, { scaleX: 0 });

        ScrollTrigger.create({
          trigger: group,
          start: "top 92%",
          once: true,
          onEnter: () => {
            if (targets.length) {
              gsap.to(targets, {
                y: 0,
                autoAlpha: 1,
                duration: 0.6,
                stagger: 0.03,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              });
            }
            if (rules.length) {
              gsap.to(rules, {
                scaleX: 1,
                duration: 0.65,
                stagger: 0.055,
                ease: "power2.out",
                clearProps: "transform",
              });
            }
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
