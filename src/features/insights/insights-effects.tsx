"use client";

import { gsap, ScrollTrigger } from "@/animations/gsap/config";
import { SplitText } from "@/animations/gsap/split-text";
import { useEffect } from "react";

const TOPIC_FILTER_EVENT = "topicfilter";

/**
 * Runtime entrance & filter transition controller for /insights.
 * Mirrors module 65028 in reference-evidence/05-JAVASCRIPT/bundles/d3a64e650eefc9c7-22tvpu2qu22t8.js.
 */
export function InsightsEffects() {
  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    html.classList.remove("f-loading");
    html.classList.add("motion-live", "motion-revealed");

    const root = document.querySelector<HTMLElement>(".ix");
    if (!root || reduced) return;

    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {
      const title = root.querySelector<HTMLElement>(".ix-title");
      const lede = root.querySelector<HTMLElement>(".ix-lede");
      const rule = root.querySelector<HTMLElement>(".ix-filter__rule");
      const filterUps = root.querySelectorAll<HTMLElement>(".ix-filter__a .up");
      const cards = root.querySelectorAll<HTMLElement>(".ix2-card");

      if (title) {
        gsap.fromTo(
          title,
          { yPercent: 18, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      if (lede) {
        const ledeSplit = SplitText.create(lede, {
          type: "lines",
          mask: "lines",
        });
        splits.push(ledeSplit);
        gsap.fromTo(
          ledeSplit.lines,
          { yPercent: 110, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.65,
            stagger: 0.045,
            delay: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      if (rule) {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.75,
            delay: 0.12,
            ease: "power3.out",
            clearProps: "transform",
          },
        );
      }

      if (filterUps.length) {
        gsap.fromTo(
          filterUps,
          { yPercent: 110, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.55,
            stagger: 0.04,
            delay: 0.16,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      if (cards.length) {
        const aboveFold: HTMLElement[] = [];
        const belowFold: HTMLElement[] = [];
        for (const card of cards) {
          if (card.getBoundingClientRect().top < window.innerHeight * 1.05) {
            aboveFold.push(card);
          } else {
            belowFold.push(card);
          }
        }

        if (aboveFold.length) {
          gsap.fromTo(
            aboveFold,
            { y: 20, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.05,
              delay: 0.18,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            },
          );
        }

        if (belowFold.length) {
          gsap.set(belowFold, { y: 20, autoAlpha: 0 });
          ScrollTrigger.batch(belowFold, {
            start: "top 95%",
            once: true,
            onEnter: (batch) => {
              gsap.to(batch, {
                y: 0,
                autoAlpha: 1,
                duration: 0.6,
                stagger: 0.05,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              });
            },
          });
        }
      }
    }, root);

    const onFilter = () => {
      const visibleCards = [
        ...root.querySelectorAll<HTMLElement>("[data-topics]"),
      ].filter((card) => !card.hidden);
      if (!visibleCards.length) return;

      gsap.fromTo(
        visibleCards.map((card) => card.querySelector("a") ?? card),
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.03,
          ease: "power2.out",
          overwrite: true,
          clearProps: "transform,opacity",
        },
      );
    };

    window.addEventListener(TOPIC_FILTER_EVENT, onFilter);

    return () => {
      window.removeEventListener(TOPIC_FILTER_EVENT, onFilter);
      ctx.revert();
      for (const split of splits) split.revert();
    };
  }, []);

  return null;
}
