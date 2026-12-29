"use client";

import { useEffect, useRef, useState } from "react";
import "./cookie-settings.css";

type ConsentState = "granted" | "denied" | null;

const COOKIE_NAME = "melon_consent";

function readConsent(): ConsentState {
  if (typeof document === "undefined") return null;
  for (const part of document.cookie.split(";")) {
    const [k, v] = part.trim().split("=");
    if (k === COOKIE_NAME && (v === "granted" || v === "denied")) {
      return v;
    }
  }
  return null;
}

function writeConsent(value: "granted" | "denied") {
  const secure =
    typeof location !== "undefined" && location.protocol === "https:"
      ? "; Secure"
      : "";
  document.cookie = `${COOKIE_NAME}=${value}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
}

export function CookieSettingsButton() {
  const [open, setOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const [choice, setChoice] = useState<ConsentState>(null);
  const [status, setStatus] = useState("");
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openDialog = () => {
    setChoice(readConsent());
    setOpen(true);
    requestAnimationFrame(() => {
      setEntered(true);
      dialogRef.current?.focus();
    });
  };

  const closeDialog = () => {
    setEntered(false);
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  const choose = (val: "granted" | "denied") => {
    writeConsent(val);
    setChoice(val);
    setStatus("Choice saved");
    closeDialog();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDialog();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="f-u f-foot__btn"
        onClick={openDialog}
      >
        Cookie settings
      </button>

      <p className="sr-only" role="status">
        {status}
      </p>

      {open && (
        <div
          ref={dialogRef}
          className={entered ? "ck is-in" : "ck"}
          role="dialog"
          aria-modal="false"
          aria-labelledby="ck-label"
          aria-describedby="ck-text"
          tabIndex={-1}
          onTransitionEnd={(e) => {
            if (
              e.target === dialogRef.current &&
              e.propertyName === "clip-path" &&
              !entered
            ) {
              setOpen(false);
              triggerRef.current?.focus();
            }
          }}
        >
          <p className="sr-only" id="ck-label">
            Cookies
          </p>
          <p className="ck__text" id="ck-text">
            Analytics cookies, only if you agree.
          </p>
          {choice && (
            <p className="ck__state">
              {choice === "granted"
                ? "Analytics is on."
                : "Analytics is off."}
            </p>
          )}
          <div className="ck__actions">
            <button
              type="button"
              className="ck__btn"
              aria-pressed={choice === "granted"}
              onClick={() => choose("granted")}
            >
              Accept
            </button>
            <button
              type="button"
              className="ck__btn"
              aria-pressed={choice === "denied"}
              onClick={() => choose("denied")}
            >
              Decline
            </button>
          </div>
          <a className="ck__more f-u" href="/cookies" onClick={closeDialog}>
            Cookie policy
          </a>
          <button
            type="button"
            className="ck__close"
            aria-label="Close"
            onClick={closeDialog}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
