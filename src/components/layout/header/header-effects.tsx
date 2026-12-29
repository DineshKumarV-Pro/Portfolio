"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { RefObject } from "react";
import { useEffect } from "react";

gsap.registerPlugin(useGSAP);

interface HeaderEffectsProps {
  headerRef: RefObject<HTMLElement | null>;
  isHome: boolean;
}

export function HeaderEffects({ headerRef, isHome }: HeaderEffectsProps) {
  // Entrance reveal on the homepage header using GSAP, matching the original
  // masked yPercent slide while respecting prefers-reduced-motion.
  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header || !isHome) return;

      const targets = header.querySelectorAll(
        ".topbar__logo img, .f-nav__in, .burger__in"
      );
      if (!targets.length) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      header.classList.remove("f-nav-done");

      if (reduced) {
        gsap.fromTo(
          targets,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.35,
            ease: "power1.out",
            clearProps: "opacity,visibility",
            onComplete: () => {
              header.classList.add("f-nav-done", "f-wm-done");
            },
          }
        );
        return;
      }

      gsap.fromTo(
        targets,
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.8,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform",
          onComplete: () => {
            header.classList.add("f-nav-done", "f-wm-done");
          },
        }
      );
    },
    { scope: headerRef, dependencies: [isHome] }
  );

  // Scroll-dependent difference blend mode on the homepage once past #hero
  useEffect(() => {
    const header = headerRef.current;
    if (!header || !isHome) return;

    const hero = document.getElementById("hero");
    if (!hero) return;

    const updateBlend = () => {
      const heroBottom = hero.getBoundingClientRect().bottom;
      header.classList.toggle("is-blend", heroBottom <= 96);
    };

    updateBlend();
    window.addEventListener("scroll", updateBlend, { passive: true });
    window.addEventListener("resize", updateBlend, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateBlend);
      window.removeEventListener("resize", updateBlend);
      header.classList.remove("is-blend");
    };
  }, [headerRef, isHome]);

  return null;
}
