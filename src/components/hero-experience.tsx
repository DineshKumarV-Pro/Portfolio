"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { HeroHeader } from "@/components/hero-header";
import { HeroSection } from "@/components/hero-section";

gsap.registerPlugin(ScrollTrigger);

export function HeroExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const handleNavigate = useCallback((href: string) => {
    if (href === "#hero" || href === "#") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, {
        offset: 0,
        duration: 1.15,
      });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const html = document.documentElement;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      rafCallback = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    let entrancePlayed = false;
    let onPreloaderReveal: (() => void) | null = null;

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      const playEntrance = () => {
        if (entrancePlayed) return;
        entrancePlayed = true;

        // Coordinated entrance matching Melon Studio timing & easing
        gsap.from(".hero__logo-blend, .hero__silhouette", {
          y: 28,
          opacity: 0,
          duration: 0.95,
          ease: "power3.out",
          clearProps: "opacity,transform",
        });

        gsap.from(".atf-st, .atf-meta__l", {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          delay: 0.14,
          ease: "power3.out",
          clearProps: "opacity,transform",
        });

        gsap.from(".topbar__logo, .topbar__nav a", {
          y: -12,
          opacity: 0,
          duration: 0.65,
          stagger: 0.04,
          delay: 0.06,
          ease: "power2.out",
          clearProps: "opacity,transform",
        });
      };

      const waitingForPreloader =
        html.classList.contains("f-loading") &&
        !html.classList.contains("motion-revealed");

      if (waitingForPreloader) {
        onPreloaderReveal = () => {
          ctx.add(playEntrance);
        };
        window.addEventListener("dk:preloader-reveal", onPreloaderReveal, {
          once: true,
        });
      } else {
        playEntrance();
      }

      // Scroll-linked Hero parallax & bottom fade
      const heroEl = document.querySelector("#hero");
      if (heroEl) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            html.style.setProperty("--hero-y", `${(p * 88).toFixed(1)}px`);
            html.style.setProperty("--hero-fade", p.toFixed(3));
          },
        });
      }
    }, rootRef);

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh);
    }
    window.addEventListener("resize", refresh);

    return () => {
      if (onPreloaderReveal) {
        window.removeEventListener("dk:preloader-reveal", onPreloaderReveal);
      }
      window.removeEventListener("resize", refresh);
      ctx.revert();
      if (rafCallback) gsap.ticker.remove(rafCallback);
      if (lenis) lenis.destroy();
      lenisRef.current = null;
      html.style.removeProperty("--hero-y");
      html.style.removeProperty("--hero-fade");
    };
  }, []);

  return (
    <div ref={rootRef}>
      <HeroHeader onNavigate={handleNavigate} />
      <HeroSection />
    </div>
  );
}
