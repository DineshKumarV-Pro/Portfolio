"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CONSENT_COOKIE_NAME,
  CONSENT_OPEN_EVENT,
} from "@/data/constants/consent";
import "./cookie-settings.css";

type ConsentState = "granted" | "denied" | null;

const COOKIE_NAME = CONSENT_COOKIE_NAME;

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
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openDialog = useCallback((returnTo?: HTMLElement | null) => {
    returnFocusRef.current = returnTo ?? triggerRef.current;
    setChoice(readConsent());
    setOpen(true);
    requestAnimationFrame(() => {
      setEntered(true);
      dialogRef.current?.focus();
    });
  }, []);

  const restoreFocus = useCallback(() => {
    const target = returnFocusRef.current ?? triggerRef.current;
    returnFocusRef.current = null;
    target?.focus();
  }, []);

  const closeDialog = useCallback(() => {
    setEntered(false);
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setOpen(false);
      restoreFocus();
    }
  }, [restoreFocus]);

  const choose = (val: "granted" | "denied") => {
    writeConsent(val);
    setChoice(val);
    setStatus("Choice saved");
    closeDialog();
  };

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<unknown>).detail;
      openDialog(detail instanceof HTMLElement ? detail : null);
    };
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
  }, [openDialog]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDialog();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closeDialog]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="f-u f-foot__btn"
        onClick={() => openDialog(triggerRef.current)}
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
              restoreFocus();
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
