"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE_CONTENT } from "@/lib/experience-content";

gsap.registerPlugin(ScrollTrigger);

const TONE_BLACK = "#0f0000";
const TONE_WHITE = "#f6efed";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const html = document.documentElement;
    const pageBg = document.querySelector<HTMLElement>(".f-page");

    const ctx = gsap.context(() => {
      // Scrub .f-page smoothly from About (#f6efed) back to Experience (#0f0000)
      if (pageBg) {
        if (prefersReduced) {
          ScrollTrigger.create({
            trigger: sectionEl,
            start: "top 60%",
            end: "bottom 40%",
            onEnter: () => {
              pageBg.style.backgroundColor = TONE_BLACK;
              html.dataset.activeTone = "black";
            },
            onEnterBack: () => {
              pageBg.style.backgroundColor = TONE_BLACK;
              html.dataset.activeTone = "black";
            },
            onLeaveBack: () => {
              pageBg.style.backgroundColor = TONE_WHITE;
              html.dataset.activeTone = "white";
            },
          });
        } else {
          gsap.fromTo(
            pageBg,
            { backgroundColor: TONE_WHITE },
            {
              backgroundColor: TONE_BLACK,
              ease: "none",
              immediateRender: false,
              scrollTrigger: {
                trigger: sectionEl,
                start: "top 85%",
                end: "top 30%",
                scrub: true,
                onUpdate: (self) => {
                  html.dataset.activeTone =
                    self.progress >= 0.45 ? "black" : "white";
                },
                onLeaveBack: () => {
                  html.dataset.activeTone = "white";
                },
              },
            }
          );
        }
      }

      if (prefersReduced) return;

      // Draw each horizontal divider line across left-to-right as it enters
      const rules = gsap.utils.toArray<HTMLElement>(".f-rule", sectionEl);
      rules.forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rule,
              start: "top 92%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    // Sync tone on direct load / mid-page refresh inside Experience
    const rect = sectionEl.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.top <= vh * 0.3 && rect.bottom > 0) {
      if (pageBg) pageBg.style.backgroundColor = TONE_BLACK;
      html.dataset.activeTone = "black";
    }

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh);
    }

    return () => {
      ctx.revert();
    };
  }, []);

  const { heading, entries, collaborators } = EXPERIENCE_CONTENT;

  return (
    <section
      ref={sectionRef}
      className="ch f-sec f-split f-xp"
      id="experience"
      data-tone="black"
      aria-labelledby="experience-heading"
    >
      <div className="f-grid">
        <header className="f-split__head">
          <h2 id="experience-heading" className="f-title">
            {heading}
          </h2>
        </header>

        <div className="f-split__body">
          <ol className="f-list f-xp__list">
            {entries.map((item) => (
              <li key={item.id} className="f-row f-xp__row">
                <span className="f-rule" aria-hidden="true" />
                <div className="f-row__in f-xp__main">
                  {item.tileSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      alt={`${item.company} logo`}
                      loading="lazy"
                      width={72}
                      height={72}
                      decoding="async"
                      className="f-xp__tile"
                      src={item.tileSrc}
                    />
                  ) : (
                    <span
                      className="f-xp__tile f-xp__tile--mono"
                      style={{
                        backgroundColor: item.tileBg,
                        color: item.tileFg,
                      }}
                      aria-hidden="true"
                    >
                      {item.monogram}
                    </span>
                  )}
                  <div className="f-xp__text">
                    <h3 className="f-xp__company">{item.company}</h3>
                    <p className="f-xp__role">{item.role}</p>
                  </div>
                  <span className="f-xp__years">{item.years}</span>
                </div>
              </li>
            ))}
            <li className="f-row f-row--end" aria-hidden="true">
              <span className="f-rule" />
            </li>
          </ol>

          {collaborators && collaborators.items.length > 0 ? (
            <div className="f-free">
              <p className="f-free__label">{collaborators.label}</p>
              <ul className="f-free__logos">
                {collaborators.items.map((name) => (
                  <li key={name} className="f-free__item">
                    <span
                      className="f-logo f-logo--word"
                      role="img"
                      aria-label={name}
                    >
                      <span aria-hidden="true">{name}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
