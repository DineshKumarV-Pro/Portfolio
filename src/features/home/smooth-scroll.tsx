"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const SMOOTH_SCROLL_CLASS = "home-smooth-scroll";

export function SmoothScroll() {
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
      root.classList.remove(SMOOTH_SCROLL_CLASS);
    };
  }, []);

  return null;
}
