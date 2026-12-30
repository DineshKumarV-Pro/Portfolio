"use client";

import { useEffect, useRef, useState } from "react";

const COPY_LABEL = "Copy link";
const COPIED_LABEL = "Link copied";
const FAILED_LABEL = "Copy failed";

/**
 * Exact copy-link button reconstructed from Dinesh Kumar bundle module 44196
 * (43afc0d5e047b899-36wl3hzfvsw2e.js).
 */
export function InsightsCopyLink() {
  const [label, setLabel] = useState(COPY_LABEL);
  const timerRef = useRef<number | undefined>(undefined);

  async function handleCopy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${window.location.pathname}`
      );
      ok = true;
    } catch {
      ok = false;
    }
    setLabel(ok ? COPIED_LABEL : FAILED_LABEL);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setLabel(COPY_LABEL), 1600);
  }

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  return (
    <button
      className="pp-copy"
      type="button"
      aria-live="polite"
      onClick={handleCopy}
    >
      {label}
    </button>
  );
}
