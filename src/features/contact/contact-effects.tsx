"use client";

import { gsap, ScrollTrigger } from "@/animations/gsap/config";
import { useEffect } from "react";

/**
 * Runtime effects for /contact:
 * - Marks `html` with `motion-live` and `motion-revealed` so hero/form
 *   elements are never left hidden by the motion boot rule.
 * - Runs GSAP entrance reveals for hero `.mask > .up` lines and `[data-pg]`
 *   form step groups, respecting `prefers-reduced-motion`.
 */
export function ContactEffects() {
  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    html.classList.remove("f-loading");
    html.classList.add("motion-live", "motion-revealed");

    const root = document.querySelector<HTMLElement>(".ct-page");
    if (!root || reduced) return;

    const ctx = gsap.context(() => {
      const heroMaskLines = root.querySelectorAll<HTMLElement>(
        ".dc-hero .mask > .up",
      );
      if (heroMaskLines.length) {
        gsap.fromTo(
          heroMaskLines,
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
        const targets = group.matches("[data-pr]")
          ? [group]
          : Array.from(group.querySelectorAll<HTMLElement>("[data-pr]"));
        if (!targets.length) continue;

        if (group.getBoundingClientRect().top < window.innerHeight) {
          gsap.fromTo(
            targets,
            { y: 12, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.05,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            },
          );
          continue;
        }

        gsap.set(targets, { y: 12, autoAlpha: 0 });
        ScrollTrigger.create({
          trigger: group,
          start: "top 92%",
          once: true,
          onEnter: () => {
            gsap.to(targets, {
              y: 0,
              autoAlpha: 1,
              duration: 0.55,
              stagger: 0.045,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            });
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
