'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Preloader from './preloader';

const navigation = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

function PortfolioHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menuOpen);
    return () => document.documentElement.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <>
      <header className="topbar is-blend">
        <a className="topbar__logo" href="#hero" aria-label="Dinesh Kumar, back to top">
          <Image src="/hero/Logo-dinesh-kumar.svg" alt="Dinesh Kumar" width={110} height={50} priority />
        </a>
        <nav className="topbar__nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a className="f-u" href={item.href} key={item.label}>
              <span className="f-nav__in">{item.label}</span>
            </a>
          ))}
        </nav>
        <button
          className="burger"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="burger__line" />
          <span className="burger__line" />
        </button>
      </header>

      <div className="topbar-ink" aria-hidden="true">
        <div className="topbar-ink__bar">
          <span className="topbar__logo">
            <Image src="/hero/Logo-dinesh-kumar.svg" alt="" width={110} height={50} priority />
          </span>
          <span className="topbar__nav">
            {navigation.map((item) => <span className="f-nav__in" key={item.label}>{item.label}</span>)}
          </span>
          <span className="burger" />
        </div>
      </div>

      <div id="mobile-menu" className={`mn${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mn__wipe"><div className="mn__ground" /></div>
        <div className="mn__body">
          <nav className="mn__nav" aria-label="Mobile navigation">
            <ul className="mn__list">
              {navigation.map((item, index) => (
                <li className="mn__item" style={{ '--i': index } as CSSProperties} key={item.label}>
                  <a className="mn__a" href={item.href} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>
                    <span className="mn__line"><span className="mn__word">{item.label}</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mn__foot"><p className="mn__status">Dinesh Kumar</p></div>
        </div>
      </div>
    </>
  );
}

function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeZone = 'Asia/Kolkata';
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat('en-GB', {
      timeZone, hour: '2-digit', minute: '2-digit', hour12: false,
    }).format(new Date()));
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    let frame = 0;
    let width = 1;
    let height = 1;
    let pointerX = 0.5;
    let pointerY = 0.35;
    let targetX = pointerX;
    let targetY = pointerY;
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(bounds.width * 0.5));
      height = Math.max(1, Math.floor(bounds.height * 0.5));
      canvas.width = width;
      canvas.height = height;
    };
    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX / window.innerWidth;
      targetY = event.clientY / window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    const start = performance.now();
    const render = (now: number) => {
      const t = (now - start) * 0.00045;
      pointerX += (targetX - pointerX) * 0.04;
      pointerY += (targetY - pointerY) * 0.04;
      context.clearRect(0, 0, width, height);
      const blooms = [
        { x: width * (0.3 + Math.sin(t * 0.9) * 0.14 + (pointerX - 0.5) * 0.12), y: height * (0.28 + Math.cos(t * 0.7) * 0.08 + (pointerY - 0.35) * 0.08), radius: width * 0.42, middle: 'rgba(180, 0, 0, 0.16)', alpha: 'rgba(255, 38, 22, 0.34)', stop: 0.5 },
        { x: width * (0.72 + Math.cos(t * 0.65) * 0.12 - (pointerX - 0.5) * 0.08), y: height * (0.22 + Math.sin(t * 0.85) * 0.09), radius: width * 0.38, middle: 'rgba(165, 8, 8, 0.12)', alpha: 'rgba(255, 68, 48, 0.25)', stop: 0.55 },
      ];
      for (const bloom of blooms) {
        const gradient = context.createRadialGradient(bloom.x, bloom.y, 0, bloom.x, bloom.y, bloom.radius);
        gradient.addColorStop(0, bloom.alpha);
        gradient.addColorStop(bloom.stop, bloom.middle);
        gradient.addColorStop(1, 'rgba(15, 0, 0, 0)');
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
      }
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <>
      <section className="hero" id="hero" aria-label="Introduction">
        <div className="hero__inner">
          <div className="hero__logo-blend" aria-hidden="true"><div className="hero__wordmark" /></div>
          <div className="hero__silhouette" aria-hidden="true" />
          <div className="hero__gradient"><div className="hero__wave"><canvas ref={canvasRef} aria-hidden="true" /></div></div>
          <h1 className="sr-only">Dinesh Kumar — personal portfolio</h1>
        </div>
        <div className="hero__fade" aria-hidden="true" />
      </section>
      <div className="atf-what-box">
        <div className="atf-what">
          <p className="atf-st">Dinesh Kumar<br />Personal portfolio.</p>
          <div className="atf-meta">
            <p className="atf-meta__l"><span className="atf-m"><span className="atf-m__in"><time className="f-clock">{time}</time> UTC+5:30 · India</span></span></p>
            <p className="atf-meta__l"><span className="atf-m"><span className="atf-m__in"><span className="atf-dot" aria-hidden="true" />Open To New Projects</span></span></p>
          </div>
        </div>
      </div>
    </>
  );
}

export default function HeroExperience() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;
    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });
      lenis.on('scroll', ScrollTrigger.update);
      rafCallback = (time) => lenis?.raf(time * 1000);
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const scope = root.current;
    if (!scope) return;
    let onPreloaderReady: (() => void) | undefined;
    const context = gsap.context(() => {
      if (reducedMotion) return;
      const html = document.documentElement;
      let entranceStarted = false;
      onPreloaderReady = () => {
        if (entranceStarted) return;
        entranceStarted = true;
        delete html.dataset.preloaderReady;
        context.add(() => {
          const entrance = gsap.timeline();
          entrance.from('.hero__logo-blend, .hero__silhouette', { y: 28, opacity: 0, duration: 0.95, ease: 'power3.out', clearProps: 'opacity,transform' }, 0);
          entrance.from('.topbar__logo, .topbar__nav a', { y: -12, opacity: 0, duration: 0.65, stagger: 0.04, ease: 'power2.out', clearProps: 'opacity,transform' }, 0.06);
          entrance.from('.atf-st, .atf-meta__l', { y: 20, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', clearProps: 'opacity,transform' }, 0.14);
        });
      };
      document.addEventListener('portfolio:preloader-ready', onPreloaderReady);
      ScrollTrigger.create({
        trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true,
        onUpdate: ({ progress }) => {
          html.style.setProperty('--hero-y', `${(progress * 88).toFixed(1)}px`);
          html.style.setProperty('--hero-fade', progress.toFixed(3));
        },
      });
    }, scope);
    if (!reducedMotion && document.documentElement.dataset.preloaderReady === 'true') onPreloaderReady?.();

    const refresh = () => ScrollTrigger.refresh();
    void document.fonts.ready.then(refresh);
    window.addEventListener('resize', refresh);
    return () => {
      window.removeEventListener('resize', refresh);
      if (onPreloaderReady) document.removeEventListener('portfolio:preloader-ready', onPreloaderReady);
      context.revert();
      if (rafCallback) gsap.ticker.remove(rafCallback);
      lenis?.destroy();
      document.documentElement.style.removeProperty('--hero-y');
      document.documentElement.style.removeProperty('--hero-fade');
    };
  }, []);

  return <div className="portfolio-root" ref={root}><Preloader /><PortfolioHeader /><main id="main"><Hero /></main></div>;
}
