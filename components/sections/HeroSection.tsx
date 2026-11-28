'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

interface HeroSectionProps {
  isReady: boolean;
}

const nameLines = ['DINESH', 'KUMAR'];
const bladeAngles = Array.from({ length: 7 }, (_, index) => index * (360 / 7));
const markerAngles = Array.from({ length: 48 }, (_, index) => index * 7.5);

export function HeroSection({ isReady }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    (_, contextSafe) => {
      if (!isReady || !sectionRef.current) return;

      const section = sectionRef.current;
      const letters = section.querySelectorAll<HTMLElement>('.hero__letter');
      const iris = section.querySelector<SVGSVGElement>('.hero__iris');
      const aperture = section.querySelector<SVGCircleElement>('.iris__clip');
      const blades = section.querySelector<SVGGElement>('.iris__blade-pack');
      const core = section.querySelector<SVGGElement>('.iris__core');
      const arc = section.querySelector<SVGCircleElement>('.iris__arc');
      const mottoLines = section.querySelectorAll<HTMLElement>('.hero__motto span');
      const rule = section.querySelector<HTMLElement>('.hero__rule');
      const pointerTarget = section.querySelector<SVGGElement>('.iris__parallax');

      if (!iris || !aperture || !blades || !core || !arc || !rule || !pointerTarget) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const compact = window.matchMedia('(max-width: 1100px)').matches;
      const initialScale = compact ? 0.88 : 0.76;
      const initialRotation = compact ? -7 : -12;

      gsap.set(letters, {
        yPercent: 112,
        rotationX: compact ? -34 : -48,
        autoAlpha: 0,
      });
      gsap.set(iris, {
        scale: initialScale,
        rotation: initialRotation,
        autoAlpha: 0,
        transformOrigin: '50% 50%',
      });
      gsap.set(aperture, { attr: { r: 92 } });
      gsap.set(blades, { rotation: compact ? -18 : -22, transformOrigin: '50% 50%' });
      gsap.set(core, { scale: compact ? 0.48 : 0.28, autoAlpha: 0, transformOrigin: '50% 50%' });
      gsap.set(arc, { strokeDashoffset: 1750, autoAlpha: 0 });
      gsap.set(mottoLines, { y: 16, autoAlpha: 0 });
      gsap.set(rule, { scaleX: 0, transformOrigin: 'left center' });

      const intro = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          gsap.set([letters, iris, blades, core, arc, mottoLines, rule], {
            clearProps: 'transform,opacity,visibility,strokeDashoffset',
          });
        },
      });

      intro
        .to(
          iris,
          {
            scale: 1,
            rotation: 0,
            autoAlpha: 1,
            duration: 1.1,
            ease: 'power3.inOut',
          },
          0
        )
        .to(
          aperture,
          {
            attr: { r: 248 },
            duration: 1.2,
            ease: 'power3.inOut',
          },
          0.04
        )
        .to(
          blades,
          {
            rotation: 0,
            duration: 1.35,
            ease: 'power4.out',
          },
          0.04
        )
        .to(
          arc,
          {
            strokeDashoffset: 0,
            autoAlpha: 0.9,
            duration: 1.1,
            ease: 'power2.inOut',
          },
          0.12
        )
        .to(
          letters,
          {
            yPercent: 0,
            rotationX: 0,
            autoAlpha: 1,
            duration: 0.84,
            stagger: { each: compact ? 0.025 : 0.035, from: 'center' },
            ease: 'power4.out',
          },
          0.18
        )
        .to(
          core,
          {
            scale: 1,
            autoAlpha: 1,
            duration: 0.82,
            ease: 'power3.out',
          },
          0.48
        )
        .to(
          rule,
          {
            scaleX: 1,
            duration: 0.68,
            ease: 'power2.inOut',
          },
          0.66
        )
        .to(
          mottoLines,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.64,
            stagger: 0.07,
            ease: 'power3.out',
          },
          0.78
        );

      if (!contextSafe) return () => intro.kill();

      const pointerMedia = gsap.matchMedia();

      pointerMedia.add(
        '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
        () => {
          const stage = section.querySelector<HTMLElement>('.hero__stage');
          if (!stage) return;

          const xTo = gsap.quickTo(pointerTarget, 'x', {
            duration: 0.7,
            ease: 'power3.out',
          });
          const yTo = gsap.quickTo(pointerTarget, 'y', {
            duration: 0.7,
            ease: 'power3.out',
          });
          const rotationTo = gsap.quickTo(pointerTarget, 'rotation', {
            duration: 0.9,
            ease: 'power3.out',
          });
          const moveLens = contextSafe((event: PointerEvent) => {
            if (event.pointerType !== 'mouse') return;

            const bounds = stage.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            const range = window.matchMedia('(min-width: 1101px)').matches ? 9 : 4;

            xTo(x * range);
            yTo(y * range);
            rotationTo(x * (range / 4));
          });
          const resetLens = contextSafe(() => {
            xTo(0);
            yTo(0);
            rotationTo(0);
          });

          stage.addEventListener('pointermove', moveLens, { passive: true });
          stage.addEventListener('pointerleave', resetLens);
          stage.addEventListener('pointercancel', resetLens);

          return () => {
            stage.removeEventListener('pointermove', moveLens);
            stage.removeEventListener('pointerleave', resetLens);
            stage.removeEventListener('pointercancel', resetLens);
            gsap.killTweensOf(pointerTarget);
            gsap.set(pointerTarget, { clearProps: 'transform' });
          };
        }
      );

      return () => {
        intro.kill();
        pointerMedia.revert();
      };
    },
    { scope: sectionRef, dependencies: [isReady], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      className="hero"
      aria-labelledby="hero-name"
    >
      <div className="hero__stage">
        <div className="hero__grain" aria-hidden="true" />
        <div className="hero__rule" aria-hidden="true" />

        <svg
          className="hero__iris"
          viewBox="0 0 600 600"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="iris-housing" cx="34%" cy="28%" r="74%">
              <stop offset="0" stopColor="#38312b" />
              <stop offset="0.5" stopColor="#191715" />
              <stop offset="1" stopColor="#090909" />
            </radialGradient>
            <linearGradient id="iris-blade" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6d6154" />
              <stop offset="0.42" stopColor="#2b2723" />
              <stop offset="1" stopColor="#100f0e" />
            </linearGradient>
            <radialGradient id="iris-ember" cx="48%" cy="42%" r="62%">
              <stop offset="0" stopColor="#ffe2aa" />
              <stop offset="0.15" stopColor="#ffae62" />
              <stop offset="0.48" stopColor="#e85d32" />
              <stop offset="1" stopColor="#67271b" />
            </radialGradient>
            <filter id="iris-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="12" />
            </filter>
            <clipPath id="iris-clip">
                <circle className="iris__clip" cx="300" cy="300" r="248" />
            </clipPath>
          </defs>

          <circle className="iris__rim" cx="300" cy="300" r="286" />
          <circle className="iris__rim-inner" cx="300" cy="300" r="270" />
          <circle
            className="iris__arc"
            cx="300"
            cy="300"
            r="278"
            transform="rotate(-118 300 300)"
          />
          <g className="iris__markers" transform="translate(300 300)">
            {markerAngles.map((angle, index) => (
              <line
                key={angle}
                x1="0"
                y1="-266"
                x2="0"
                y2={index % 4 === 0 ? '-250' : '-258'}
                transform={`rotate(${angle})`}
              />
            ))}
          </g>

          <g clipPath="url(#iris-clip)">
            <g className="iris__visual">
              <circle cx="300" cy="300" r="252" fill="url(#iris-housing)" />
              <circle className="iris__inner-ring" cx="300" cy="300" r="229" />
              <circle className="iris__inner-ring iris__inner-ring--fine" cx="300" cy="300" r="212" />

              <g className="iris__parallax">
                <g className="iris__blade-pack">
                  {bladeAngles.map((angle) => (
                    <path
                      key={angle}
                      d="M300 300 C252 280 232 224 245 170 C253 136 272 108 289 83 C319 133 339 214 300 300Z"
                      fill="url(#iris-blade)"
                      stroke="#75685b"
                      strokeOpacity="0.42"
                      strokeWidth="1.5"
                      transform={`rotate(${angle} 300 300)`}
                    />
                  ))}
                </g>

                <circle cx="300" cy="300" r="112" fill="#100f0e" />
                <circle cx="300" cy="300" r="101" fill="none" stroke="#5d5044" strokeWidth="1" />
                <circle
                  cx="300"
                  cy="300"
                  r="73"
                  fill="#ef703c"
                  opacity="0.6"
                  filter="url(#iris-glow)"
                />
                <g className="iris__core">
                  <circle cx="300" cy="300" r="66" fill="url(#iris-ember)" />
                  <circle cx="300" cy="300" r="26" fill="#17100d" />
                  <circle cx="291" cy="289" r="6" fill="#fff0d4" opacity="0.92" />
                  <path
                    d="M300 268 C307 281 311 291 311 300 C311 309 307 319 300 332 C293 319 289 309 289 300 C289 291 293 281 300 268Z"
                    fill="#29150f"
                    opacity="0.9"
                  />
                </g>
              </g>
            </g>
          </g>

          <circle className="iris__face-ring" cx="300" cy="300" r="247" />
        </svg>

        <h1 className="hero__name" id="hero-name" aria-label="Dinesh Kumar">
          <span className="hero__name-visual" aria-hidden="true">
            {nameLines.map((line, lineIndex) => (
              <span
                className={`hero__line${lineIndex === 1 ? ' hero__line--outline' : ''}`}
                key={line}
              >
                {Array.from(line).map((letter, index) => (
                  <span className="hero__letter" key={`${line}-${index}`}>
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h1>

        <p className="hero__motto">
          <span>Driven to Create.</span>
          <span>
            Built to <em>Evolve.</em>
          </span>
        </p>
      </div>
    </section>
  );
}
