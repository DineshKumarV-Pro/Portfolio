"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import type { TestimonialItem } from "@/data/pages/home/testimonials-data";

interface TestimonialsCarouselProps {
  items: readonly TestimonialItem[];
  label: string;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function TestimonialsCarousel({
  items,
  label,
}: TestimonialsCarouselProps) {
  const [index, setIndex] = useState(0);
  const [announce, setAnnounce] = useState("");
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const activeTween = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    return () => {
      activeTween.current?.kill();
    };
  }, []);

  const go = (targetRaw: number) => {
    const next = (targetRaw + items.length) % items.length;
    if (next === index) return;
    if (activeTween.current && activeTween.current.progress() < 1) return;

    const currentEl = itemRefs.current[index];
    const nextEl = itemRefs.current[next];
    const dir = targetRaw > index ? 1 : -1;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!prefersReduced && currentEl && nextEl) {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set([currentEl, nextEl], { clearProps: "opacity,transform" });
        },
      });
      tl.to(
        currentEl,
        {
          opacity: 0,
          y: -12 * dir,
          duration: 0.28,
          ease: "power2.in",
        },
        0,
      );
      tl.fromTo(
        nextEl,
        { opacity: 0, y: 16 * dir },
        { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" },
        0.18,
      );
      activeTween.current = tl;
    }

    setIndex(next);

    const words = items[next].quote.split(/\s+/).filter(Boolean);
    const preview =
      words.length > 12 ? `${words.slice(0, 12).join(" ")}…` : items[next].quote;
    setAnnounce(`Review ${next + 1} of ${items.length}: ${preview}`);
  };

  return (
    <div
      className="f-rv__box"
      role="group"
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(index + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(index - 1);
        }
      }}
    >
      <span className="f-rv__mark" aria-hidden="true">
        <span className="f-rv__mark-in">“</span>
      </span>

      <div className="f-rv__stage">
        {items.map((item, i) => (
          <figure
            key={item.name}
            className="f-rv__item"
            hidden={i !== index}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
          >
            <blockquote className="f-rv__quote">{item.quote}</blockquote>
            <figcaption className="f-rv__who">
              <span className="f-rv__dash" aria-hidden="true" />
              <span className="f-rv__name">{item.name}</span>
              <span className="f-rv__role">{item.role}</span>
            </figcaption>
            {item.link && (
              <p className="f-rv__case">
                <a className="f-rv__link f-u" href={item.link.href}>
                  {item.link.label}
                  <svg className="f-rv__arr" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 12 12 4M5.5 4H12v6.5" />
                  </svg>
                </a>
              </p>
            )}
          </figure>
        ))}
      </div>

      <div className="f-rv__nav">
        <button
          className="f-rv__btn"
          type="button"
          aria-label="Previous review"
          onClick={() => go(index - 1)}
        >
          ←
        </button>
        <span className="f-rv__count">
          {pad(index + 1)}
          <span className="f-rv__sep">/</span>
          {pad(items.length)}
        </span>
        <button
          className="f-rv__btn"
          type="button"
          aria-label="Next review"
          onClick={() => go(index + 1)}
        >
          →
        </button>
      </div>

      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {announce}
      </span>
    </div>
  );
}
