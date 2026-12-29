"use client";

import { gsap, ScrollTrigger } from "@/animations/gsap/config";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const SMOOTH_SCROLL_CLASS = "home-smooth-scroll";

/**
 * Shared Lenis smooth-scroll controller synced to GSAP ScrollTrigger.
 * Mounted once in `(website)/layout.tsx` so all website routes share
 * smooth scrolling, automatic lock on `menu-open` / `f-loading`,
 * reduced-motion fallback, and scroll reset on internal route changes.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add(SMOOTH_SCROLL_CLASS);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      return () => {
        root.classList.remove(SMOOTH_SCROLL_CLASS);
      };
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      anchors: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const syncMenuLock = () => {
      if (
        root.classList.contains("menu-open") ||
        root.classList.contains("f-loading")
      ) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    syncMenuLock();

    const observer = new MutationObserver(syncMenuLock);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });

    return () => {
      observer.disconnect();
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
      root.classList.remove(SMOOTH_SCROLL_CLASS);
    };
  }, []);

  useEffect(() => {
    if (prevPathRef.current !== null && prevPathRef.current !== pathname) {
      if (!window.location.hash) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { immediate: true });
        } else {
          window.scrollTo(0, 0);
        }
      }
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
    prevPathRef.current = pathname;
  }, [pathname]);

  return null;
}
