"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { attachLiquidHead, type LiquidController } from "./liquid-head";
import { attachTypeSwap, detachTypeSwap, lockWidths } from "./type-swap";

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared runtime effects for headings & lede inside `#chapters`:
 * - Liquid SVG gooey filter (`data-liquid-head="0.12"`) on Experience heading,
 *   Insights heading, Clients heading, and About lede.
 * - Runtime character/word splitting (`ts-locked`) + `lekick-regular` hover swap.
 * Respects `prefers-reduced-motion`, font loading, and viewport resize.
 */
export function HomeHeadingEffects() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ac = new AbortController();
    const liquidControllers: LiquidController[] = [];
    const swapEntries: NonNullable<ReturnType<typeof attachTypeSwap>>[] = [];
    const triggers: ScrollTrigger[] = [];
    const tweens: gsap.core.Tween[] = [];

    // 1. Runtime splitting & width locking (only skip under reduced motion for hover swap)
    if (!prefersReduced) {
      const charTargets = document.querySelectorAll<HTMLElement>(
        "#work .work__heading, #experience .f-title, #insights .f-title, #clients .f-clients__title, #reviews .f-rv__title",
      );
      for (const el of charTargets) {
        const entry = attachTypeSwap(el, ac.signal, "char");
        if (entry) swapEntries.push(entry);
      }

      // About lede: preserve existing .f-w word structure & .f-face portrait; apply word-level lock class
      const aboutLede = document.querySelector<HTMLElement>("#about .f-lede");
      if (aboutLede) {
        aboutLede.classList.add("ts-locked");
        if (!aboutLede.getAttribute("aria-label")) {
          const text = (aboutLede.textContent ?? "")
            .trim()
            .replace(/\s+/g, " ");
          if (text) aboutLede.setAttribute("aria-label", text);
        }
        aboutLede.querySelectorAll<HTMLElement>(".f-w:not(.f-face)").forEach((w) => {
          w.classList.add("ts-w");
        });
      }

      lockWidths(swapEntries);
      document.fonts
        .load('400 1em "lekick-regular"')
        .then(() => {
          if (!ac.signal.aborted) lockWidths(swapEntries);
        })
        .catch(() => {});
    }

    // 2. Liquid SVG filter (`data-liquid-head="0.12"`)
    if (!prefersReduced) {
      const liquidTargets = document.querySelectorAll<HTMLElement>(
        "#work .work__heading, #about .f-lede, #experience .f-title, #insights .f-title, #clients .f-clients__title, #reviews .f-rv__title",
      );

      for (const el of liquidTargets) {
        const ctrl = attachLiquidHead(el, 0.12);
        liquidControllers.push(ctrl);

        const state = { sp: 0 };

        // If the heading is already visible on load/refresh, keep it crisp
        // instead of leaving it stuck as a blurred red blob at the bottom edge.
        if (el.getBoundingClientRect().top < window.innerHeight) {
          ctrl.setSharp();
          continue;
        }

        ctrl.setProgress(0);

        const startAnim = () => {
          const tw = gsap.to(state, {
            sp: 1,
            duration: 0.65,
            ease: "power2.out",
            onUpdate: () => ctrl.setProgress(state.sp),
            onComplete: () => ctrl.setSharp(),
          });
          tweens.push(tw);
        };

        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 98%",
          once: true,
          onEnter: startAnim,
        });
        triggers.push(st);
      }
    }

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (swapEntries.length) lockWidths(swapEntries);
        for (const ctrl of liquidControllers) ctrl.refresh();
      }, 150);
    };
    window.addEventListener("resize", onResize, { signal: ac.signal });

    return () => {
      ac.abort();
      window.clearTimeout(resizeTimer);
      for (const st of triggers) st.kill();
      for (const tw of tweens) tw.kill();
      for (const ctrl of liquidControllers) ctrl.destroy();
      for (const entry of swapEntries) detachTypeSwap(entry);
      const aboutLede = document.querySelector<HTMLElement>("#about .f-lede");
      if (aboutLede) {
        aboutLede.classList.remove("ts-locked");
      }
    };
  }, []);

  return null;
}
