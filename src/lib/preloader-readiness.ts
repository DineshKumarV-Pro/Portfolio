export type ReadinessWeights = {
  dom: number;
  fonts: number;
  boot: number;
  images: number;
  hero: number;
  ribbon: number;
};

export const READINESS_WEIGHTS: ReadinessWeights = {
  dom: 0.08,
  fonts: 0.17,
  boot: 0.2,
  images: 0.2,
  hero: 0.15,
  ribbon: 0.2,
};

export const PRELOADER_MAX_WAIT_MS = 3000;

export type ReadinessController = {
  dispose: () => void;
};

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    const done = () => resolve();
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
    img.src = src;
    if (img.complete) {
      resolve();
    }
  });
}

function getHeroStillSrc(): string {
  if (typeof window === "undefined") return "/hero/hero-still-1600.webp";
  return window.matchMedia("(min-width: 810px)").matches
    ? "/hero/hero-still-1600.webp"
    : "/hero/hero-still-800.webp";
}

function waitForImageElement(img: HTMLImageElement): Promise<void> {
  if (img.complete) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => resolve();
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  });
}

export function createReadinessTracker(
  onProgress: (value: number, allReady: boolean) => void
): ReadinessController {
  const state: Record<keyof ReadinessWeights, number> = {
    dom: 0,
    fonts: 0,
    boot: 0,
    images: 0,
    hero: 0,
    ribbon: 0,
  };

  let disposed = false;
  let forced = false;
  let raf1 = 0;
  let raf2 = 0;

  const isWorkRoute =
    typeof window !== "undefined" && /^\/work\/[^/]+\/?$/.test(window.location.pathname);

  const emit = () => {
    if (disposed) return;
    let total = 0;
    let allDone = true;
    (Object.keys(READINESS_WEIGHTS) as Array<keyof ReadinessWeights>).forEach((key) => {
      const value = state[key];
      total += value * READINESS_WEIGHTS[key];
      if (value < 1) allDone = false;
    });
    onProgress(Math.min(1, total), allDone || forced);
  };

  const setKey = (key: keyof ReadinessWeights, value: number) => {
    if (disposed || state[key] >= value) return;
    state[key] = Math.min(1, value);
    emit();
  };

  // 1. DOM readiness
  const onDomReady = () => setKey("dom", 1);
  if (document.readyState !== "loading") {
    setKey("dom", 1);
  } else {
    document.addEventListener("DOMContentLoaded", onDomReady, { once: true });
  }

  // 2. Webfonts readiness
  if ("fonts" in document && document.fonts?.ready) {
    document.fonts.ready.then(
      () => setKey("fonts", 1),
      () => setKey("fonts", 1)
    );
  } else {
    setKey("fonts", 1);
  }

  // 3. Initial hydration & paint frames (boot)
  raf1 = window.requestAnimationFrame(() => {
    raf2 = window.requestAnimationFrame(() => {
      setKey("boot", 1);
    });
  });

  // 4. Critical brand & above-the-fold images
  const criticalPromises: Promise<void>[] = [
    preloadImage("/hero/Logo-dinesh-kumar.svg"),
  ];
  if (!isWorkRoute) {
    criticalPromises.push(preloadImage("/hero/dinesh-wordmark.svg"));
  } else {
    const heroImg = document.querySelector<HTMLImageElement>(
      '.pj-hero img, img[fetchpriority="high"]'
    );
    if (heroImg) {
      criticalPromises.push(waitForImageElement(heroImg));
    }
  }

  let completedCritical = 0;
  const totalCritical = criticalPromises.length;
  criticalPromises.forEach((promise) => {
    promise.then(() => {
      completedCritical += 1;
      setKey("images", totalCritical > 0 ? completedCritical / totalCritical : 1);
    });
  });

  // 5. Hero still media (or immediately ready on /work/<slug>)
  if (isWorkRoute) {
    setKey("hero", 1);
  } else {
    preloadImage(getHeroStillSrc()).then(() => setKey("hero", 1));
  }

  // 6. Window load / wave canvas readiness (or immediately ready on /work/<slug>)
  const onWindowLoad = () => setKey("ribbon", 1);
  if (isWorkRoute || document.readyState === "complete") {
    setKey("ribbon", 1);
  } else {
    window.addEventListener("load", onWindowLoad, { once: true });
  }

  // Hard fallback timeout so users are never trapped behind the preloader
  const maxTimer = window.setTimeout(() => {
    forced = true;
    (Object.keys(READINESS_WEIGHTS) as Array<keyof ReadinessWeights>).forEach((key) => {
      state[key] = 1;
    });
    emit();
  }, PRELOADER_MAX_WAIT_MS);

  return {
    dispose: () => {
      disposed = true;
      window.clearTimeout(maxTimer);
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      document.removeEventListener("DOMContentLoaded", onDomReady);
      window.removeEventListener("load", onWindowLoad);
    },
  };
}
