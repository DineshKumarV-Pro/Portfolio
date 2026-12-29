"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Scroll-driven calm entrance animations evidenced in reference-evidence/05-JAVASCRIPT
 * for `#about .f-lede`, `#about .f-about__body p`, and `#about .f-showall`,
 * respecting `prefers-reduced-motion`.
 */
export function AboutEffects() {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = document.getElementById("about");
      if (!section) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const lede = section.querySelector<HTMLElement>(".f-lede");
      const paragraphs = gsap.utils.toArray<HTMLElement>(
        section.querySelectorAll(".f-about__body p"),
      );
      const more = section.querySelector<HTMLElement>(".f-showall");

      const targets = [lede, ...paragraphs, more].filter(
        (el): el is HTMLElement => Boolean(el),
      );

      if (prefersReduced) {
        gsap.set(targets, { clearProps: "opacity,transform" });
        return;
      }

      if (lede) {
        gsap.fromTo(
          lede,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: lede,
              start: "top 88%",
              once: true,
            },
          },
        );
      }

      paragraphs.forEach((p, idx) => {
        gsap.fromTo(
          p,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            delay: idx * 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: p,
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      if (more) {
        gsap.fromTo(
          more,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: more,
              start: "top 92%",
              once: true,
            },
          },
        );
      }
    },
    { scope: scopeRef },
  );

  return <div ref={scopeRef} hidden aria-hidden="true" />;
}
