"use client";

import { gsap } from "@/animations/gsap/config";
import { CustomEase } from "@/animations/gsap/custom-ease";
import type { ArticleTheme } from "@/data/pages/insights/insights-detail-data";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface InsightsDetailEffectsProps {
  slug: string;
  theme: ArticleTheme;
  prevHref: string | null;
  nextHref: string | null;
}

const HANDOFF_DIR_KEY = "Dinesh_article_handoff";

const THEME_BAND = {
  at: 2,
  band: 0.6,
  pace: 0.14,
  phoneBand: 0.85,
  phonePace: 0.06,
};

const EDGE = {
  down: 180,
  up: 220,
  cap: 44,
  stiffness: 1500,
  damping: 200,
  arm: 1000,
};

const RING_CIRCUMFERENCE = 2 * Math.PI * 10;

type Vec3 = [number, number, number];

let easesRegistered = false;
function ensureEases() {
  if (easesRegistered) return;
  easesRegistered = true;
  CustomEase.create("pj-out", "0.33, 1, 0.68, 1");
  CustomEase.create("pj-in", "0.32, 0, 0.67, 0");
  CustomEase.create("pj-glide", "0.81, 0.03, 0.06, 1");
}

function parseOklchToOklab(str: string): Vec3 {
  const m = str.match(
    /oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:\s*\/[^)]*)?\)/i
  );
  if (!m) return [0.5, 0, 0];
  const L = m[2] === "%" ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
  const C = parseFloat(m[3]);
  const h = (parseFloat(m[4]) * Math.PI) / 180;
  return [L, C * Math.cos(h), C * Math.sin(h)];
}

function oklabToOklchCss(lab: Vec3): string {
  const [L, a, b] = lab;
  const C = Math.sqrt(a * a + b * b);
  const h = ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
  return `oklch(${(L * 100).toFixed(3)}% ${C.toFixed(5)} ${h.toFixed(2)})`;
}

function oklabToLinearRgb(lab: Vec3): Vec3 {
  const [L, a, b] = lab;
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

function luminance(rgb: Vec3): number {
  const cl = (v: number) => Math.max(0, Math.min(1, v));
  return 0.2126 * cl(rgb[0]) + 0.7152 * cl(rgb[1]) + 0.0722 * cl(rgb[2]);
}

function contrast(a: number, b: number): number {
  const hi = Math.max(a, b);
  const lo = Math.min(a, b);
  return (hi + 0.05) / (lo + 0.05);
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeCos = (v: number) => -(Math.cos(Math.PI * v) - 1) / 2;

export function InsightsDetailEffects({
  slug,
  theme,
  prevHref,
  nextHref,
}: InsightsDetailEffectsProps) {
  const router = useRouter();

  useEffect(() => {
    ensureEases();
    const scroller = document.querySelector<HTMLElement>(".pa-case");
    const rootPa = scroller?.querySelector<HTMLElement>(".pa");
    const wrap = scroller?.querySelector<HTMLElement>(".pj-wrap");
    const sheet = scroller?.querySelector<HTMLElement>(".pj-sheet");
    const pullPill = scroller?.querySelector<HTMLElement>(".ov-pull");
    const pullRing = scroller?.querySelector<SVGCircleElement>(".ov-pull__ring");
    if (!scroller || !rootPa || !wrap || !sheet) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Handoff entrance
    let handoff: string | null = null;
    try {
      handoff = sessionStorage.getItem(HANDOFF_DIR_KEY);
      sessionStorage.removeItem(HANDOFF_DIR_KEY);
    } catch {
      handoff = null;
    }

    if (!reduced) {
      if (handoff === "next") {
        gsap.fromTo(
          wrap,
          { y: 48 },
          { y: 0, duration: 0.65, ease: "pj-glide", clearProps: "transform" }
        );
      } else if (handoff === "prev") {
        gsap.fromTo(
          wrap,
          { y: -40 },
          { y: 0, duration: 0.6, ease: "pj-out", clearProps: "transform" }
        );
      }
    }

    // OKLab theme interpolation setup
    const sameTheme = theme.bg === theme.bBg;
    const aBg = parseOklchToOklab(theme.bg);
    const bBg = parseOklchToOklab(theme.bBg);
    const aFgLum = luminance(oklabToLinearRgb(parseOklchToOklab(theme.fg)));
    const bFgLum = luminance(oklabToLinearRgb(parseOklchToOklab(theme.bFg)));

    const applyTheme = () => {
      if (sameTheme) return;
      const y = scroller.scrollTop;
      const vh = scroller.clientHeight || window.innerHeight;
      const limit = Math.max(0, scroller.scrollHeight - vh);
      const phone = window.innerWidth < 810;
      const band = (phone ? THEME_BAND.phoneBand : THEME_BAND.band) * vh;
      const pace = phone ? THEME_BAND.phonePace : THEME_BAND.pace;
      let start = THEME_BAND.at * vh;
      if (limit > 0 && start + band > limit) {
        start = Math.max(0, limit - band);
      }
      const n = clamp01((y - start) / Math.max(1, band));
      let t: number;
      if (reduced) {
        t = n >= 0.5 ? 1 : 0;
      } else if (phone) {
        t = easeCos(clamp01((n - pace) / (1 - 2 * pace)));
      } else {
        const s = clamp01((n - pace) / (1 - 2 * pace));
        t = easeCos(s * s * (3 - 2 * s));
      }
      const cur: Vec3 = [
        aBg[0] + (bBg[0] - aBg[0]) * t,
        aBg[1] + (bBg[1] - aBg[1]) * t,
        aBg[2] + (bBg[2] - aBg[2]) * t,
      ];
      const curLum = luminance(oklabToLinearRgb(cur));
      const fg =
        contrast(bFgLum, curLum) > contrast(aFgLum, curLum)
          ? theme.bFg
          : theme.fg;
      rootPa.style.setProperty("--pj-bg", oklabToOklchCss(cur));
      rootPa.style.setProperty("--pj-fg", fg);
    };

    // Subtle scroll-linked parallax on hero image
    const heroImg = scroller.querySelector<HTMLImageElement>(".pj__fig--hero img");
    const applyParallax = () => {
      if (reduced || !heroImg) return;
      const y = scroller.scrollTop;
      const vh = scroller.clientHeight || window.innerHeight;
      if (y <= vh * 1.4) {
        heroImg.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
      }
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        applyTheme();
        applyParallax();
      });
    };

    applyTheme();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Scroll reveals: animate above-the-fold immediately and observe below-the-fold safely
    const revealEls = Array.from(
      scroller.querySelectorAll<HTMLElement>("[data-pr]")
    );
    let io: IntersectionObserver | null = null;
    if (!reduced) {
      const vh = scroller.clientHeight || window.innerHeight;
      const aboveFold: HTMLElement[] = [];
      const belowFold: HTMLElement[] = [];

      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.05 && rect.bottom >= 0) {
          aboveFold.push(el);
        } else {
          belowFold.push(el);
        }
      });

      if (aboveFold.length) {
        gsap.fromTo(
          aboveFold,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.03,
            ease: "pj-out",
            clearProps: "transform,opacity",
          }
        );
      }

      if (belowFold.length && "IntersectionObserver" in window) {
        belowFold.forEach((el) => {
          const kind = el.dataset.pr;
          if (kind === "rule") {
            gsap.set(el, { scaleX: 0 });
          } else if (kind === "fig") {
            gsap.set(el, { opacity: 0, y: 20 });
          } else {
            gsap.set(el, { opacity: 0, y: 16 });
          }
        });

        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const el = entry.target as HTMLElement;
              io?.unobserve(el);
              const kind = el.dataset.pr;
              if (kind === "rule") {
                gsap.to(el, {
                  scaleX: 1,
                  duration: 0.85,
                  ease: "pj-out",
                  clearProps: "transform",
                });
              } else {
                gsap.to(el, {
                  opacity: 1,
                  y: 0,
                  duration: 0.7,
                  ease: "pj-out",
                  clearProps: "transform,opacity",
                });
              }
            });
          },
          { root: scroller, rootMargin: "0px 0px -4% 0px", threshold: 0 }
        );
        belowFold.forEach((el) => io?.observe(el));
      }
    }

    // Subtle edge pull-down at top to go to previous article (or back to /insights)
    let armed = false;
    let navigating = false;
    const armTimer = window.setTimeout(() => {
      armed = true;
    }, EDGE.arm);

    let pullDist = 0;
    let pushDist = 0;
    let decayTimer = 0;

    const updatePullVisual = (dist: number) => {
      if (!pullPill || !pullRing) return;
      const ratio = clamp01(dist / EDGE.down);
      if (dist > 4) {
        pullPill.style.visibility = "visible";
        pullPill.style.opacity = String(clamp01(ratio * 1.4));
        pullPill.style.transform = `translate(-50%, ${Math.min(EDGE.cap, dist * 0.45)}px)`;
        pullPill.classList.toggle("is-on", ratio > 0.2);
        pullRing.style.strokeDashoffset = String(
          RING_CIRCUMFERENCE * (1 - ratio)
        );
      } else {
        pullPill.style.visibility = "hidden";
        pullPill.style.opacity = "0";
        pullPill.classList.remove("is-on");
        pullRing.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
      }
    };

    const navigateTo = (href: string, dir: "next" | "prev") => {
      if (navigating) return;
      navigating = true;
      pullDist = 0;
      pushDist = 0;
      updatePullVisual(0);
      try {
        sessionStorage.setItem(HANDOFF_DIR_KEY, dir);
      } catch {
        // ignore storage errors
      }
      router.push(href);
    };

    const onWheel = (e: WheelEvent) => {
      if (!armed || navigating || reduced) return;
      const atTop = scroller.scrollTop <= 0;
      const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      const atBottom = scroller.scrollTop >= maxScroll - 2;
      const step = Math.min(48, Math.abs(e.deltaY) * 0.25);

      if (atTop && e.deltaY < 0) {
        pushDist = 0;
        pullDist = Math.min(EDGE.down + 20, pullDist + step);
        updatePullVisual(pullDist);
        window.clearTimeout(decayTimer);
        if (pullDist >= EDGE.down) {
          navigateTo(prevHref ?? "/insights", "prev");
          return;
        }
        decayTimer = window.setTimeout(() => {
          pullDist = 0;
          updatePullVisual(0);
        }, 320);
      } else if (atBottom && e.deltaY > 0 && nextHref) {
        pullDist = 0;
        updatePullVisual(0);
        pushDist = Math.min(EDGE.up + 20, pushDist + step);
        window.clearTimeout(decayTimer);
        if (pushDist >= EDGE.up) {
          navigateTo(nextHref, "next");
          return;
        }
        decayTimer = window.setTimeout(() => {
          pushDist = 0;
        }, 320);
      } else {
        if (pullDist > 0) {
          pullDist = 0;
          updatePullVisual(0);
        }
        pushDist = 0;
      }
    };

    // Keyboard navigation: Escape closes, ArrowRight/ArrowLeft optional
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        navigateTo("/insights", "prev");
      } else if (e.key === "ArrowDown" && e.altKey && nextHref) {
        navigateTo(nextHref, "next");
      } else if (e.key === "ArrowUp" && e.altKey && prevHref) {
        navigateTo(prevHref, "prev");
      }
    };

    const onPullClick = () => {
      navigateTo(prevHref ?? "/insights", "prev");
    };

    scroller.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    pullPill?.addEventListener("click", onPullClick);

    // Focus scroller cleanly for keyboard scrolling
    scroller.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(armTimer);
      window.clearTimeout(decayTimer);
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      scroller.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      pullPill?.removeEventListener("click", onPullClick);
      gsap.killTweensOf([wrap, sheet, ...revealEls]);
      gsap.set([wrap, sheet, ...revealEls], { clearProps: "opacity,transform" });
    };
  }, [slug, theme, prevHref, nextHref, router]);

  return null;
}
