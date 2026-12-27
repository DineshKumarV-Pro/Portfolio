"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { createReadinessTracker } from "@/lib/preloader-readiness";

const HESITATE_EASE = "hesitate";
let customEaseRegistered = false;

const BLOCKED_KEYS = new Set([
  " ",
  "Spacebar",
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
]);

function SplitChars({ text }: { text: string }) {
  return (
    <span className="f-ld__mask">
      <span className="f-ld__ln">
        {Array.from(text).map((char, index) => (
          <span key={`${char}-${index}`} className="f-ld__ch">
            {char === " " ? "\u00a0" : char}
          </span>
        ))}
      </span>
    </span>
  );
}

export function Preloader() {
  const [mounted, setMounted] = useState(true);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const numRef = useRef<HTMLSpanElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!customEaseRegistered) {
      gsap.registerPlugin(CustomEase);
      CustomEase.create(HESITATE_EASE, "0.65, 0.01, 0.05, 0.99");
      customEaseRegistered = true;
    }

    const html = document.documentElement;
    const root = rootRef.current;

    const isLoadingGated = html.classList.contains("f-loading");
    if (!isLoadingGated || !root) {
      if (root) {
        root.style.display = "none";
      }
      html.classList.remove("f-loading");
      html.classList.add("motion-live", "motion-revealed");
      const id = window.requestAnimationFrame(() => setMounted(false));
      return () => window.cancelAnimationFrame(id);
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const sheet = sheetRef.current;
    const panel = panelRef.current;
    const content = contentRef.current;
    const fill = fillRef.current;
    const num = numRef.current;
    const bar = barRef.current;

    if (!sheet || !panel || !content || !fill || !num || !bar) {
      html.classList.remove("f-loading");
      html.classList.add("motion-live", "motion-revealed");
      return;
    }

    // Lock scroll while Preloader is active
    window.scrollTo(0, 0);
    const preventScroll = (event: Event) => {
      event.preventDefault();
    };
    const preventScrollKeys = (event: KeyboardEvent) => {
      if (BLOCKED_KEYS.has(event.key)) {
        event.preventDefault();
      }
    };
    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", preventScrollKeys, { passive: false });

    const unlockScroll = () => {
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventScrollKeys);
    };

    const loadingChars = Array.from(
      root.querySelectorAll<HTMLElement>(".f-ld__label--loading .f-ld__ch")
    );
    const readyChars = Array.from(
      root.querySelectorAll<HTMLElement>(".f-ld__label--ready .f-ld__ch")
    );

    const progress = { v: 0 };
    const gate = { v: 0 };
    let allResourcesReady = false;
    let exitStarted = false;
    let revealed = false;
    let finished = false;
    let exitTimeline: gsap.core.Timeline | null = null;

    const renderProgress = () => {
      const value = Math.max(0, Math.min(1, progress.v));
      const pct = Math.round(value * 100);
      num.textContent = String(pct).padStart(3, "0");
      fill.style.clipPath = `inset(0% ${((1 - value) * 100).toFixed(2)}% 0% 0%)`;
      bar.style.transform = `scaleX(${value.toFixed(4)})`;
    };

    const triggerReveal = () => {
      if (revealed) return;
      revealed = true;
      html.classList.add("motion-revealed");
      window.dispatchEvent(new CustomEvent("dk:preloader-reveal"));
    };

    const finishPreloader = () => {
      if (finished) return;
      finished = true;
      unlockScroll();
      html.classList.remove("f-loading");
      html.classList.add("motion-live", "motion-revealed");
      root.style.pointerEvents = "none";
      window.dispatchEvent(new CustomEvent("dk:preloader-done"));
      setMounted(false);
    };

    const startExit = () => {
      if (exitStarted) return;
      exitStarted = true;
      root.setAttribute("aria-label", "Ready");

      if (prefersReduced) {
        gsap.set(loadingChars, { autoAlpha: 0 });
        gsap.set(readyChars, { yPercent: 0, autoAlpha: 0 });
        exitTimeline = gsap.timeline({ onComplete: finishPreloader });
        exitTimeline.set(loadingChars, { autoAlpha: 0 }, 0.15);
        exitTimeline.set(readyChars, { autoAlpha: 1 }, 0.15);
        exitTimeline.call(triggerReveal, undefined, 0.45);
        exitTimeline.to(
          root,
          { autoAlpha: 0, duration: 0.35, ease: "power1.inOut" },
          0.45
        );
        return;
      }

      const panelPos = { v: 0 };
      const sheetPos = { v: 0 };

      const applyCurtains = () => {
        const clampedSheet = Math.min(sheetPos.v, panelPos.v + 7);
        const h = window.innerHeight;
        panel.style.transform = `translate3d(0, ${((panelPos.v / 100) * h).toFixed(2)}px, 0)`;
        sheet.style.transform = `translate3d(0, ${((clampedSheet / 100) * h).toFixed(2)}px, 0)`;
      };

      exitTimeline = gsap.timeline({
        defaults: { ease: HESITATE_EASE },
        onComplete: finishPreloader,
      });

      // t = 0.05s: Swap "Loading" -> "Ready"
      exitTimeline.to(
        loadingChars,
        {
          yPercent: -125,
          autoAlpha: 0,
          duration: 0.4,
          stagger: 0.02,
        },
        0.05
      );
      exitTimeline.to(
        readyChars,
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.6,
          stagger: 0.02,
        },
        0.05
      );

      // t = 0.15s ("hide"): Fade content, retract bottom red bar to the right, wipe black panel up
      exitTimeline.addLabel("hide", 0.15);
      exitTimeline.to(
        content,
        {
          autoAlpha: 0,
          duration: 0.5,
        },
        "hide"
      );
      exitTimeline.set(bar, { transformOrigin: "100% 50%" }, "hide");
      exitTimeline.to(
        bar,
        {
          scaleX: 0,
          duration: 0.5,
        },
        "hide"
      );
      exitTimeline.to(
        panelPos,
        {
          v: -101,
          duration: 0.5,
          onUpdate: applyCurtains,
        },
        "hide"
      );

      // t = 0.25s ("hide+=0.1"): Trailing solid red sheet wipes upward, clamped to max 7vh peek
      exitTimeline.to(
        sheetPos,
        {
          v: -101,
          duration: 0.5,
          onUpdate: applyCurtains,
        },
        "hide+=0.1"
      );

      // t = 0.425s ("hide+=0.275"): Trigger Hero / page reveal overlapping the red sheet wipe
      exitTimeline.call(triggerReveal, undefined, "hide+=0.275");
    };

    const maybeStartExit = () => {
      if (exitStarted || !allResourcesReady) return;
      if (Math.min(progress.v, gate.v) >= 0.995) {
        startExit();
      }
    };

    // Initial label states & entrance
    gsap.set(readyChars, { yPercent: 125, autoAlpha: 0 });
    renderProgress();

    let enterTween: gsap.core.Tween | null = null;
    if (prefersReduced) {
      gsap.set(loadingChars, { yPercent: 0, autoAlpha: 1 });
    } else {
      gsap.set(loadingChars, { yPercent: 125, autoAlpha: 0 });
      enterTween = gsap.to(loadingChars, {
        yPercent: 0,
        autoAlpha: 1,
        duration: 0.6,
        ease: HESITATE_EASE,
        stagger: 0.02,
        delay: 0.1,
      });
    }

    // Minimum pace gate so fast cached reloads still read cleanly
    const gateTween = gsap.to(gate, {
      v: 1,
      duration: prefersReduced ? 0.25 : 0.85,
      ease: "none",
      onUpdate: maybeStartExit,
      onComplete: maybeStartExit,
    });

    // Hard safety net inside component in case GSAP ticker is throttled in background tab
    const failsafeTimer = window.setTimeout(() => {
      triggerReveal();
      finishPreloader();
    }, 6500);

    const tracker = createReadinessTracker((target, ready) => {
      if (exitStarted) return;
      if (ready) {
        allResourcesReady = true;
        gsap.to(progress, {
          v: 1,
          duration: prefersReduced ? 0.15 : 0.2,
          ease: "power1.out",
          overwrite: true,
          onUpdate: () => {
            renderProgress();
            maybeStartExit();
          },
          onComplete: () => {
            renderProgress();
            maybeStartExit();
          },
        });
      } else {
        gsap.to(progress, {
          v: target,
          duration: prefersReduced ? 0.2 : 0.6,
          ease: "power2.out",
          overwrite: true,
          onUpdate: renderProgress,
        });
      }
    });

    return () => {
      window.clearTimeout(failsafeTimer);
      tracker.dispose();
      enterTween?.kill();
      gateTween.kill();
      exitTimeline?.kill();
      gsap.killTweensOf(progress);
      unlockScroll();
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      ref={rootRef}
      className="f-ld"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div ref={sheetRef} className="f-ld__sheet" aria-hidden="true" />
      <div ref={panelRef} className="f-ld__panel">
        <div ref={contentRef} className="f-ld__content">
          <div className="f-ld__mark" aria-hidden="true">
            <span className="f-ld__mark-ghost" />
            <span ref={fillRef} className="f-ld__mark-fill" />
          </div>

          <div className="f-ld__labels" aria-hidden="true">
            <span className="f-ld__label f-ld__label--loading">
              <SplitChars text="Loading" />
            </span>
            <span className="f-ld__label f-ld__label--ready">
              <SplitChars text="Ready" />
            </span>
          </div>

          <div className="f-ld__count" aria-hidden="true">
            <span ref={numRef} className="f-ld__num">
              000
            </span>
            <span className="f-ld__pct">%</span>
          </div>
        </div>

        <div ref={barRef} className="f-ld__bar" aria-hidden="true" />
      </div>
    </div>
  );
}
