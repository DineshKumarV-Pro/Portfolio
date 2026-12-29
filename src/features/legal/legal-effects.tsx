"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/animations/gsap/config";

/**
 * Shared runtime effects for legal document pages (/privacy, /cookies, /terms):
 * - Marks `html` with `motion-live` and `motion-revealed` so elements are
 *   never left hidden by the motion boot rule.
 * - Runs lifecycle-safe GSAP ScrollTrigger reveals for `[data-pg]` groups,
 *   `.dc-rule` horizontal rules, and `.dc-meta .mask > .up` lines, respecting
 *   `prefers-reduced-motion`.
 */
export function LegalEffects() {
  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    html.classList.remove("f-loading");
    html.classList.add("motion-live", "motion-revealed");

    const root = document.querySelector<HTMLElement>(".dc-page");
    if (!root || reduced) return;

    const ctx = gsap.context(() => {
      const metaMaskLines = root.querySelectorAll<HTMLElement>(
        ".dc-meta .mask > .up",
      );
      if (metaMaskLines.length) {
        gsap.fromTo(
          metaMaskLines,
          { yPercent: 105, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.6,
            delay: 0.14,
            stagger: 0.035,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      const groups = root.querySelectorAll<HTMLElement>("[data-pg]");
      for (const group of groups) {
        const targets = Array.from(
          group.querySelectorAll<HTMLElement>(
            '[data-pr="lines"], [data-pr="el"]',
          ),
        );
        const rules = Array.from(
          group.querySelectorAll<HTMLElement>('[data-pr="rule"]'),
        );

        if (!targets.length && !rules.length) continue;

        if (group.getBoundingClientRect().top < window.innerHeight) {
          if (rules.length) {
            gsap.fromTo(
              rules,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.65,
                ease: "power3.out",
                clearProps: "transform",
              },
            );
          }

          if (targets.length) {
            gsap.fromTo(
              targets,
              { y: 8, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.55,
                stagger: 0.04,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
            );
          }
          continue;
        }

        if (rules.length) {
          gsap.set(rules, { scaleX: 0 });
        }
        if (targets.length) {
          gsap.set(targets, { y: 8, autoAlpha: 0 });
        }

        ScrollTrigger.create({
          trigger: group,
          start: "top 92%",
          once: true,
          onEnter: () => {
            if (rules.length) {
              gsap.to(rules, {
                scaleX: 1,
                duration: 0.65,
                ease: "power3.out",
                clearProps: "transform",
              });
            }
            if (targets.length) {
              gsap.to(targets, {
                y: 0,
                autoAlpha: 1,
                duration: 0.5,
                stagger: 0.035,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              });
            }
          },
        });
      }
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
