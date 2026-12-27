'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';

type AssetKey = 'hero' | 'wordmark' | 'logo' | 'earlySans' | 'geistMono';

const assetWeights: Record<AssetKey, number> = {
  hero: 121618,
  wordmark: 26421,
  logo: 44667,
  earlySans: 55588,
  geistMono: 23108,
};

async function trackAsset(url: string, key: AssetKey, weight: number, report: (key: AssetKey, loaded: number) => void) {
  try {
    const response = await fetch(url, { cache: 'force-cache' });
    if (!response.ok || !response.body) throw new Error(`Could not load ${url}`);
    const reader = response.body.getReader();
    let loaded = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      loaded += value.byteLength;
      report(key, Math.min(loaded, weight));
    }
    report(key, weight);
  } catch {
    // A failed request must not leave the loading screen stuck forever.
    report(key, weight);
  }
}

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'Loading' | 'Ready'>('Loading');
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const readinessRef = useRef<Promise<void> | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('preloader-active');
    const loaded: Record<AssetKey, number> = {
      hero: 0, wordmark: 0, logo: 0, earlySans: 0, geistMono: 0,
    };
    if (!readinessRef.current) {
      const heroImage = window.matchMedia('(max-width: 809.98px)').matches
        ? '/hero/hero-still-800.webp'
        : '/hero/hero-still-1600.webp';
      const heroWeight = heroImage.endsWith('800.webp') ? 73778 : assetWeights.hero;
      const weights = { ...assetWeights, hero: heroWeight };
      const totalWeight = Object.values(weights).reduce((sum, weight) => sum + weight, 0);
      const reportAsset = (key: AssetKey, bytes: number) => {
        loaded[key] = Math.max(loaded[key], bytes);
        const bytesReady = Object.values(loaded).reduce((sum, value) => sum + value, 0);
        setProgress(Math.min(100, Math.floor((bytesReady / totalWeight) * 100)));
      };
      readinessRef.current = Promise.all([
        trackAsset(heroImage, 'hero', heroWeight, reportAsset),
        trackAsset('/hero/dinesh-wordmark.svg', 'wordmark', weights.wordmark, reportAsset),
        trackAsset('/hero/Logo-dinesh-kumar.svg', 'logo', weights.logo, reportAsset),
        document.fonts.load('300 36px "Early Sans"').then(() => reportAsset('earlySans', weights.earlySans), () => reportAsset('earlySans', weights.earlySans)),
        document.fonts.load('400 96px "Geist Mono"').then(() => reportAsset('geistMono', weights.geistMono), () => reportAsset('geistMono', weights.geistMono)),
      ]).then(() => undefined);
    }

    let cancelled = false;
    let exit: gsap.core.Tween | undefined;
    readinessRef.current.then(() => {
      if (cancelled) return;
      setProgress(100);
      setStatus('Ready');
      const overlay = overlayRef.current;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setVisible(false);
        html.classList.remove('preloader-active');
        return;
      }
      html.dataset.preloaderReady = 'true';
      document.dispatchEvent(new Event('portfolio:preloader-ready'));
      if (!overlay) {
        setVisible(false);
        html.classList.remove('preloader-active');
        return;
      }
      exit = gsap.to(overlay, {
        yPercent: -100,
        duration: 0.85,
        ease: 'power3.inOut',
        onComplete: () => {
          setVisible(false);
          html.classList.remove('preloader-active');
        },
      });
    });

    return () => {
      cancelled = true;
      exit?.kill();
      html.classList.remove('preloader-active');
      delete html.dataset.preloaderReady;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`preloader${status === 'Ready' ? ' is-ready' : ''}`}
      ref={overlayRef}
      role="progressbar"
      aria-label="Loading portfolio"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      style={{ '--preloader-progress': `${progress}%` } as CSSProperties}
    >
      <div className="preloader__mark" aria-hidden="true">
        <Image className="preloader__mark-base" src="/hero/Logo-dinesh-kumar.svg" alt="" width={140} height={62} priority />
        <Image className="preloader__mark-reveal" src="/hero/Logo-dinesh-kumar.svg" alt="" width={140} height={62} priority />
      </div>
      <p className="preloader__status" aria-live="polite">{status}</p>
      <div className="preloader__counter" aria-hidden="true">
        <span>{String(progress).padStart(3, '0')}</span><small>%</small>
      </div>
      <div className="preloader__track" aria-hidden="true"><span /></div>
    </div>
  );
}
