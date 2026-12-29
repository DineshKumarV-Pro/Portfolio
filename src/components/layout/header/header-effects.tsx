"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { useEffect } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Exact original scroll-hide constants from 43afc0d5e047b899-36wl3hzfvsw2e.js
const NAV_HIDE = { px: 96, dur: 0.3, after: 80, up: 24, down: 4 } as const;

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

  // Scroll-dependent difference blend mode on the homepage once past #hero.
  // Solid tone variables (--f-bg, --f-fg, --f-inv) and html.f-solid are driven
  // globally by ToneEffects so the header crossfades in lockstep with #chapters.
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

  // Hide header on scroll down, reveal on scroll up (exact original f-nav behavior)
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const targets = [
      header,
      ...Array.from(document.querySelectorAll<HTMLElement>(".topbar-ink__bar")),
    ];
    let hidden = false;

    const setHidden = (next: boolean) => {
      if (next && document.documentElement.classList.contains("menu-open")) {
        return;
      }
      if (next === hidden) return;
      hidden = next;
      gsap.to(targets, {
        y: next ? -NAV_HIDE.px : 0,
        duration: NAV_HIDE.dur,
        ease: "power1.out",
        overwrite: true,
      });
    };

    let lastY = window.scrollY;
    const st = ScrollTrigger.create({
      id: "f-nav",
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        const dy = y - lastY;
        if (y <= NAV_HIDE.after) {
          setHidden(false);
          lastY = y;
          return;
        }
        if (dy > 0) {
          if (dy < NAV_HIDE.down) return;
          setHidden(true);
          lastY = y;
          return;
        }
        if (-dy >= NAV_HIDE.up) {
          setHidden(false);
          lastY = y;
        }
      },
    });

    const onFocusIn = () => setHidden(false);
    header.addEventListener("focusin", onFocusIn);

    return () => {
      st.kill();
      header.removeEventListener("focusin", onFocusIn);
      gsap.killTweensOf(targets);
      gsap.set(targets, { clearProps: "transform" });
    };
  }, [headerRef]);

  return null;
}
