"use client";

import { useIndiaClock } from "@/lib/clock";
import { HERO_IDENTITY } from "@/lib/hero-content";
import { HeroWaveCanvas } from "@/components/hero-wave-canvas";

export function HeroSection() {
  const { time, tz } = useIndiaClock();

  return (
    <>
      <section className="hero" id="hero" aria-label="Introduction">
        <div className="hero__inner">
          <div className="hero__logo-blend" aria-hidden="true">
            <div className="hero__wordmark" />
          </div>
          <div className="hero__silhouette" aria-hidden="true" />
          <div className="hero__gradient">
            <div className="hero__wave">
              <HeroWaveCanvas />
            </div>
          </div>
          <h1 className="sr-only">{HERO_IDENTITY.srTitle}</h1>
        </div>
        <div className="hero__fade" aria-hidden="true" />
      </section>

      <div className="atf-what-box">
        <div className="atf-what">
          <p className="atf-st">
            <span className="atf-m">
              <span className="atf-m__in">{HERO_IDENTITY.headline}</span>
            </span>
          </p>
          <div className="atf-meta">
            <p className="atf-meta__l">
              <span className="atf-m">
                <span className="atf-m__in">
                  <time className="f-clock">{time}</time>{" "}
                  <span className="f-clock__tz">{tz}</span>{" "}
                  {HERO_IDENTITY.location}
                </span>
              </span>
            </p>
            <p className="atf-meta__l">
              <span className="atf-m">
                <span className="atf-m__in">
                  <span className="atf-dot" aria-hidden="true" />
                  {HERO_IDENTITY.availability}
                </span>
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
