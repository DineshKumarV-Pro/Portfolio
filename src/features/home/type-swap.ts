/**
 * Exact port of Melon Studio's `type-swap` (`ts-locked`) character/word splitting
 * and width-locking utility (reference-evidence/05-JAVASCRIPT/bundles/43afc0d5e047b899-36wl3hzfvsw2e.js).
 *
 * Splits text nodes into `.ts-w` (word) and `.ts-c` (character) spans, measures each
 * character's natural rendered width, locks it via `--ts-w` to eliminate layout shift,
 * and swaps hovered characters into `lekick-regular` (`.is-alt`) with a 1s leave cooldown.
 */

interface SplitRecord {
  node: Text;
  parts: (Text | HTMLSpanElement)[];
}

interface SwapEntry {
  el: HTMLElement;
  chars: HTMLSpanElement[];
  splits: SplitRecord[];
  label: string | null;
  hot: HTMLSpanElement | null;
  locked: boolean;
  leaveTimers: Map<HTMLSpanElement, number>;
  abort: AbortController;
}

const REGISTRY = new WeakMap<HTMLElement, SwapEntry>();

function clearCharTimer(entry: SwapEntry, char: HTMLSpanElement) {
  const id = entry.leaveTimers.get(char);
  if (id !== undefined) {
    window.clearTimeout(id);
    entry.leaveTimers.delete(char);
  }
}

function setHotChar(entry: SwapEntry, next: HTMLSpanElement | null) {
  if (next === entry.hot) return;

  if (entry.hot) {
    const prev = entry.hot;
    clearCharTimer(entry, prev);
    const id = window.setTimeout(() => {
      prev.classList.remove("is-alt");
      entry.leaveTimers.delete(prev);
    }, 1000);
    entry.leaveTimers.set(prev, id);
  }

  entry.hot = next;
  if (next) {
    clearCharTimer(entry, next);
    next.classList.add("is-alt");
  }
}

export function lockWidths(entries: SwapEntry[]) {
  if (!entries.length) return;

  const scales = entries.map((entry) => {
    const rectW = entry.el.getBoundingClientRect().width;
    const offsetW = entry.el.offsetWidth;
    const ratio = offsetW ? rectW / offsetW : 1;
    return Math.abs(ratio - 1) < 0.01 ? 1 : ratio;
  });

  for (const entry of entries) {
    entry.el.classList.add("ts-measure");
  }

  const widths = entries.map((entry, i) =>
    entry.chars.map((char) => char.getBoundingClientRect().width / scales[i]),
  );

  for (const entry of entries) {
    entry.el.classList.remove("ts-measure");
  }

  entries.forEach((entry, i) => {
    if (!widths[i].some((w) => w > 0)) {
      entry.locked = false;
      return;
    }

    entry.chars.forEach((char, j) => {
      char.style.setProperty("--ts-w", `${widths[i][j].toFixed(3)}px`);
      char.style.removeProperty("--ts-fit");
    });

    entry.el.classList.add("ts-locked");
    entry.locked = true;
  });
}

function findCharAtPoint(
  el: HTMLElement,
  clientX: number,
  clientY: number,
): HTMLSpanElement | null {
  let hitWord: Element | null = null;
  for (const word of el.querySelectorAll(".ts-w")) {
    const r = word.getBoundingClientRect();
    if (
      clientY >= r.top &&
      clientY <= r.bottom &&
      clientX >= r.left &&
      clientX <= r.right
    ) {
      hitWord = word;
      break;
    }
  }
  if (!hitWord) return null;

  for (const child of hitWord.children) {
    const r = child.getBoundingClientRect();
    if (clientX >= r.left && clientX < r.right) {
      return child as HTMLSpanElement;
    }
  }
  return null;
}

export function attachTypeSwap(
  el: HTMLElement,
  signal: AbortSignal,
  mode: "char" | "word" = "char",
): SwapEntry | null {
  if (REGISTRY.has(el)) return REGISTRY.get(el) ?? null;

  const originalLabel = el.getAttribute("aria-label");
  if (!originalLabel) {
    const text = (el.textContent ?? "").trim().replace(/\s+/g, " ");
    if (text) el.setAttribute("aria-label", text);
  }

  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    // Skip whitespace-only text nodes outside words
    if (node.textContent && node.textContent.trim().length > 0) {
      textNodes.push(node);
    }
  }

  const splits: SplitRecord[] = textNodes.map((node) => {
    const parts: (Text | HTMLSpanElement)[] = [];
    const segments = (node.textContent ?? "").split(/([^\S\u00a0]+)/);

    for (const seg of segments) {
      if (!seg) continue;
      if (/^[^\S\u00a0]+$/.test(seg)) {
        parts.push(document.createTextNode(" "));
        continue;
      }

      if (mode === "word") {
        // Word-level lock wrapper (preserves existing inline elements such as .f-face)
        const wordSpan = document.createElement("span");
        wordSpan.className = "ts-w";
        wordSpan.setAttribute("aria-hidden", "true");
        wordSpan.textContent = seg;
        parts.push(wordSpan);
      } else {
        const wordSpan = document.createElement("span");
        wordSpan.className = "ts-w";
        wordSpan.setAttribute("aria-hidden", "true");
        for (const ch of seg) {
          const charSpan = document.createElement("span");
          charSpan.className = "ts-c";
          charSpan.textContent = ch;
          wordSpan.append(charSpan);
        }
        parts.push(wordSpan);
      }
    }

    node.replaceWith(...parts);
    return { node, parts };
  });

  const entry: SwapEntry = {
    el,
    chars: Array.from(el.querySelectorAll<HTMLSpanElement>(".ts-c")),
    splits,
    label: originalLabel,
    hot: null,
    locked: false,
    leaveTimers: new Map(),
    abort: new AbortController(),
  };

  REGISTRY.set(el, entry);

  if (mode === "char") {
    const listenerOpts = { signal: AbortSignal.any([signal, entry.abort.signal]) };
    const onPointer = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse" && ev.pointerType !== "pen") return;
      if (!entry.locked) lockWidths([entry]);
      setHotChar(entry, findCharAtPoint(el, ev.clientX, ev.clientY));
    };
    el.addEventListener("pointerenter", onPointer, listenerOpts);
    el.addEventListener("pointermove", onPointer, listenerOpts);
    el.addEventListener("pointerleave", () => setHotChar(entry, null), listenerOpts);
  } else {
    el.classList.add("ts-locked");
    entry.locked = true;
  }

  return entry;
}

export function detachTypeSwap(entry: SwapEntry) {
  entry.abort.abort();
  for (const timer of entry.leaveTimers.values()) {
    window.clearTimeout(timer);
  }
  entry.leaveTimers.clear();
  entry.hot = null;

  for (const { node, parts } of entry.splits) {
    const first = parts[0];
    if (first?.parentNode) {
      first.parentNode.insertBefore(node, first);
    }
    for (const part of parts) {
      part.parentNode?.removeChild(part);
    }
  }

  entry.el.classList.remove("ts-locked", "ts-measure", "ts-measure-alt");
  if (entry.label === null) {
    entry.el.removeAttribute("aria-label");
  } else {
    entry.el.setAttribute("aria-label", entry.label);
  }

  REGISTRY.delete(entry.el);
}
