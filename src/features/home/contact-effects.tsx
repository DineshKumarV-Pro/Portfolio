"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Calm scroll-reveal for `#contact .f-contact__mail` and `#contact .f-showall`
 * evidenced in reference-evidence/05-JAVASCRIPT/bundles/19e472af64fa3cfd-1esfjtvzl8u0t.js.
 */
export function ContactEffects() {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const section = document.getElementById("contact");
      if (!section) return;

      const mail = section.querySelector<HTMLElement>(".f-contact__mail");
      const go = section.querySelector<HTMLElement>(".f-showall");
      const targets = [mail, go].filter((el): el is HTMLElement => Boolean(el));

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReduced) {
        gsap.set(targets, { clearProps: "opacity,transform" });
        return;
      }

      targets.forEach((el, idx) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            delay: idx * 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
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
