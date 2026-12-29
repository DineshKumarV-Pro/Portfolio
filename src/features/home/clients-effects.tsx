"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Calm scroll-reveal for `#clients .f-clients__note` and staggered `.f-cl__cell`
 * grid tiles, respecting `prefers-reduced-motion`.
 */
export function ClientsEffects() {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = document.getElementById("clients");
      if (!section) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const note = section.querySelector<HTMLElement>(".f-clients__note");
      const cells = gsap.utils.toArray<HTMLElement>(
        section.querySelectorAll(".f-cl > .f-cl__cell"),
      );

      if (prefersReduced) {
        if (note) gsap.set(note, { clearProps: "opacity,transform" });
        gsap.set(cells, { clearProps: "opacity,transform" });
        return;
      }

      if (note) {
        gsap.fromTo(
          note,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: { trigger: note, start: "top 90%", once: true },
          },
        );
      }

      if (cells.length) {
        gsap.fromTo(
          cells,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            stagger: { amount: 0.45, from: "start" },
            scrollTrigger: {
              trigger: section.querySelector(".f-cl") ?? section,
              start: "top 88%",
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
