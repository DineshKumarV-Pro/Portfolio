"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const waveRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = waveRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0.5;
    let mouseY = 0.35;
    let targetX = 0.5;
    let targetY = 0.35;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width * 0.5));
      height = Math.max(1, Math.floor(rect.height * 0.5));
      canvas.width = width;
      canvas.height = height;
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX / window.innerWidth;
      targetY = event.clientY / window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });

    const start = performance.now();
    const render = (now: number) => {
      const time = (now - start) * 0.00045;
      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;
      ctx.clearRect(0, 0, width, height);

      const x1 = width * (0.3 + Math.sin(time * 0.9) * 0.14 + (mouseX - 0.5) * 0.12);
      const y1 = height * (0.28 + Math.cos(time * 0.7) * 0.08 + (mouseY - 0.35) * 0.08);
      const r1 = width * 0.42;
      const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, r1);
      g1.addColorStop(0, "rgba(255, 38, 22, 0.34)");
      g1.addColorStop(0.5, "rgba(180, 0, 0, 0.16)");
      g1.addColorStop(1, "rgba(15, 0, 0, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const x2 = width * (0.72 + Math.cos(time * 0.65) * 0.12 - (mouseX - 0.5) * 0.08);
      const y2 = height * (0.22 + Math.sin(time * 0.85) * 0.09);
      const r2 = width * 0.38;
      const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2);
      g2.addColorStop(0, "rgba(255, 68, 48, 0.25)");
      g2.addColorStop(0.55, "rgba(165, 8, 8, 0.12)");
      g2.addColorStop(1, "rgba(15, 0, 0, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    gsap.registerPlugin(ScrollTrigger);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (prefersReduced) return;

      gsap.from(".hero__logo-blend, .hero__silhouette", {
        y: 28,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        clearProps: "opacity,transform",
      });
      gsap.from(".hero__copy, .hero__meta-row", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        delay: 0.14,
        ease: "power3.out",
        clearProps: "opacity,transform",
      });

      ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          hero.style.setProperty("--hero-y", `${(progress * 88).toFixed(1)}px`);
          hero.style.setProperty("--hero-fade", progress.toFixed(3));
        },
      });
    }, hero);

    return () => context.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero" id="hero" aria-label="Introduction">
      <div className="hero__inner">
        <div className="hero__gradient" aria-hidden="true">
          <div className="hero__wave"><canvas ref={waveRef} /></div>
        </div>
        <div className="hero__logo-blend" aria-hidden="true">
          <div className="hero__wordmark" />
        </div>
        <div className="hero__silhouette" aria-hidden="true" />
        <h1 className="hero__sr-only">Dinesh Kumar — Creative Developer and Design Engineer</h1>
      </div>
      <div className="hero__fade" aria-hidden="true" />
      <div className="hero__copy-wrap">
        <div className="hero__copy-grid">
          <p className="hero__copy">I design and build thoughtful digital experiences.</p>
          <div className="hero__meta">
            <p className="hero__meta-row">Creative development&nbsp; · &nbsp;Digital design</p>
            <p className="hero__meta-row"><span className="hero__dot" aria-hidden="true" />Open to new opportunities.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
