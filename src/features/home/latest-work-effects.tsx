"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Scroll-driven calm entrance animations evidenced in reference-evidence/05-JAVASCRIPT
 * for `#work .f-showall` (initial `translateY(8px)`, `opacity: 0` calm-in) and project
 * rows while respecting `prefers-reduced-motion`.
 */
export function LatestWorkEffects() {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = document.getElementById("work");
      if (!section) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const showAll = section.querySelector<HTMLElement>(".f-showall");
      const heading = section.querySelector<HTMLElement>(".work__heading");
      const cards = gsap.utils.toArray<HTMLElement>(
        section.querySelectorAll("#track .proj"),
      );

      if (prefersReduced) {
        if (showAll) gsap.set(showAll, { clearProps: "opacity,transform" });
        if (heading) gsap.set(heading, { clearProps: "opacity,transform" });
        gsap.set(cards, { clearProps: "opacity,transform" });
        return;
      }

      if (showAll) {
        gsap.fromTo(
          showAll,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          },
        );
      }

      if (heading) {
        gsap.fromTo(
          heading,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          },
        );
      }

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              once: true,
            },
          },
        );
      });
    },
    { scope: scopeRef },
  );

  return <div ref={scopeRef} hidden aria-hidden="true" />;
}
