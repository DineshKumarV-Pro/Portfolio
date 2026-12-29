"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect } from "react";

gsap.registerPlugin(useGSAP);

const SVG_NS = "http://www.w3.org/2000/svg";
const PHONE_MEDIA = "(max-width: 809.98px)";
const PARALLAX = 0.4;
const PHONE_PARALLAX_SCALE = 0.5;
const FADE_START = 0.03;
const FADE_END = 0.22;
const MOBILE_FADE_BAR = 60;
const MOBILE_FADE_DIST = 48;

const pct = (value: number, total: number) =>
  `${((value / total) * 100).toFixed(3)}%`;

export function HeroEffects() {
  // Split-letter wordmark reveal + above-the-fold statement/meta entrance
  useGSAP(() => {
    const hero = document.getElementById("hero");
    const statement = document.querySelector<HTMLElement>(".atf-st");
    const metaInners = [
      ...document.querySelectorAll<HTMLElement>(".atf-meta .atf-m__in"),
    ];
    const blendLayer = hero?.querySelector<HTMLElement>(".hero__logo-blend");
    const silLayer = hero?.querySelector<HTMLElement>(".hero__silhouette");
    if (!hero || !blendLayer || !silLayer) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      gsap.fromTo(
        [blendLayer, silLayer, document.querySelector(".atf-what")].filter(
          Boolean
        ),
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 0.45,
          ease: "power1.out",
          clearProps: "opacity,visibility",
        }
      );
      return;
    }

    let cancelled = false;
    let revertSplit: (() => void) | null = null;

    // Fetch and split the original SVG mask into per-letter layers
    fetch("/brand/melon-gradient-tlo.svg")
      .then((res) => (res.ok ? res.text() : null))
      .then((svgText) => {
        if (cancelled || !svgText) return;
        const wordmarkEl = hero.querySelector<HTMLElement>(".hero__wordmark");
        if (!wordmarkEl) return;

        const parser = new DOMParser();
        const doc = parser.parseFromString(svgText, "image/svg+xml");
        const svg = doc.querySelector("svg");
        const rawPaths = [...doc.querySelectorAll("path")]
          .map((p) => p.getAttribute("d"))
          .filter((d): d is string => Boolean(d));
        if (!svg || !rawPaths.length) return;

        const vb = (svg.getAttribute("viewBox") || "0 0 1920 622")
          .split(/\s+/)
          .map(Number);
        const [vx, vy, vw, vh] = vb;

        const measureSvg = document.createElementNS(SVG_NS, "svg");
        measureSvg.setAttribute("viewBox", vb.join(" "));
        measureSvg.style.cssText =
          "position:absolute;left:0;top:0;width:10px;height:10px;visibility:hidden;pointer-events:none";
        for (const d of rawPaths) {
          const path = document.createElementNS(SVG_NS, "path");
          path.setAttribute("d", d);
          measureSvg.append(path);
        }
        document.body.append(measureSvg);
        const boxes = [...measureSvg.children].map((el) =>
          (el as SVGPathElement).getBBox()
        );
        measureSvg.remove();

        const pad = 8;
        const wmNodes: HTMLElement[] = [];
        const silNodes: HTMLElement[] = [];
        const letters = rawPaths
          .map((d, idx) => ({ d, b: boxes[idx] }))
          .sort((a, b) => a.b.x - b.b.x)
          .map(({ d, b }) => {
            const top = Math.max(vy, b.y - pad);
            const bottom = Math.min(vy + vh, b.y + b.height + pad);
            const left = Math.max(vx, b.x - pad);
            const right = Math.min(vx + vw, b.x + b.width + pad);
            const clip = `inset(${pct(top - vy, vh)} ${pct(vx + vw - right, vw)} ${pct(vy + vh - bottom, vh)} ${pct(left - vx, vw)})`;
            const maskSvg = `<svg xmlns="${SVG_NS}" viewBox="${vx} ${vy} ${vw} ${vh}" width="${vw}" height="${vh}" preserveAspectRatio="none"><path fill="white" d="${d}"/></svg>`;
            const maskUrl = `url("data:image/svg+xml,${encodeURIComponent(maskSvg)}")`;

            const makeLayer = (cls: string, list: HTMLElement[]) => {
              const clipEl = document.createElement("div");
              clipEl.className = "f-wm__clip";
              clipEl.style.clipPath = clip;
              const inner = document.createElement("div");
              inner.className = cls;
              inner.style.setProperty("--m", maskUrl);
              clipEl.append(inner);
              list.push(clipEl);
              return inner;
            };

            return {
              layers: [
                makeLayer("f-wm__l", wmNodes),
                makeLayer("f-sil__l", silNodes),
              ],
              y: ((bottom - top) / vh) * 105,
            };
          });

        wordmarkEl.replaceChildren(...wmNodes);
        silLayer.replaceChildren(...silNodes);
        hero.dataset.wm = "split";

        revertSplit = () => {
          wordmarkEl.replaceChildren();
          silLayer.replaceChildren();
          delete hero.dataset.wm;
        };

        for (const letter of letters) {
          gsap.set(letter.layers, { yPercent: letter.y });
        }

        const tl = gsap.timeline();
        letters.forEach((letter, i) => {
          tl.to(
            letter.layers,
            { yPercent: 0, duration: 1.05, ease: "power3.out" },
            i * 0.055
          );
        });
      })
      .catch(() => {
        // Keep CSS mask fallback cleanly if fetch fails
      });

    // Animate statement & metadata lines cleanly in parallel
    if (statement || metaInners.length) {
      const targets = [statement, ...metaInners].filter(Boolean);
      gsap.fromTo(
        targets,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.06,
          delay: 0.12,
          clearProps: "transform,opacity",
        }
      );
    }

    return () => {
      cancelled = true;
      revertSplit?.();
    };
  }, []);

  // Scroll-linked parallax, hero fade, and mobile text fade-out
  useEffect(() => {
    const hero = document.getElementById("hero");
    const inner = hero?.querySelector<HTMLElement>(".hero__inner");
    if (!hero || !inner) return;

    const atfWhat = document.querySelector<HTMLElement>(".atf-what");
    const topbarInk = document.querySelector<HTMLElement>(".topbar-ink");
    const fadeEls = [
      ...document.querySelectorAll<HTMLElement>(".atf-st, .atf-meta"),
    ].map((el) => ({ el, top: 0, last: "" }));

    let lastY = -1;
    let rafId: number | null = null;
    const isPhone = () => window.matchMedia(PHONE_MEDIA).matches;

    const apply = (scrollPos: number, refresh = false) => {
      const heroHeight = hero.offsetHeight || window.innerHeight;
      const clamped = Math.max(0, Math.min(scrollPos, heroHeight));
      if (!refresh && clamped === lastY) return;
      lastY = clamped;

      const phone = isPhone();
      const y = Number(
        (clamped * PARALLAX * (phone ? PHONE_PARALLAX_SCALE : 1)).toFixed(2)
      );

      inner.style.transform = clamped ? `translate3d(0, ${y}px, 0)` : "";
      for (const el of [atfWhat, topbarInk]) {
        if (!el) continue;
        if (clamped) el.style.setProperty("--hero-y", `${y}px`);
        else el.style.removeProperty("--hero-y");
      }

      for (const item of fadeEls) {
        if (refresh) {
          item.top =
            item.el.getBoundingClientRect().top +
            window.scrollY -
            (clamped ? y : 0);
        }
        const opacity = phone
          ? Math.min(
              1,
              Math.max(
                0,
                (item.top + (clamped ? y : 0) - clamped - MOBILE_FADE_BAR) /
                  MOBILE_FADE_DIST
              )
            )
          : 1;
        const val = opacity === 1 ? "" : opacity.toFixed(3);
        if (val !== item.last) {
          item.last = val;
          item.el.style.opacity = val;
        }
      }

      const progress =
        (clamped / heroHeight - FADE_START) /
        Math.max(0.001, FADE_END - FADE_START);
      hero.style.setProperty(
        "--hero-fade",
        Math.min(1, Math.max(0, progress)).toFixed(3)
      );
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        apply(window.scrollY);
      });
    };

    const onResize = () => apply(window.scrollY, true);

    apply(window.scrollY, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      inner.style.transform = "";
      atfWhat?.style.removeProperty("--hero-y");
      topbarInk?.style.removeProperty("--hero-y");
      hero.style.removeProperty("--hero-fade");
      for (const item of fadeEls) item.el.style.removeProperty("opacity");
    };
  }, []);

  return null;
}
