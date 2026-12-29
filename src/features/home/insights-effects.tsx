"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Interactive preview image switcher and calm scroll-reveal for `#insights`.
 * Hovering or focusing an article row updates `.hb1-peek` active layer (`is-on`)
 * and triggers `.hb-fill` red wipe, respecting `prefers-reduced-motion`.
 */
export function InsightsEffects() {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = document.getElementById("insights");
    if (!section) return;

    const frame = section.querySelector<HTMLElement>(".hb1-peek__frame");
    const layers = new Map<string, HTMLElement>();
    frame?.querySelectorAll<HTMLElement>(":scope > .pfx__l").forEach((layer) => {
      if (layer.dataset.slug) layers.set(layer.dataset.slug, layer);
    });

    const showPost = (slug: string) => {
      if (!frame || !layers.has(slug)) return;
      frame.dataset.post = slug;
      layers.forEach((layer, key) => {
        layer.classList.toggle("is-on", key === slug);
      });
    };

    const ac = new AbortController();
    const links = section.querySelectorAll<HTMLAnchorElement>(".hb1-a[data-post]");

    for (const link of links) {
      const slug = link.dataset.post;
      if (!slug) continue;

      link.addEventListener(
        "pointerenter",
        (ev) => {
          if (ev.pointerType === "mouse" || ev.pointerType === "pen") {
            link.classList.add("is-hot");
            showPost(slug);
          }
        },
        { signal: ac.signal },
      );

      link.addEventListener(
        "pointerleave",
        () => {
          link.classList.remove("is-hot");
        },
        { signal: ac.signal },
      );

      link.addEventListener(
        "focus",
        () => {
          link.classList.add("is-hot");
          showPost(slug);
        },
        { signal: ac.signal },
      );

      link.addEventListener(
        "blur",
        () => {
          link.classList.remove("is-hot");
        },
        { signal: ac.signal },
      );
    }

    return () => ac.abort();
  }, []);

  useGSAP(
    () => {
      const section = document.getElementById("insights");
      if (!section) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const showAll = section.querySelector<HTMLElement>(".f-showall");
      const peek = section.querySelector<HTMLElement>(".hb1-peek");
      const rows = gsap.utils.toArray<HTMLElement>(
        section.querySelectorAll(".hb1-list > .f-row"),
      );

      if (prefersReduced) {
        if (showAll) gsap.set(showAll, { clearProps: "opacity,transform" });
        if (peek) gsap.set(peek, { clearProps: "opacity,transform" });
        gsap.set(rows, { clearProps: "opacity,transform" });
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
            scrollTrigger: { trigger: showAll, start: "top 92%", once: true },
          },
        );
      }

      if (peek) {
        gsap.fromTo(
          peek,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: { trigger: peek, start: "top 90%", once: true },
          },
        );
      }

      rows.forEach((row) => {
        const rule = row.querySelector<HTMLElement>(".f-rule");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: "top 92%", once: true },
        });
        if (rule) {
          tl.fromTo(
            rule,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.6, ease: "power2.out" },
            0,
          );
        }
        if (!row.classList.contains("f-row--end")) {
          const link = row.querySelector<HTMLElement>(".hb1-a");
          if (link) {
            tl.fromTo(
              link,
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
              0.06,
            );
          }
        }
      });
    },
    { scope: scopeRef },
  );

  return <div ref={scopeRef} hidden aria-hidden="true" />;
}
