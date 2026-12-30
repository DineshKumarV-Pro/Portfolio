"use client";

import { gsap } from "@/animations/gsap/config";
import { CustomEase } from "@/animations/gsap/custom-ease";
import type { ProjectTheme } from "@/data/pages/work/work-detail-data";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

interface WorkDetailEffectsProps {
  slug: string;
  theme: ProjectTheme;
  prevHref: string | null;
  prevLabel: string;
  nextHref: string | null;
  isLast: boolean;
}

const PARENT_ORIGIN_KEY = "Dinesh_work_origin";
const HANDOFF_DIR_KEY = "Dinesh_work_handoff";

/**
 * Exact constants extracted verbatim from Dinesh Kumar's original production
 * bundles (d14afb1aa28b1a82-1od7dwny6bffh.js & 5fdf28c9844e15a0-3lv0d3flagadn.js).
 */
const GEO = {
  phoneAt: 768,
  wideAt: 1536,
  inset: [16, 24, 64] as const,
  bar: { desk: 80, phone: 64 },
  endStep: 24,
  endStepPhone: 16,
  teaserOffset: 40,
};

const THEME_BAND = {
  at: 2,
  band: 0.6,
  pace: 0.14,
  phoneBand: 0.85,
  phonePace: 0.06,
};

const BREATHE = {
  full: 0.5,
  top: 0.2,
  ease: "pj-out",
};

const TEASER_IN = {
  duration: 0.5,
  from: 0.9,
};

const HANDOFF = {
  duration: 0.7,
  ease: "pj-glide",
  out: 0.3,
  outEase: "pj-in",
  drop: 100,
};

const EDGE = {
  down: 80,
  up: 160,
  cap: 50,
  stiffness: 1500,
  damping: 200,
  reset: 140,
  arm: 1000,
  dwell: 90,
};

const TOUCH = {
  reach: 0.24,
  min: 120,
  max: 200,
  flick: 1,
  flickFrom: 0.25,
  window: 100,
  over: 1.1,
};

const PULL = {
  downY: 100,
  downScale: 0.05,
  downFade: 0.9,
  upY: 120,
  pillY: 20,
};

const REVEAL = {
  masked: { yPercent: 105, duration: 0.7, stagger: 0.035, ease: "power2.out" },
  lines: { yPercent: 105, duration: 1.0, ease: "power3.out" },
  rise: { y: 24, duration: 0.9, stagger: 0.08, ease: "expo.out" },
  fig: { yPercent: 8, scale: 1.08, duration: 1.2, ease: "expo.out" },
};

const RING_CIRCUMFERENCE = 2 * Math.PI * 10; // matches r="10" on .ov-pull__ring

type Vec3 = [number, number, number];

let easesRegistered = false;
function ensureProjectEases() {
  if (easesRegistered) return;
  easesRegistered = true;
  // Exact cubic-bezier curves from 5fdf28c9844e15a0-3lv0d3flagadn.js
  CustomEase.create("pj-out", "0.33, 1, 0.68, 1");
  CustomEase.create("pj-in", "0.32, 0, 0.67, 0");
  CustomEase.create("pj-glide", "0.81, 0.03, 0.06, 1");
}

/**
 * Exact OKLab <-> sRGB + WCAG contrast math from Dinesh Kumar module 17811
 * (d14afb1aa28b1a82-1od7dwny6bffh.js).
 */
function parseOklchToOklab(str: string): Vec3 {
  const m = str.match(
    /oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:\s*\/[^)]*)?\)/i
  );
  if (!m) return [0.5, 0, 0];
  const L = m[2] === "%" ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
  const C = parseFloat(m[3]);
  const hRad = (parseFloat(m[4]) * Math.PI) / 180;
  return [L, C * Math.cos(hRad), C * Math.sin(hRad)];
}

function oklabToSrgb255([L, a, b]: Vec3): Vec3 {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const toByte = (v: number) => {
    const gamma = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
    return Math.round(255 * Math.min(1, Math.max(0, gamma)));
  };
  return [
    toByte(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    toByte(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    toByte(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

function oklabToOklchCss([L, a, b]: Vec3): string {
  const C = Math.hypot(a, b);
  const H = C < 1e-6 ? 0 : ((180 * Math.atan2(b, a)) / Math.PI + 360) % 360;
  return `oklch(${(100 * L).toFixed(3)}% ${C.toFixed(5)} ${H.toFixed(2)})`;
}

function relLuminance(rgb: Vec3): number {
  const lin = rgb.map((ch) => {
    const c = ch / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function wcagContrast(a: Vec3, b: Vec3): number {
  const l1 = relLuminance(a);
  const l2 = relLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));
const clamp01 = (v: number) => clamp(v, 0, 1);
const sineInOut = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

function interpolateTheme(
  aBgLab: Vec3,
  bBgLab: Vec3,
  aFgRgb: Vec3,
  bFgRgb: Vec3,
  theme: ProjectTheme,
  y: number,
  vh: number,
  limit: number,
  isPhone: boolean,
  reduced: boolean
): { bg: string; fg: string } {
  const band = (isPhone ? THEME_BAND.phoneBand : THEME_BAND.band) * vh;
  const pace = isPhone ? THEME_BAND.phonePace : THEME_BAND.pace;
  let start = THEME_BAND.at * vh;
  if (limit > 0 && start + band > limit) start = Math.max(0, limit - band);
  const raw = band > 0 ? clamp01((y - start) / band) : 0;

  let t: number;
  if (reduced) {
    t = raw >= 0.5 ? 1 : 0;
  } else {
    const paced = clamp01((raw - pace) / (1 - 2 * pace));
    t = isPhone
      ? sineInOut(paced)
      : sineInOut(paced * paced * (3 - 2 * paced));
  }

  if (t <= 0.0005) return { bg: theme.a.bg, fg: theme.a.fg };
  if (t >= 0.9995) return { bg: theme.b.bg, fg: theme.b.fg };

  const lab: Vec3 = [
    aBgLab[0] + (bBgLab[0] - aBgLab[0]) * t,
    aBgLab[1] + (bBgLab[1] - aBgLab[1]) * t,
    aBgLab[2] + (bBgLab[2] - aBgLab[2]) * t,
  ];
  const rgb = oklabToSrgb255(lab);
  const fg =
    wcagContrast(bFgRgb, rgb) > wcagContrast(aFgRgb, rgb)
      ? theme.b.fg
      : theme.a.fg;
  return { bg: oklabToOklchCss(lab), fg };
}

interface SpringState {
  target: number;
  value: number;
  vel: number;
}

const createSpring = (): SpringState => ({ target: 0, value: 0, vel: 0 });

/**
 * Exact sub-stepped spring-damper solver from Dinesh Kumar's original `eQ()`.
 */
function stepSpring(state: SpringState, dtSec: number) {
  const steps = Math.max(1, Math.ceil(dtSec / 0.002));
  const h = dtSec / steps;
  for (let i = 0; i < steps; i++) {
    const accel =
      EDGE.stiffness * (state.target - state.value) - EDGE.damping * state.vel;
    state.vel += accel * h;
    state.value += state.vel * h;
  }
  if (
    state.target === 0 &&
    Math.abs(state.value) < 0.01 &&
    Math.abs(state.vel) < 0.01
  ) {
    state.value = 0;
    state.vel = 0;
  }
}

function computeGeometry(clientWidth: number, innerWidth: number) {
  const vw = clientWidth || innerWidth || 1280;
  const inset =
    vw <= GEO.phoneAt
      ? GEO.inset[0]
      : vw <= GEO.wideAt
        ? GEO.inset[1]
        : GEO.inset[2];
  const bar = innerWidth <= 809.98 ? GEO.bar.phone : GEO.bar.desk;
  const step = vw <= GEO.phoneAt ? GEO.endStepPhone : GEO.endStep;
  const T = 1 - (2 * inset) / vw;
  const S = (vw - 2 * (inset + step)) / (vw - 2 * inset);
  return { vw, inset, bar, step, T, S };
}

function getParentHref(): string {
  if (typeof window === "undefined") return "/work";
  try {
    const stored = window.sessionStorage.getItem(PARENT_ORIGIN_KEY);
    if (stored === "/" || stored === "/work") return stored;
  } catch {
    // Ignore storage errors
  }
  return "/work";
}

function consumeHandoffDir(): "teaser" | "above" | null {
  try {
    const val = window.sessionStorage.getItem(HANDOFF_DIR_KEY);
    window.sessionStorage.removeItem(HANDOFF_DIR_KEY);
    if (val === "teaser" || val === "above") return val;
  } catch {
    // Ignore storage errors
  }
  return null;
}

/**
 * Reconstructed Dinesh Kumar sequential full-screen case study engine:
 * - Three-zone breathe framing (`top` inset card -> `full` edge-to-edge -> `end` smoothstep teaser scrub)
 * - Exact OKLab perceptual Theme A -> Theme B interpolation (`at: 2vh`, `band: 0.6/0.85vh`, `pace: 0.14/0.06`)
 * - Exact module-41116 entrance & scroll reveal animations (`masked`, `lines`, `rise`, `fig`)
 * - Sub-stepped spring-damper edge pull (`stiffness: 1500, damping: 200`, `down: 80, up: 160, cap: 50, reset: 140, arm: 1000`)
 * - Touch flick velocity commit (`reach: 0.24, min: 120, max: 200, flick: 1, flickFrom: 0.25, window: 100, over: 1.1`)
 * - `pj-glide` / `pj-in` directional handoff between projects and automatic closing on HiProMine (07/07)
 */
export function WorkDetailEffects({
  slug,
  theme,
  prevHref,
  prevLabel,
  nextHref,
  isLast,
}: WorkDetailEffectsProps) {
  const router = useRouter();
  const committedRef = useRef(false);

  useEffect(() => {
    ensureProjectEases();

    const scroller = document.querySelector<HTMLElement>(".pj-case");
    const pjRoot = document.querySelector<HTMLElement>(".pj-case .pj");
    const wrap = document.querySelector<HTMLElement>(".pj-case .pj-wrap");
    const sheet = document.querySelector<HTMLElement>(".pj-case .pj-sheet");
    const teaser = document.querySelector<HTMLElement>(".pj-case .pj-teaser");
    const tcard = document.querySelector<HTMLElement>(
      ".pj-case .pj-teaser__card"
    );
    const pullPill = document.querySelector<HTMLElement>(".pj-case .ov-pull");
    const pullRing = document.querySelector<SVGCircleElement>(
      ".pj-case .ov-pull__ring"
    );
    const pullText = document.querySelector<HTMLElement>(
      ".pj-case .ov-pull__text"
    );
    const bar = document.querySelector<HTMLElement>(".pj-case .ov-bar");

    if (!scroller || !pjRoot || !wrap || !sheet || !teaser) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Remember entry origin (/ or /work) so HiProMine returns cleanly to where user started
    try {
      if (document.referrer) {
        const refUrl = new URL(document.referrer);
        if (refUrl.origin === window.location.origin) {
          if (refUrl.pathname === "/") {
            window.sessionStorage.setItem(PARENT_ORIGIN_KEY, "/");
          } else if (refUrl.pathname === "/work") {
            window.sessionStorage.setItem(PARENT_ORIGIN_KEY, "/work");
          }
        }
      }
    } catch {
      // Ignore referrer parse errors
    }

    const parentHref = getParentHref();
    if (pullText) pullText.textContent = prevLabel;

    // Lock body scrolling while full-screen case study is mounted
    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    scroller.scrollTop = 0;
    committedRef.current = false;

    const breatheTargets = tcard ? [wrap, sheet, tcard] : [wrap, sheet];
    gsap.set(breatheTargets, { clearProps: "transform,opacity" });
    gsap.set(pjRoot, { clearProps: "transform,opacity" });
    gsap.set(teaser, { clearProps: "transform,opacity" });
    if (pullPill) {
      gsap.set(pullPill, { autoAlpha: 0, y: 0 });
      pullPill.classList.remove("is-on");
    }
    if (pullRing) {
      pullRing.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    }
    if (bar) {
      gsap.set(bar, { autoAlpha: 1 });
    }

    // Precompute OKLab / sRGB vectors for exact perceptual interpolation
    const aBgLab = parseOklchToOklab(theme.a.bg);
    const bBgLab = parseOklchToOklab(theme.b.bg);
    const aFgRgb = oklabToSrgb255(parseOklchToOklab(theme.a.fg));
    const bFgRgb = oklabToSrgb255(parseOklchToOklab(theme.b.fg));

    let lastBgCss = "";
    let lastFgCss = "";
    scroller.style.setProperty("--pj-b-bg", theme.b.bg);
    scroller.style.setProperty("--pj-b-fg", theme.b.fg);

    const applyInterpolatedTheme = (y: number, vh: number, limit: number) => {
      const isPhone = window.innerWidth <= 809.98;
      const { bg, fg } = interpolateTheme(
        aBgLab,
        bBgLab,
        aFgRgb,
        bFgRgb,
        theme,
        y,
        vh,
        limit,
        isPhone,
        reducedMotion
      );
      if (bg !== lastBgCss) {
        lastBgCss = bg;
        scroller.style.setProperty("--pj-bg", bg);
      }
      if (fg !== lastFgCss) {
        lastFgCss = fg;
        scroller.style.setProperty("--pj-fg", fg);
      }
    };

    // Geometry & Three-Zone Breathe State
    let geo = computeGeometry(scroller.clientWidth, window.innerWidth);
    let breatheMode: "top" | "full" | null = null;
    let originY = 0;
    let sheetScaleCurrent = 1;
    let endProgress = 0;
    let isHandingOff = false;

    const setBarInset = (px: number) => {
      scroller.style.setProperty("--pj-bar-inset", `${px.toFixed(2)}px`);
    };
    setBarInset(geo.inset);

    const setWrapOrigin = (nextOriginY: number) => {
      if (Math.abs(nextOriginY - originY) < 0.5) return;
      const currentScale = Number(gsap.getProperty(wrap, "scale")) || 1;
      const currentY = Number(gsap.getProperty(wrap, "y")) || 0;
      gsap.set(wrap, {
        transformOrigin: `50% ${nextOriginY}px`,
        y: currentY + (1 - currentScale) * (originY - nextOriginY),
      });
      originY = nextOriginY;
    };

    const getScrollMetrics = () => {
      const target = scroller.scrollTop;
      const limit = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      const teaserH = teaser.offsetHeight || 220;
      return { target, limit, teaserH };
    };

    const computeEndProgress = (
      target: number,
      limit: number,
      teaserH: number
    ) => {
      const start = limit - teaserH;
      return limit > start && teaserH > 0
        ? clamp01((target - start) / teaserH)
        : 0;
    };

    const applyEndScrub = (rawP: number) => {
      const p = clamp01(rawP);
      const smooth = p * p * (3 - 2 * p);
      const wrapScale = 1 + (geo.T - 1) * smooth;
      const sScale = 1 + (geo.S - 1) * smooth;
      endProgress = rawP;
      sheetScaleCurrent = sScale;

      gsap.set(wrap, { scale: wrapScale, y: 0 });
      gsap.set(sheet, { scale: sScale, transformOrigin: "50% 100%" });
      setBarInset(geo.inset + geo.step * smooth);

      if (tcard) {
        gsap.set(tcard, {
          opacity: smooth,
          scale: TEASER_IN.from + (1 - TEASER_IN.from) * smooth,
          y: GEO.teaserOffset / wrapScale - GEO.teaserOffset,
        });
      }
    };

    const updateBreathe = (immediate = false) => {
      if (reducedMotion || isHandingOff) return;
      const { target, limit, teaserH } = getScrollMetrics();
      const zone: "top" | "full" = target <= 0.5 ? "top" : "full";
      const inEndZone = target >= limit - teaserH + 1;

      if (zone !== breatheMode || immediate) {
        const snap = immediate || breatheMode === null;
        breatheMode = zone;
        gsap.killTweensOf(breatheTargets);

        if (zone === "full" && snap && inEndZone) {
          setWrapOrigin(wrap.offsetHeight);
          applyEndScrub(computeEndProgress(target, limit, teaserH));
          return;
        }

        endProgress = 0;
        sheetScaleCurrent = 1;
        setBarInset(geo.inset);
        setWrapOrigin(limit > 0 && target / limit > 0.5 ? wrap.offsetHeight : 0);

        const dur = BREATHE[zone];
        const tween = (el: Element, vars: gsap.TweenVars) =>
          snap
            ? gsap.set(el, vars)
            : gsap.to(el, { ...vars, duration: dur, ease: BREATHE.ease });

        tween(
          wrap,
          zone === "top" ? { scale: geo.T, y: geo.bar } : { scale: 1, y: 0 }
        );
        tween(sheet, { scale: 1, transformOrigin: "50% 100%" });

        if (tcard) {
          const cardVars = { opacity: 0, scale: TEASER_IN.from, y: 0 };
          if (snap) {
            gsap.set(tcard, cardVars);
          } else {
            gsap.to(tcard, {
              ...cardVars,
              duration: TEASER_IN.duration,
              ease: BREATHE.ease,
              overwrite: true,
            });
          }
        }
      }

      if (inEndZone) {
        const rawP = computeEndProgress(target, limit, teaserH);
        if (rawP > 0) {
          if (endProgress <= 0) {
            gsap.killTweensOf(breatheTargets);
            setWrapOrigin(wrap.offsetHeight);
          }
          applyEndScrub(rawP);
        }
      } else if (endProgress > 0) {
        endProgress = 0;
        setBarInset(geo.inset);
        if (breatheMode === "full") applyEndScrub(0);
      }
    };

    // Scroll parallax on story images + OKLab theme interpolation
    const parImgs = reducedMotion
      ? []
      : Array.from(scroller.querySelectorAll<HTMLImageElement>(".pj__par img"));

    const updateParallaxAndTheme = () => {
      const y = scroller.scrollTop;
      const vh = scroller.clientHeight || window.innerHeight;
      const limit = Math.max(0, scroller.scrollHeight - vh);
      applyInterpolatedTheme(y, vh, limit);

      for (const img of parImgs) {
        const frame = img.parentElement;
        if (!frame) continue;
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const p = clamp((rect.top + rect.height / 2) / vh - 0.5, -1, 1);
        img.style.transform = `translate3d(0, ${(p * 5).toFixed(2)}%, 0)`;
      }
    };

    // Initial hero entrance & scroll-triggered story reveals (module 41116)
    const revealTweens: gsap.core.Tween[] = [];
    let revealObserver: IntersectionObserver | null = null;

    if (!reducedMotion) {
      const heroMasked = Array.from(
        scroller.querySelectorAll<HTMLElement>(".pj__info .mask > .up")
      );
      if (heroMasked.length > 0) {
        revealTweens.push(
          gsap.fromTo(
            heroMasked,
            { yPercent: REVEAL.masked.yPercent },
            {
              yPercent: 0,
              duration: REVEAL.masked.duration,
              stagger: REVEAL.masked.stagger,
              ease: REVEAL.masked.ease,
              delay: 0.08,
              clearProps: "transform",
            }
          )
        );
      }

      const heroDesc = scroller.querySelector<HTMLElement>(".pj__desc");
      if (heroDesc) {
        revealTweens.push(
          gsap.fromTo(
            heroDesc,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: "power2.out",
              delay: 0.18,
              clearProps: "transform,opacity",
            }
          )
        );
      }

      const revealEls = Array.from(
        scroller.querySelectorAll<HTMLElement>(
          ".pj-story .pj-st, .pj-story .pj-st-pair, .pj-story .pj-st-trio, .pj-story > .pj__fig, .pj-end"
        )
      );

      const revealGroup = (el: HTMLElement) => {
        const lines = Array.from(el.querySelectorAll<HTMLElement>(".mask > .up"));
        if (lines.length > 0) {
          revealTweens.push(
            gsap.to(lines, {
              yPercent: 0,
              duration: REVEAL.lines.duration,
              ease: REVEAL.lines.ease,
              stagger: 0.06,
              clearProps: "transform",
            })
          );
        }
        const rises = Array.from(
          el.querySelectorAll<HTMLElement>(
            ".pj-st__label, .pj-st__p, .pj-st__list > .pj-rise, .pj-end__go"
          )
        );
        if (rises.length > 0) {
          revealTweens.push(
            gsap.to(rises, {
              y: 0,
              opacity: 1,
              duration: REVEAL.rise.duration,
              ease: REVEAL.rise.ease,
              stagger: REVEAL.rise.stagger,
              clearProps: "transform,opacity",
            })
          );
        }
        const figs = Array.from(el.querySelectorAll<HTMLElement>(".pj__par"));
        if (figs.length > 0) {
          revealTweens.push(
            gsap.to(figs, {
              yPercent: 0,
              scale: 1,
              opacity: 1,
              duration: REVEAL.fig.duration,
              ease: REVEAL.fig.ease,
              stagger: 0.08,
              clearProps: "transform,opacity",
            })
          );
        }
      };

      // Prime off-screen elements; reveal anything already in viewport right away
      const vh = scroller.clientHeight || window.innerHeight;
      for (const el of revealEls) {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.95) continue;
        const lines = el.querySelectorAll<HTMLElement>(".mask > .up");
        const rises = el.querySelectorAll<HTMLElement>(
          ".pj-st__label, .pj-st__p, .pj-st__list > .pj-rise, .pj-end__go"
        );
        const figs = el.querySelectorAll<HTMLElement>(".pj__par");
        if (lines.length) gsap.set(lines, { yPercent: REVEAL.lines.yPercent });
        if (rises.length) gsap.set(rises, { y: REVEAL.rise.y, opacity: 0 });
        if (figs.length)
          gsap.set(figs, {
            yPercent: REVEAL.fig.yPercent,
            scale: REVEAL.fig.scale,
            opacity: 0.85,
          });
      }

      if ("IntersectionObserver" in window) {
        revealObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              const el = entry.target as HTMLElement;
              revealGroup(el);
              revealObserver?.unobserve(el);
            }
          },
          { root: scroller, threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
        );
        for (const el of revealEls) {
          const rect = el.getBoundingClientRect();
          if (rect.top >= vh * 0.95) {
            revealObserver.observe(el);
          }
        }
      }
    }

    // Initial breathe & optional directional handoff entrance
    const arrivalDir = consumeHandoffDir();
    if (reducedMotion) {
      if (tcard) gsap.set(tcard, { opacity: 1, scale: 1, y: 0 });
    } else {
      updateBreathe(true);
      if (arrivalDir) {
        const startY =
          arrivalDir === "above" ? -window.innerHeight : window.innerHeight;
        isHandingOff = true;
        gsap.fromTo(
          pjRoot,
          { y: startY },
          {
            y: 0,
            duration: HANDOFF.duration,
            ease: HANDOFF.ease,
            onComplete: () => {
              isHandingOff = false;
              updateBreathe(true);
            },
          }
        );
      }
    }
    updateParallaxAndTheme();

    // Scroll handler (rAF throttled)
    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        if (!isHandingOff) {
          updateBreathe(false);
        }
        updateParallaxAndTheme();
      });
    };

    const onResize = () => {
      geo = computeGeometry(scroller.clientWidth, window.innerWidth);
      if (!isHandingOff) {
        updateBreathe(true);
      }
      updateParallaxAndTheme();
    };

    // Commit transition (exact pj-out / pj-in / pj-glide handoff)
    const commitEdge = (dir: "down" | "up") => {
      if (committedRef.current) return;
      committedRef.current = true;
      isHandingOff = true;
      window.clearTimeout(wheelResetTimer);

      const goingToNext = dir === "down" && !isLast && Boolean(nextHref);
      const goingToPrev = dir === "up" && Boolean(prevHref);
      const targetHref =
        dir === "down"
          ? isLast
            ? parentHref
            : (nextHref ?? parentHref)
          : (prevHref ?? parentHref);

      try {
        if (goingToNext) {
          window.sessionStorage.setItem(HANDOFF_DIR_KEY, "teaser");
        } else if (goingToPrev) {
          window.sessionStorage.setItem(HANDOFF_DIR_KEY, "above");
        } else {
          window.sessionStorage.removeItem(HANDOFF_DIR_KEY);
        }
      } catch {
        // Ignore storage errors
      }

      const navigate = () => router.push(targetHref);

      if (reducedMotion) {
        gsap.to(pjRoot, { opacity: 0, duration: 0.2, onComplete: navigate });
        return;
      }

      gsap.to(pjRoot, {
        y: `+=${HANDOFF.drop}`,
        opacity: 0,
        duration: HANDOFF.out,
        ease: HANDOFF.outEase,
        onComplete: navigate,
      });
    };

    // Spring-damper edge-pull controller (verbatim from original bundle + edge dwell guard)
    const springDown = createSpring();
    const springUp = createSpring();
    let prevPd = -1;
    let prevPu = -1;
    let barHidden = false;
    let wheelResetTimer = 0;
    let bottomArrivedAt = 0;
    let topArrivedAt = 0;
    const born = performance.now();

    const resetTargets = () => {
      springDown.target = 0;
      springUp.target = 0;
    };

    const isArmed = () =>
      !committedRef.current &&
      !isHandingOff &&
      performance.now() - born > EDGE.arm;

    const isAtBottom = () => {
      const limit = scroller.scrollHeight - scroller.clientHeight;
      const at = limit > 0 && scroller.scrollTop >= limit - 1.5;
      if (at) {
        if (!bottomArrivedAt) bottomArrivedAt = performance.now();
      } else {
        bottomArrivedAt = 0;
      }
      return at;
    };

    const isAtTop = () => {
      const at = scroller.scrollTop <= 1.5;
      if (at) {
        if (!topArrivedAt) topArrivedAt = performance.now();
      } else {
        topArrivedAt = 0;
      }
      return at;
    };

    const canPullBottom = () =>
      isAtBottom() && performance.now() - bottomArrivedAt >= EDGE.dwell;

    const canPullTop = () =>
      isAtTop() && performance.now() - topArrivedAt >= EDGE.dwell;

    const onTick = (_time: number, deltaMs: number) => {
      if (committedRef.current || isHandingOff) return;
      const dt = Math.min(deltaMs || 16.67, 64) / 1000;
      stepSpring(springDown, dt);
      stepSpring(springUp, dt);

      const pd = clamp01(springDown.value / EDGE.down);
      const pu = clamp01(springUp.value / EDGE.up);

      if (Math.abs(pd - prevPd) > 1e-4) {
        prevPd = pd;
        if (reducedMotion) {
          gsap.set(sheet, { opacity: 1 - PULL.downFade * pd });
        } else {
          gsap.set(sheet, {
            y: -PULL.downY * pd,
            scale: sheetScaleCurrent * (1 - PULL.downScale * pd),
            opacity: 1 - PULL.downFade * pd,
            transformOrigin: "50% 100%",
          });
          gsap.set(teaser, { y: -PULL.downY * pd });
        }
      }

      if (Math.abs(pu - prevPu) > 1e-4) {
        prevPu = pu;
        gsap.set(
          pjRoot,
          reducedMotion
            ? { opacity: 1 - pu }
            : {
                y: PULL.upY * pu,
                scale: 1 - 0.02 * pu,
                opacity: 1 - pu,
                transformOrigin: "50% 0%",
              }
        );
        if (pullPill) {
          gsap.set(pullPill, {
            autoAlpha: clamp01(6 * pu),
            y: reducedMotion ? 0 : PULL.pillY * pu,
          });
          pullPill.classList.toggle("is-on", pu > 0.01);
        }
        if (pullRing) {
          pullRing.style.strokeDashoffset = (
            RING_CIRCUMFERENCE *
            (1 - pu)
          ).toFixed(2);
        }
        const shouldHideBar = pu > 0.01;
        if (shouldHideBar !== barHidden && bar) {
          barHidden = shouldHideBar;
          gsap.to(bar, {
            autoAlpha: shouldHideBar ? 0 : 1,
            duration: 0.2,
            overwrite: true,
          });
        }
      }

      if (springDown.value >= EDGE.down) {
        commitEdge("down");
      } else if (springUp.value >= EDGE.up) {
        commitEdge("up");
      }
    };

    gsap.ticker.add(onTick);

    const onWheel = (e: WheelEvent) => {
      if (!isArmed()) return;
      const dy =
        e.deltaY *
        (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
      const capped = clamp(dy, -EDGE.cap, EDGE.cap);
      springDown.target =
        canPullBottom() && capped > 0
          ? Math.max(0, springDown.value + capped)
          : isAtBottom()
            ? Math.max(0, springDown.value + Math.min(0, capped))
            : 0;
      springUp.target =
        canPullTop() && capped < 0
          ? Math.max(0, springUp.value - capped)
          : isAtTop()
            ? Math.max(0, springUp.value - Math.max(0, capped))
            : 0;
      window.clearTimeout(wheelResetTimer);
      wheelResetTimer = window.setTimeout(resetTargets, EDGE.reset);
    };

    // Touch pull & flick velocity detection (verbatim from original bundle)
    let touchY: number | null = null;
    let touchReachPx = TOUCH.max;
    let touchAccum = { down: 0, up: 0 };
    let touchSamples: Array<{ t: number; down: number; up: number }> = [];

    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches.length === 1 ? e.touches[0].clientY : null;
      touchReachPx = clamp(
        window.innerHeight * TOUCH.reach,
        TOUCH.min,
        TOUCH.max
      );
      touchAccum = { down: 0, up: 0 };
      touchSamples = [];
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null || e.touches.length !== 1 || !isArmed()) return;
      const y = e.touches[0].clientY;
      const dy = y - touchY;
      touchY = y;
      const t = e.timeStamp;

      touchAccum = {
        down: isAtBottom() ? Math.max(0, touchAccum.down - dy) : 0,
        up: isAtTop() ? Math.max(0, touchAccum.up + dy) : 0,
      };
      springDown.target =
        EDGE.down * Math.min(1, touchAccum.down / touchReachPx);
      springUp.target = EDGE.up * Math.min(1, touchAccum.up / touchReachPx);
      touchSamples.push({ t, ...touchAccum });
      while (
        touchSamples.length > 2 &&
        t - touchSamples[0].t > TOUCH.window
      ) {
        touchSamples.shift();
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      touchY = null;
      const last = touchSamples[touchSamples.length - 1];
      const first = touchSamples[0];
      const dir: "up" | "down" | null =
        springUp.target > 0
          ? "up"
          : springDown.target > 0
            ? "down"
            : null;
      touchSamples = [];
      touchAccum = { down: 0, up: 0 };
      if (!dir || !last || !first) {
        resetTargets();
        return;
      }
      const sp = dir === "up" ? springUp : springDown;
      const threshold = dir === "up" ? EDGE.up : EDGE.down;
      const dt = last.t - first.t;
      const velocity =
        dt > 0 && e.timeStamp - last.t < TOUCH.window
          ? (last[dir] - first[dir]) / dt
          : 0;
      const progress = sp.target / threshold;
      if (
        progress < 1 &&
        !(velocity >= TOUCH.flick && progress >= TOUCH.flickFrom)
      ) {
        resetTargets();
        return;
      }
      sp.target = threshold * TOUCH.over;
      sp.vel = Math.max(sp.vel, (1000 * velocity * threshold) / touchReachPx);
    };

    const onTouchCancel = () => {
      touchY = null;
      touchAccum = { down: 0, up: 0 };
      touchSamples = [];
      resetTargets();
    };

    const onPullClick = () => commitEdge("up");
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        commitEdge("up");
      }
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    scroller.addEventListener("wheel", onWheel, { passive: true });
    scroller.addEventListener("touchstart", onTouchStart, { passive: true });
    scroller.addEventListener("touchmove", onTouchMove, { passive: true });
    scroller.addEventListener("touchend", onTouchEnd, { passive: true });
    scroller.addEventListener("touchcancel", onTouchCancel, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    pullPill?.addEventListener("click", onPullClick);

    return () => {
      window.clearTimeout(wheelResetTimer);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      revealObserver?.disconnect();
      for (const tw of revealTweens) tw.kill();
      gsap.ticker.remove(onTick);
      scroller.removeEventListener("scroll", onScroll);
      scroller.removeEventListener("wheel", onWheel);
      scroller.removeEventListener("touchstart", onTouchStart);
      scroller.removeEventListener("touchmove", onTouchMove);
      scroller.removeEventListener("touchend", onTouchEnd);
      scroller.removeEventListener("touchcancel", onTouchCancel);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
      pullPill?.removeEventListener("click", onPullClick);
      gsap.killTweensOf(
        [...breatheTargets, pjRoot, teaser, pullPill, bar].filter(Boolean)
      );
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [slug, theme, prevHref, prevLabel, nextHref, isLast, router]);

  return null;
}
