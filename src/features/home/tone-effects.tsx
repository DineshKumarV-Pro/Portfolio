"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Exact port of Melon Studio's original scroll-linked global tone transition
 * (`f-tone` from reference-evidence/05-JAVASCRIPT/bundles/43afc0d5e047b899-36wl3hzfvsw2e.js).
 *
 * Smoothly crossfades `--f-bg`, `--f-fg`, `--f-fg2` (with automatic WCAG AA 4.5:1
 * contrast floor), `--f-rule`, and `--f-inv` in linear RGB across the entire
 * viewport as the user scrolls past `#about`, `#experience`, `#insights`, and `#clients`.
 */

const SECTION_IDS = ["about", "experience", "insights", "clients"] as const;
const TONE_SEQUENCE: readonly ("black" | "white")[] = [
  "black",
  "white",
  "black",
  "white",
  "black",
];

const DESKTOP = { band: 0.6, centre: 0.48, pace: 0.14, aa: 4.5 };
const PHONE = { band: 0.85, pace: 0.06 };

type RGB = [number, number, number];

// #0f0000 and #f6efed / #ffffff from original palette tokens
const BLACK_BG: RGB = [15, 0, 0];
const WHITE_BG: RGB = [246, 239, 237];
const WHITE_FG: RGB = [255, 255, 255];
const BLACK_FG: RGB = [15, 0, 0];

function srgbToLinearChannel(c: number): number {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function linearToSrgbChannel(c: number): number {
  const clamped = Math.min(1, Math.max(0, c));
  return clamped <= 0.0031308
    ? 12.92 * clamped
    : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
}

function rgbToLinear(rgb: RGB): RGB {
  return [
    srgbToLinearChannel(rgb[0] / 255),
    srgbToLinearChannel(rgb[1] / 255),
    srgbToLinearChannel(rgb[2] / 255),
  ];
}

function linearToRgb(lin: RGB): RGB {
  return [
    Math.round(linearToSrgbChannel(lin[0]) * 255),
    Math.round(linearToSrgbChannel(lin[1]) * 255),
    Math.round(linearToSrgbChannel(lin[2]) * 255),
  ];
}

function luminance(rgb: RGB): number {
  const [r, g, b] = rgbToLinear(rgb);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a: RGB, b: RGB): number {
  const la = luminance(a);
  const lb = luminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

function blendRgb(fg: RGB, bg: RGB, alpha: number): RGB {
  return [
    Math.round(fg[0] * alpha + bg[0] * (1 - alpha)),
    Math.round(fg[1] * alpha + bg[1] * (1 - alpha)),
    Math.round(fg[2] * alpha + bg[2] * (1 - alpha)),
  ];
}

function toCssRgb(rgb: RGB, alpha?: number): string {
  if (alpha === undefined) return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;
}

function clamp01(x: number): number {
  return Math.min(1, Math.max(0, x));
}

function easeCosine(x: number): number {
  return -(Math.cos(Math.PI * x) - 1) / 2;
}

function smoothstep(x: number): number {
  return x * x * (3 - 2 * x);
}

const PALETTE = {
  black: { bgL: rgbToLinear(BLACK_BG), fg: WHITE_FG, a2: 0.55, rule: 0.16 },
  white: { bgL: rgbToLinear(WHITE_BG), fg: BLACK_FG, a2: 0.62, rule: 0.16 },
};

const TONE_PROPS = ["--f-bg", "--f-fg", "--f-fg2", "--f-rule", "--f-inv"];

export function ToneEffects() {
  useEffect(() => {
    const layer = document.querySelector<HTMLElement>(".f-page");
    const sections = SECTION_IDS.map((id) => document.getElementById(id));
    if (!layer || sections.some((el) => !el)) return;

    const root = document.documentElement;
    const body = document.body;
    root.classList.add("motion-live");

    const isPhone = () => window.innerWidth <= 809.98;
    const absTop = (el: HTMLElement | null) =>
      el ? el.getBoundingClientRect().top + window.scrollY : 0;

    let ranges: [number, number][] = [];
    let solidThreshold = Infinity;
    let lastKey = "";

    const measure = () => {
      const vh = window.innerHeight;
      const maxScroll = Math.max(0, root.scrollHeight - vh);
      const band = vh * (isPhone() ? PHONE.band : DESKTOP.band);

      ranges = sections.map((el) => {
        const center = absTop(el) - vh * DESKTOP.centre;
        let start = center - band / 2;
        let end = center + band / 2;
        if (end > maxScroll) {
          start -= end - maxScroll;
          end = maxScroll;
        }
        return [start, end];
      });
      solidThreshold = ranges[0][0] - 1;
    };

    const update = (scrollY: number) => {
      let k = 0;
      let p = 0;
      for (; k < ranges.length; k++) {
        const [start, end] = ranges[k];
        if (scrollY < start) break;
        if (scrollY < end) {
          p = (scrollY - start) / Math.max(1, end - start);
          break;
        }
      }

      const from = PALETTE[TONE_SEQUENCE[Math.min(k, TONE_SEQUENCE.length - 1)]];
      const to = PALETTE[TONE_SEQUENCE[Math.min(k + 1, TONE_SEQUENCE.length - 1)]];

      const eased = isPhone()
        ? easeCosine(clamp01((p - PHONE.pace) / (1 - 2 * PHONE.pace)))
        : easeCosine(smoothstep(clamp01((p - DESKTOP.pace) / (1 - 2 * DESKTOP.pace))));

      const bgL: RGB = [
        from.bgL[0] + (to.bgL[0] - from.bgL[0]) * eased,
        from.bgL[1] + (to.bgL[1] - from.bgL[1]) * eased,
        from.bgL[2] + (to.bgL[2] - from.bgL[2]) * eased,
      ];
      const bg = linearToRgb(bgL);

      const pick = contrastRatio(to.fg, bg) > contrastRatio(from.fg, bg) ? to : from;
      const fg = pick.fg;
      let a2 =
        from.fg[0] === to.fg[0] && from.fg[1] === to.fg[1] && from.fg[2] === to.fg[2]
          ? from.a2 + (to.a2 - from.a2) * eased
          : pick.a2;

      while (a2 < 1 && contrastRatio(blendRgb(fg, bg, a2), bg) < DESKTOP.aa) {
        a2 = Math.min(1, a2 + 0.01);
      }

      const rule = from.rule + (to.rule - from.rule) * eased;

      root.classList.toggle("f-solid", scrollY >= solidThreshold);
      const vis = k === 0 && p === 0 ? "hidden" : "visible";
      if (layer.style.visibility !== vis) layer.style.visibility = vis;

      const key = `${bg.join()}|${fg.join()}|${a2.toFixed(3)}|${rule.toFixed(3)}`;
      if (key === lastKey) return;
      lastKey = key;

      body.style.setProperty("--f-bg", toCssRgb(bg));
      body.style.setProperty("--f-fg", toCssRgb(fg));
      body.style.setProperty("--f-fg2", toCssRgb(fg, a2));
      body.style.setProperty("--f-rule", toCssRgb(fg, rule));
      body.style.setProperty("--f-inv", (1 - (fg[0] - 15) / 240).toFixed(3));
    };

    measure();
    update(window.scrollY);

    const st = ScrollTrigger.create({
      id: "f-tone",
      start: 0,
      end: "max",
      onUpdate: (self) => update(self.scroll()),
      onRefresh: () => {
        measure();
        lastKey = "";
        update(window.scrollY);
      },
    });

    const onResize = () => {
      measure();
      lastKey = "";
      update(window.scrollY);
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      st.kill();
      window.removeEventListener("resize", onResize);
      layer.style.removeProperty("visibility");
      root.classList.remove("motion-live", "f-solid");
      for (const prop of TONE_PROPS) body.style.removeProperty(prop);
    };
  }, []);

  return null;
}
