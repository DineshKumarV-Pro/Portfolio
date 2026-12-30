/**
 * Exact port of Dinesh Kumar's SVG liquid gooey filter utility
 * (reference-evidence/05-JAVASCRIPT/bundles/d14afb1aa28b1a82-1od7dwny6bffh.js & 19e472af64fa3cfd-1esfjtvzl8u0t.js).
 *
 * Uses `<feGaussianBlur>` + `<feColorMatrix>` alpha-thresholding (not displacement)
 * with dynamic bounding-box padding (`pad = 2.5`) and `color-mix()` tinting from `--liquid-from`.
 */

const SVG_NS = "http://www.w3.org/2000/svg";
const BASE_ID = "liquid";
const MAX_REF = 40;
const WHITE_REF = 8;
const EXP = 1.6;
const MIN_BLUR = 2;
const MAX_BLUR = 16;
const PAD = 3;
const EPS = 0.25;

let filterCounter = 0;

function computeMatrix(blur: number, max: number): string {
  const scaled = Math.max(blur * (MAX_REF / Math.max(max, 0.01)), 0.01);
  const offsetBase = Math.min(0.42, 0.5 * Math.min(1, 0.19 + 5.3 / scaled));
  const alphaSlope = 24 - 18 * Math.min(1, blur / Math.max(max, 0.01));
  const alphaOffset = 0.5 - alphaSlope * offsetBase;
  return `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${alphaSlope.toFixed(3)} ${alphaOffset.toFixed(3)}`;
}

function computeTintColor(blur: number, max: number): string {
  const ratio = Math.min(1, blur / ((WHITE_REF * max) / MAX_REF));
  return `color-mix(in srgb, var(--liquid-from) ${(ratio * 100).toFixed(1)}%, currentColor)`;
}

function ensureBaseFilter(): SVGFilterElement {
  const existing = document.getElementById(BASE_ID);
  if (existing instanceof SVGFilterElement) return existing;

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "fx-defs");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");

  const filter = document.createElementNS(SVG_NS, "filter");
  filter.id = BASE_ID;
  filter.setAttribute("x", "-20%");
  filter.setAttribute("y", "-40%");
  filter.setAttribute("width", "140%");
  filter.setAttribute("height", "180%");
  filter.setAttribute("color-interpolation-filters", "sRGB");

  const blur = document.createElementNS(SVG_NS, "feGaussianBlur");
  blur.setAttribute("in", "SourceGraphic");
  blur.setAttribute("stdDeviation", "0");
  blur.setAttribute("result", "b");

  const matrix = document.createElementNS(SVG_NS, "feColorMatrix");
  matrix.setAttribute("in", "b");
  matrix.setAttribute("type", "matrix");
  matrix.setAttribute("values", "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10");

  filter.append(blur, matrix);
  svg.append(filter);
  document.body.append(svg);
  return filter;
}

export interface LiquidController {
  el: HTMLElement;
  refresh: () => void;
  setProgress: (progress: number) => void;
  setSharp: () => void;
  destroy: () => void;
}

export function attachLiquidHead(el: HTMLElement, em = 0.12): LiquidController {
  el.dataset.liquidHead = String(em);

  const base = ensureBaseFilter();
  const clone = base.cloneNode(true) as SVGFilterElement;
  clone.id = `${BASE_ID}-${++filterCounter}`;
  base.parentNode?.appendChild(clone);

  const blurNode = clone.querySelector("feGaussianBlur");
  const matrixNode = clone.querySelector("feColorMatrix");

  let max = MAX_BLUR;
  let last = -1;
  let applied = false;

  const updateRegion = () => {
    const fontSize = parseFloat(getComputedStyle(el).fontSize) || 16;
    max = Math.max(MIN_BLUR, Math.min(MAX_BLUR, em * fontSize));
    const padPx = max * PAD;
    const w = Math.max(1, el.offsetWidth);
    const h = Math.max(1, el.offsetHeight);
    clone.setAttribute("x", (-padPx / w).toFixed(4));
    clone.setAttribute("width", (1 + (2 * padPx) / w).toFixed(4));
    clone.setAttribute("y", (-padPx / h).toFixed(4));
    clone.setAttribute("height", (1 + (2 * padPx) / h).toFixed(4));
    last = -1;
  };

  const applyBlur = (raw: number) => {
    const clamped = raw < EPS ? 0 : Math.min(max, raw);
    if (
      clamped === last ||
      (last >= 0 && Math.abs(clamped - last) < EPS && clamped !== 0 && clamped !== max)
    ) {
      return;
    }

    el.style.setProperty("--liquid", clamped.toFixed(2));
    last = clamped;

    if (clamped === 0) {
      el.style.filter = "none";
      el.style.color = "";
      el.style.willChange = "";
      applied = false;
      return;
    }

    if (!applied) {
      el.style.filter = `url(#${clone.id})`;
      el.style.willChange = "filter";
      applied = true;
    }

    blurNode?.setAttribute("stdDeviation", clamped.toFixed(2));
    matrixNode?.setAttribute("values", computeMatrix(clamped, max));
    el.style.color = computeTintColor(clamped, max);
  };

  updateRegion();

  return {
    el,
    refresh: updateRegion,
    setProgress: (progress: number) => {
      const p = Math.min(1, Math.max(0, progress));
      applyBlur(p >= 1 ? 0 : max * Math.pow(1 - p, EXP));
    },
    setSharp: () => applyBlur(0),
    destroy: () => {
      clone.remove();
      el.style.removeProperty("--liquid");
      el.style.filter = "";
      el.style.color = "";
      el.style.willChange = "";
      delete el.dataset.liquidHead;
    },
  };
}
