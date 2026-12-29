"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Scroll-driven calm entrance animations evidenced in reference-evidence/05-JAVASCRIPT
 * for `#experience .f-title`, `#experience .f-row` (rule draw + tile/text rise), and
 * `#experience .f-free`, respecting `prefers-reduced-motion`.
 */
export function ExperienceEffects() {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = document.getElementById("experience");
      if (!section) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const heading = section.querySelector<HTMLElement>(".f-title");
      const rows = gsap.utils.toArray<HTMLElement>(
        section.querySelectorAll(".f-row"),
      );
      const free = section.querySelector<HTMLElement>(".f-free");

      if (prefersReduced) {
        if (heading) gsap.set(heading, { clearProps: "opacity,transform" });
        rows.forEach((row) => {
          const rule = row.querySelector<HTMLElement>(".f-rule");
          const parts = row.querySelectorAll<HTMLElement>(
            ".f-xp__tile, .f-xp__company, .f-xp__role, .f-xp__years",
          );
          if (rule) gsap.set(rule, { clearProps: "transform" });
          gsap.set(parts, { clearProps: "opacity,transform" });
        });
        if (free) {
          gsap.set(
            free.querySelectorAll<HTMLElement>(".f-free__label, .f-free__item"),
            { clearProps: "opacity,transform" },
          );
        }
        return;
      }

      if (heading) {
        gsap.fromTo(
          heading,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              once: true,
            },
          },
        );
      }

      rows.forEach((row) => {
        const rule = row.querySelector<HTMLElement>(".f-rule");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 92%",
            once: true,
          },
        });

        if (rule) {
          tl.fromTo(
            rule,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.65, ease: "power2.out" },
            0,
          );
        }

        if (!row.classList.contains("f-row--end")) {
          const parts = row.querySelectorAll<HTMLElement>(
            ".f-xp__tile, .f-xp__company, .f-xp__role, .f-xp__years",
          );
          if (parts.length) {
            tl.fromTo(
              parts,
              { opacity: 0, y: 8 },
              {
                opacity: 1,
                y: 0,
                duration: 0.55,
                ease: "power2.out",
                stagger: 0.04,
              },
              0.08,
            );
          }
        }
      });

      if (free) {
        const label = free.querySelector<HTMLElement>(".f-free__label");
        const items = free.querySelectorAll<HTMLElement>(".f-free__item");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: free,
            start: "top 92%",
            once: true,
          },
        });

        if (label) {
          tl.fromTo(
            label,
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
            0,
          );
        }

        if (items.length) {
          tl.fromTo(
            items,
            { opacity: 0, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power2.out",
              stagger: 0.06,
            },
            0.08,
          );
        }
      }
    },
    { scope: scopeRef },
  );

  return <div ref={scopeRef} hidden aria-hidden="true" />;
}
