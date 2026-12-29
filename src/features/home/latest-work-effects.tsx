"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Scroll-driven calm entrance animations evidenced in reference-evidence/05-JAVASCRIPT
 * for `#work .f-showall` (initial `translateY(8px)`, `opacity: 0` calm-in) and project
 * rows while respecting `prefers-reduced-motion`.
 */
export function LatestWorkEffects() {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = document.getElementById("work");
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ac = new AbortController();
    const cards = section.querySelectorAll<HTMLElement>("#track .proj");

    for (const card of cards) {
      const link = card.querySelector<HTMLAnchorElement>(".proj__card");
      const video = card.querySelector<HTMLVideoElement>(".proj__vid");
      if (!link || !video) continue;

      const startVideo = () => {
        if (!video.src && video.dataset.src) {
          video.src = video.dataset.src;
        }
        const playPromise = video.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => {
              if (card.matches(":hover") || link.matches(":focus-visible")) {
                card.classList.add("is-vid");
              }
            })
            .catch(() => {});
        } else {
          card.classList.add("is-vid");
        }
      };

      const stopVideo = () => {
        card.classList.remove("is-vid");
        video.pause();
      };

      link.addEventListener(
        "pointerenter",
        (ev) => {
          if (ev.pointerType === "mouse" || ev.pointerType === "pen") {
            startVideo();
          }
        },
        { signal: ac.signal },
      );
      link.addEventListener("pointerleave", stopVideo, { signal: ac.signal });
      link.addEventListener("focus", startVideo, { signal: ac.signal });
      link.addEventListener("blur", stopVideo, { signal: ac.signal });
    }

    return () => {
      ac.abort();
      for (const card of cards) {
        card.classList.remove("is-vid");
        card.querySelector<HTMLVideoElement>(".proj__vid")?.pause();
      }
    };
  }, []);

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
