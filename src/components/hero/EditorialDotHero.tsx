"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type * as GeoJSON from "geojson";
import { Map, MapDots } from "@/components/ui/map";
import { LiquidButton } from "@/components/ui/liquid-button";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import worldLandRaw from "@/data/world-land.json";

const WORLD_LAND = worldLandRaw as unknown as GeoJSON.FeatureCollection<
  GeoJSON.Geometry,
  GeoJSON.GeoJsonProperties
>;

const WORLD_BOUNDS_DESKTOP: [[number, number], [number, number]] = [
  [-142, -38],
  [164, 72],
];

const WORLD_BOUNDS_MOBILE: [[number, number], [number, number]] = [
  [-118, -36],
  [150, 72],
];

const FIT_BOUNDS_OPTIONS = { padding: 0 };

const DOT_PAINT = {
  "fill-color": "#e5e5e5",
  "fill-opacity": 0.54,
};

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const HEADLINE_LINES = [
  "Born curious.",
  "Built through",
  "exploration.",
] as const;

function useIsCompactViewport() {
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isCompact;
}

export function EditorialDotHero() {
  const mapData = useMemo(() => WORLD_LAND, []);
  const isCompact = useIsCompactViewport();
  const shouldReduceMotion = useReducedMotion();

  const dotSpacing = isCompact ? 2.7 : 2.05;
  const dotSize = isCompact ? 0.48 : 0.45;
  const mapBounds = isCompact ? WORLD_BOUNDS_MOBILE : WORLD_BOUNDS_DESKTOP;

  const mapMask = isCompact
    ? "radial-gradient(ellipse 88% 76% at 50% 42%, #000 28%, rgba(0,0,0,0.68) 60%, rgba(0,0,0,0.18) 84%, transparent 100%)"
    : "radial-gradient(ellipse 84% 78% at 60% 38%, #000 30%, rgba(0,0,0,0.72) 60%, rgba(0,0,0,0.2) 84%, transparent 100%)";

  return (
    <section
      aria-label="Introduction"
      className="relative isolate flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-x-clip bg-black text-white"
    >
      {/* Full-bleed world Dot Map canvas with layered editorial scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, transform: "scale(1.02)" }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 1, transform: "scale(1)" }
          }
          transition={{ duration: 1.0, ease: HERO_EASE, delay: 0.08 }}
          className="absolute inset-0 will-change-transform"
        >
          <div
            className="absolute inset-x-[-8%] top-[2%] h-[62%] w-[116%] opacity-90 sm:inset-x-[-4%] sm:top-[0%] sm:h-[68%] sm:w-[108%] lg:inset-x-0 lg:top-[-6%] lg:h-[106%] lg:w-full lg:opacity-100"
            style={{
              WebkitMaskImage: mapMask,
              maskImage: mapMask,
            }}
          >
            <Map
              blank
              theme="dark"
              interactive={false}
              attributionControl={false}
              bounds={mapBounds}
              fitBoundsOptions={FIT_BOUNDS_OPTIONS}
              dragPan={false}
              scrollZoom={false}
              doubleClickZoom={false}
              touchZoomRotate={false}
              boxZoom={false}
              keyboard={false}
              dragRotate={false}
              className="h-full w-full"
            >
              <MapDots
                id="hero-world-dots"
                data={mapData}
                spacing={dotSpacing}
                size={dotSize}
                paint={DOT_PAINT}
              />
            </Map>
          </div>
        </motion.div>

        {/* Top scrim keeps the eyebrow greeting legible against high-latitude dots */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black via-black/74 to-transparent lg:h-36 lg:via-black/58" />

        {/* Subtle left-edge anchor preserves Americas readability while framing the sky */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/52 to-transparent lg:bg-[linear-gradient(90deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.18)_24%,transparent_48%)]" />

        {/* Surgical bottom-left radial scrim protects the display headline */}
        <div
          className="hidden lg:block lg:absolute lg:inset-0"
          style={{
            background:
              "radial-gradient(ellipse 56% 52% at 18% 82%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.68) 46%, transparent 100%)",
          }}
        />

        {/* Surgical bottom-right radial scrim softly grounds About copy and CTAs */}
        <div
          className="hidden lg:block lg:absolute lg:inset-0"
          style={{
            background:
              "radial-gradient(ellipse 46% 42% at 84% 84%, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.5) 50%, transparent 100%)",
          }}
        />

        {/* Grounding bottom edge fade into pure black */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/80 to-transparent lg:h-36 lg:via-black/76" />
      </div>

      {/* Top editorial greeting band — aligned directly with header grid edges */}
      <div className="relative z-10 flex w-full items-center px-6 pt-7 sm:pt-9 md:px-8 md:pt-11 lg:pt-12">
        <div className="flex items-center gap-3.5">
          <motion.span
            aria-hidden="true"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: "scaleX(0)" }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, transform: "scaleX(1)" }
            }
            transition={{ duration: 0.6, ease: HERO_EASE, delay: 0.04 }}
            className="h-px w-8 origin-left bg-white/45 sm:w-9"
          />
          <motion.p
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: "translateY(6px)" }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, transform: "translateY(0px)" }
            }
            transition={{ duration: 0.55, ease: HERO_EASE, delay: 0.1 }}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-white/78 sm:text-[11.5px]"
          >
            Hello, I&apos;m Dinesh Kumar
          </motion.p>
        </div>
      </div>

      {/* Primary hero composition: Display headline, About introduction, and two CTAs */}
      <div className="relative z-10 mt-auto flex w-full flex-col gap-9 px-6 pb-10 pt-24 sm:gap-10 sm:pb-12 md:px-8 md:pb-14 md:pt-28 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pb-14 lg:pt-20 xl:pb-16">
        <div className="max-w-5xl">
          <h1 className="text-[clamp(2.85rem,11.6vw,4.35rem)] font-medium leading-[1.0] tracking-[-0.042em] text-white sm:text-[clamp(3.6rem,9vw,5.4rem)] lg:text-[clamp(3.85rem,min(7.6vw,12.8vh),7.5rem)]">
            {HEADLINE_LINES.map((line, index) => (
              <span
                key={line}
                className="block overflow-hidden pb-[0.14em] -mb-[0.14em]"
              >
                <motion.span
                  className="block will-change-transform"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: "translateY(105%)" }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, transform: "translateY(0%)" }
                  }
                  transition={{
                    duration: 0.8,
                    ease: HERO_EASE,
                    delay: 0.16 + index * 0.075,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <div className="w-full max-w-[34rem] lg:w-auto lg:max-w-[390px] lg:shrink-0 lg:pb-1 xl:max-w-[420px]">
          <motion.div
            aria-hidden="true"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: "scaleX(0)" }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, transform: "scaleX(1)" }
            }
            transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.36 }}
            className="mb-5 h-px w-full origin-left bg-white/[0.18] lg:mb-6"
          />

          <motion.p
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: "translateY(12px)" }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, transform: "translateY(0px)" }
            }
            transition={{ duration: 0.65, ease: HERO_EASE, delay: 0.42 }}
            className="text-pretty text-[15px] leading-[1.64] tracking-[-0.008em] text-white/76 sm:text-[15.5px] lg:text-[16px]"
          >
            A curious mind with a deep interest in technology, a passion for building things, and a habit of exploring ideas beyond the obvious. Still learning, experimenting, and shaping a journey of my own.
          </motion.p>

          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: "translateY(10px)" }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, transform: "translateY(0px)" }
            }
            transition={{ duration: 0.6, ease: HERO_EASE, delay: 0.52 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <LiquidButton href="#work" variant="dark" className="sm:px-[26px]">
              Explore My Work
            </LiquidButton>
            <InteractiveHoverButton href="#about" className="sm:px-[26px]">
              Get to Know Me
            </InteractiveHoverButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
