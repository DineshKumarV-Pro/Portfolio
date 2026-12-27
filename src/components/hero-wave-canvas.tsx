"use client";

import { useEffect, useRef } from "react";

export function HeroWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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

    const onPointerMove = (e: PointerEvent) => {
      if (window.innerWidth <= 0 || window.innerHeight <= 0) return;
      targetX = e.clientX / window.innerWidth;
      targetY = e.clientY / window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const start = performance.now();

    const render = (now: number) => {
      const t = (now - start) * 0.00045;
      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const x1 =
        width * (0.3 + Math.sin(t * 0.9) * 0.14 + (mouseX - 0.5) * 0.12);
      const y1 =
        height * (0.28 + Math.cos(t * 0.7) * 0.08 + (mouseY - 0.35) * 0.08);
      const r1 = width * 0.42;

      const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, r1);
      g1.addColorStop(0, "rgba(255, 38, 22, 0.34)");
      g1.addColorStop(0.5, "rgba(180, 0, 0, 0.16)");
      g1.addColorStop(1, "rgba(15, 0, 0, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const x2 =
        width * (0.72 + Math.cos(t * 0.65) * 0.12 - (mouseX - 0.5) * 0.08);
      const y2 = height * (0.22 + Math.sin(t * 0.85) * 0.09);
      const r2 = width * 0.38;

      const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2);
      g2.addColorStop(0, "rgba(255, 68, 48, 0.25)");
      g2.addColorStop(0.55, "rgba(165, 8, 8, 0.12)");
      g2.addColorStop(1, "rgba(15, 0, 0, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" />;
}
