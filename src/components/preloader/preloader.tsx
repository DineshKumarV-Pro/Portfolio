"use client";

import { gsap } from "@/animations/gsap/config";
import { CustomEase } from "@/animations/gsap/custom-ease";
import { SplitText } from "@/animations/gsap/split-text";
import { useLayoutEffect, useRef, useState } from "react";

// Exact original custom bezier from 5fdf28c9844e15a0-3lv0d3flagadn.js
CustomEase.create("hesitate", "0.65,0.01,0.05,0.99");

const BLOCKED_KEYS = new Set([
  " ",
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
]);

const WEIGHTS = {
  dom: 0.08,
  fonts: 0.17,
  boot: 0.2,
  images: 0.2,
  hero: 0.15,
  ribbon: 0.2,
} as const;

type ProgressKey = keyof typeof WEIGHTS;

const TWEEN_PROGRESS = { duration: 0.6, ease: "power2.out" } as const;
const TWEEN_FINISH = { duration: 0.2, ease: "power1.out" } as const;
const LABEL_IN = {
  from: 125,
  duration: 0.6,
  ease: "hesitate",
  stagger: 0.02,
  delay: 0.1,
} as const;
const LABEL_SWAP = {
  at: 0.05,
  yPercent: -125,
  duration: 0.4,
  inDuration: 0.6,
  stagger: 0.02,
} as const;
const REDUCED_EXIT = {
  labelsAt: 0.15,
  revealAt: 0.45,
  fade: 0.2,
  ease: "power1.inOut",
} as const;
const SAFETY_TIMEOUT_MS = 3000;
const TRAIL_GAP_VH = 7;

let completedForDocument = false;

export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    const el = rootRef.current;
    const html = document.documentElement;

    if (
      !el ||
      completedForDocument ||
      !html.classList.contains("f-loading") ||
      html.classList.contains("motion-timeout")
    ) {
      setDone(true);
      return;
    }

    const panel = el.querySelector<HTMLElement>(".f-ld__panel");
    const sheet = el.querySelector<HTMLElement>(".f-ld__sheet");
    const content = el.querySelector<HTMLElement>(".f-ld__content");
    const bar = el.querySelector<HTMLElement>(".f-ld__bar");
    const markFill = el.querySelector<HTMLElement>(".f-ld__mark-fill");
    const numEl = el.querySelector<HTMLElement>(".f-ld__num");
    const labels = el.querySelectorAll<HTMLElement>(".f-ld__label");
    const loadingLabel = labels[0] ?? null;
    const readyLabel = labels[1] ?? null;

    if (!panel || !sheet || !content || !bar || !markFill || !numEl || !loadingLabel || !readyLabel) {
      html.classList.remove("f-loading");
      html.classList.add("motion-live", "motion-revealed");
      setDone(true);
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTime = performance.now();

    el.removeAttribute("hidden");
    el.removeAttribute("aria-hidden");
    window.scrollTo(0, 0);

    // Block wheel, touchmove, and scroll navigation keys while preloader is active
    const onWheelOrTouch = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (BLOCKED_KEYS.has(event.key)) event.preventDefault();
    };
    const capturePassiveFalse: AddEventListenerOptions = {
      capture: true,
      passive: false,
    };
    window.addEventListener("wheel", onWheelOrTouch, capturePassiveFalse);
    window.addEventListener("touchmove", onWheelOrTouch, capturePassiveFalse);
    window.addEventListener("keydown", onKeyDown, true);

    const progressMap: Record<ProgressKey, number> = {
      dom: 0,
      fonts: 0,
      boot: 0,
      images: 0,
      hero: 0,
      ribbon: 0,
    };

    const currentProgress = { v: 0 };
    const gate = { v: 0 };
    let forcedReady = false;
    let finishing = false;
    let exiting = false;
    let lastCount = -1;
    let exitTl: gsap.core.Timeline | null = null;
    let loadingTween: gsap.core.Tween | null = null;
    let loadingSplit: SplitText | null = null;
    let readySplit: SplitText | null = null;
    let disposed = false;

    const effectiveProgress = (): Record<ProgressKey, number> => {
      if (!forcedReady) return progressMap;
      return { dom: 1, fonts: 1, boot: 1, images: 1, hero: 1, ribbon: 1 };
    };

    const animateTarget = () => {
      if (finishing || disposed) return;
      const eff = effectiveProgress();
      const target = (Object.keys(WEIGHTS) as ProgressKey[]).reduce(
        (sum, key) => sum + WEIGHTS[key] * eff[key],
        0,
      );
      gsap.to(currentProgress, {
        v: target,
        ...TWEEN_PROGRESS,
        overwrite: true,
      });
    };

    const report = (key: ProgressKey, value: number) => {
      if (disposed) return;
      const next = Math.max(progressMap[key], Math.min(1, value));
      if (next === progressMap[key]) return;
      progressMap[key] = next;
      animateTarget();
    };

    const render = () => {
      const value = Math.min(currentProgress.v, gate.v);
      gsap.set(bar, { scaleX: value });
      gsap.set(markFill, {
        clipPath: `inset(0% ${((1 - value) * 100).toFixed(2)}% 0% 0%)`,
      });
      const count = Math.max(lastCount, Math.round(value * 100));
      if (count !== lastCount) {
        lastCount = count;
        numEl.textContent = String(count).padStart(3, "0");
        el.setAttribute("aria-valuenow", String(count));
      }
    };

    const scrollToHash = () => {
      if (!window.location.hash) return;
      try {
        const id = decodeURIComponent(window.location.hash.slice(1));
        const target = id ? document.getElementById(id) : null;
        if (target) target.scrollIntoView({ behavior: "auto" });
      } catch {
        // Ignore malformed hash
      }
    };

    const reveal = () => {
      html.classList.add("motion-revealed");
      scrollToHash();
    };

    const finish = () => {
      completedForDocument = true;
      html.classList.remove("f-loading");
      html.classList.add("motion-live", "motion-revealed");
      cleanupListeners();
      setDone(true);
    };

    const runExit = () => {
      if (exiting || disposed) return;
      exiting = true;
      render();
      gsap.ticker.remove(onTick);

      if (reduced) {
        exitTl = gsap
          .timeline({ onComplete: finish })
          .set(loadingLabel, { visibility: "hidden" }, REDUCED_EXIT.labelsAt)
          .set(readyLabel, { visibility: "visible" }, REDUCED_EXIT.labelsAt)
          .addLabel("hide", REDUCED_EXIT.revealAt)
          .addLabel("reveal", REDUCED_EXIT.revealAt)
          .call(reveal, undefined, "reveal")
          .to(
            el,
            { autoAlpha: 0, duration: REDUCED_EXIT.fade, ease: REDUCED_EXIT.ease },
            "reveal",
          );
        return;
      }

      const panelPos = { v: 0 };
      const sheetPos = { v: 0 };
      const syncCurtains = () => {
        const vh = window.innerHeight / 100;
        const trailing = Math.min(sheetPos.v, panelPos.v + TRAIL_GAP_VH);
        gsap.set(panel, { y: panelPos.v * vh });
        gsap.set(sheet, { y: trailing * vh });
      };

      const { at, yPercent, duration, inDuration, stagger } = LABEL_SWAP;
      exitTl = gsap.timeline({ defaults: { ease: "hesitate" }, onComplete: finish });

      if (loadingSplit && readySplit) {
        exitTl
          .to(
            loadingSplit.chars,
            { yPercent, autoAlpha: 0, duration, stagger },
            at,
          )
          .to(
            readySplit.chars,
            { yPercent: 0, autoAlpha: 1, duration: inDuration, stagger },
            at,
          );
      } else {
        exitTl
          .set(loadingLabel, { visibility: "hidden" }, at)
          .set(readyLabel, { visibility: "visible" }, at);
      }

      exitTl
        .addLabel("hide", 0.15)
        .to(content, { autoAlpha: 0, duration: 0.5 }, "hide")
        .to(bar, { scaleX: 0, transformOrigin: "100% 50%", duration: 0.5 }, "hide")
        .to(panelPos, { v: -101, duration: 0.5, onUpdate: syncCurtains }, "hide")
        .to(
          sheetPos,
          { v: -101, duration: 0.5, onUpdate: syncCurtains },
          "hide+=0.1",
        )
        .addLabel("reveal", "hide+=0.275")
        .call(reveal, undefined, "reveal");
    };

    const onTick = () => {
      render();

      if (!forcedReady && performance.now() - startTime >= SAFETY_TIMEOUT_MS) {
        forcedReady = true;
        animateTarget();
      }

      const eff = effectiveProgress();
      const allReady = (Object.keys(WEIGHTS) as ProgressKey[]).every(
        (key) => eff[key] >= 1,
      );
      if (allReady) {
        if (!finishing) {
          finishing = true;
          gsap.to(currentProgress, {
            v: 1,
            ...TWEEN_FINISH,
            overwrite: true,
          });
        }
        if (Math.min(currentProgress.v, gate.v) >= 0.995) {
          runExit();
        }
      }
    };

    const cleanupListeners = () => {
      window.removeEventListener("wheel", onWheelOrTouch, capturePassiveFalse);
      window.removeEventListener("touchmove", onWheelOrTouch, capturePassiveFalse);
      window.removeEventListener("keydown", onKeyDown, true);
    };

    // Start entrance sequence
    gsap.set(gate, { v: 1 });
    if (reduced) {
      gsap.set(loadingLabel, { visibility: "visible" });
    } else {
      const makeSplit = (node: HTMLElement) =>
        SplitText.create(node, {
          type: "lines,chars",
          mask: "lines",
          linesClass: "f-ld__ln",
        });

      loadingSplit = makeSplit(loadingLabel);
      readySplit = makeSplit(readyLabel);
      for (const mask of [...loadingSplit.masks, ...readySplit.masks]) {
        mask.classList.add("f-ld__mask");
      }

      gsap.set([loadingSplit.chars, readySplit.chars], {
        yPercent: LABEL_IN.from,
        autoAlpha: 0,
      });
      gsap.set([loadingLabel, readyLabel], { visibility: "visible" });

      loadingTween = gsap.to(loadingSplit.chars, {
        yPercent: 0,
        autoAlpha: 1,
        duration: LABEL_IN.duration,
        ease: LABEL_IN.ease,
        stagger: LABEL_IN.stagger,
        delay: LABEL_IN.delay,
      });
    }

    gsap.ticker.add(onTick);

    // Real readiness signals matching the original weight buckets
    report("dom", 1);

    // Fonts
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => report("fonts", 1)).catch(() => report("fonts", 1));
    } else {
      report("fonts", 1);
    }

    // Eager images outside preloader
    const eagerImages = [...document.images].filter(
      (img) => img.loading !== "lazy" && !img.closest(".f-ld"),
    );
    if (!eagerImages.length) {
      report("images", 1);
    } else {
      let loaded = 0;
      for (const img of eagerImages) {
        (img.complete
          ? Promise.resolve()
          : new Promise<void>((resolve) => {
              img.addEventListener("load", () => resolve(), { once: true });
              img.addEventListener("error", () => resolve(), { once: true });
            })
        )
          .then(() => (img.naturalWidth ? img.decode() : undefined))
          .catch(() => {})
          .finally(() => {
            report("images", ++loaded / eagerImages.length);
          });
      }
    }

    // Boot / hero / ribbon signals — settled when first frames paint and load finishes
    requestAnimationFrame(() => {
      report("boot", 1);
      requestAnimationFrame(() => {
        report("hero", 1);
      });
    });

    const onWindowLoad = () => {
      report("ribbon", 1);
    };
    if (document.readyState === "complete") {
      report("ribbon", 1);
    } else {
      window.addEventListener("load", onWindowLoad, { once: true });
    }

    return () => {
      disposed = true;
      window.removeEventListener("load", onWindowLoad);
      gsap.ticker.remove(onTick);
      cleanupListeners();
      exitTl?.kill();
      loadingTween?.kill();
      gsap.killTweensOf([currentProgress, gate, content, bar, panel, sheet, el]);
      loadingSplit?.revert();
      readySplit?.revert();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="f-ld"
      hidden
      aria-hidden="true"
      role="progressbar"
      aria-label="Loading the page"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      <div className="f-ld__sheet" aria-hidden="true" />
      <div className="f-ld__panel">
        <div className="f-ld__content" aria-hidden="true">
          <div className="f-ld__mark">
            <span className="f-ld__mark-ghost" />
            <span className="f-ld__mark-fill" />
          </div>
          <div className="f-ld__labels">
            <span className="f-ld__label">Loading</span>
            <span className="f-ld__label">Ready</span>
          </div>
          <p className="f-ld__count">
            <span className="f-ld__num">000</span>
            <span className="f-ld__pct">%</span>
          </p>
        </div>
        <div className="f-ld__bar" aria-hidden="true" />
      </div>
    </div>
  );
}
