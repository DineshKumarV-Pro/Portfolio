"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import type { HeaderLocale, HeaderNavItem } from "./header-data";
import { isNavItemActive } from "./header-data";

const MOBILE_MEDIA = "(max-width: 809.98px)";
const FOCUSABLE_SELECTOR = "a[href], button:not([disabled])";
const emptySubscribe = () => () => {};

interface MobileMenuProps {
  items: readonly HeaderNavItem[];
  locale: HeaderLocale;
  navAriaLabel: string;
  buttonLabel: string;
  availability: string;
  email: string;
}

export function MobileMenu({
  items,
  locale,
  navAriaLabel,
  buttonLabel,
  availability,
  email,
}: MobileMenuProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const cleanupsRef = useRef<Array<() => void>>([]);
  const closeTimerRef = useRef<number | null>(null);
  const pathname = usePathname();

  const runCleanups = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    const cleanups = cleanupsRef.current.splice(0).reverse();
    for (const fn of cleanups) fn();
  }, []);

  const closeMenu = useCallback(
    ({ instant = false, focus = false }: { instant?: boolean; focus?: boolean } = {}) => {
      const el = menuRef.current;
      if (!el || el.hidden) return;
      setOpen(false);
      if (focus) buttonRef.current?.focus({ preventScroll: true });

      const finish = () => {
        el.hidden = true;
        el.classList.remove("is-open", "is-closing");
        runCleanups();
      };

      if (instant) {
        finish();
        return;
      }

      el.classList.remove("is-open");
      el.classList.add("is-closing");
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 220
        : 460;
      closeTimerRef.current = window.setTimeout(finish, delay);
    },
    [runCleanups]
  );

  const openMenu = useCallback(() => {
    const el = menuRef.current;
    const header = buttonRef.current?.closest("header");
    if (!el || !header) return;

    runCleanups();
    el.classList.remove("is-closing");
    el.hidden = false;

    const root = document.documentElement;
    root.classList.add("menu-open");
    cleanupsRef.current.push(() => root.classList.remove("menu-open"));

    // Mark background siblings inert while the menu overlay is open
    for (let node: HTMLElement | null = header; node.parentElement; node = node.parentElement) {
      for (const sibling of node.parentElement.children) {
        if (
          sibling !== node &&
          sibling !== el &&
          !sibling.contains(el) &&
          sibling instanceof HTMLElement &&
          !sibling.inert &&
          !sibling.matches("script, style, link")
        ) {
          sibling.inert = true;
          cleanupsRef.current.push(() => {
            sibling.inert = false;
          });
        }
      }
      if (node.parentElement === document.body) break;
    }

    // Force reflow so transition starts cleanly from closed state
    void el.offsetWidth;
    el.classList.add("is-open");
    setOpen(true);
  }, [runCleanups]);

  // Close instantly on route changes
  useEffect(() => {
    closeMenu({ instant: true });
  }, [pathname, closeMenu]);

  // Cleanup on unmount
  useEffect(() => () => runCleanups(), [runCleanups]);

  // Escape key, Tab focus trap, popstate, and viewport resize handling
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu({ focus: true });
        return;
      }
      if (event.key !== "Tab") return;

      const header = buttonRef.current?.closest("header");
      const focusable = [
        ...(header?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? []),
        ...(menuRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR) ?? []),
      ].filter((node) => node.getClientRects().length > 0);

      if (!focusable.length) return;
      event.preventDefault();

      const currentIndex = focusable.indexOf(document.activeElement as HTMLElement);
      const step = event.shiftKey ? -1 : 1;
      const nextIndex =
        currentIndex < 0
          ? event.shiftKey
            ? focusable.length - 1
            : 0
          : (currentIndex + step + focusable.length) % focusable.length;
      focusable[nextIndex]?.focus();
    };

    const onPopState = () => closeMenu({ instant: true });
    const mq = window.matchMedia(MOBILE_MEDIA);
    const onMqChange = () => {
      if (!mq.matches) closeMenu({ instant: true });
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    mq.addEventListener("change", onMqChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
      mq.removeEventListener("change", onMqChange);
    };
  }, [open, closeMenu]);

  // Signal menu readiness and preload display font for per-letter flash
  useEffect(() => {
    document.documentElement.classList.add("menu-ready");
    if (!window.matchMedia(MOBILE_MEDIA).matches) return;
    document.fonts?.load('400 1em "lekick-regular"').catch(() => {});
  }, []);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="burger"
        aria-label={buttonLabel}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => (open ? closeMenu() : openMenu())}
      >
        <span className="burger__in">
          <span className="burger__line" />
          <span className="burger__line" />
        </span>
      </button>

      {mounted &&
        createPortal(
          <div id={menuId} ref={menuRef} className="mn" hidden>
            <div className="mn__wipe">
              <div className="mn__body" data-lenis-prevent="">
                <div className="mn__ground" aria-hidden="true" />
                <nav
                  className="mn__nav"
                  aria-label={navAriaLabel}
                  lang={locale === "pl" ? "pl" : undefined}
                >
                  <ul className="mn__list">
                    {items.map((item, itemIndex) => {
                      const active = isNavItemActive(pathname, item.href);
                      return (
                        <li
                          key={item.href}
                          className="mn__item"
                          style={{ "--i": itemIndex } as CSSProperties}
                        >
                          <Link
                            className="mn__a"
                            href={item.href}
                            lang={item.lang}
                            hrefLang={item.lang}
                            aria-current={active ? "page" : undefined}
                            onClick={() => closeMenu()}
                          >
                            <span className="mn__line">
                              <span className="mn__word">
                                <span className="sr-only">{item.label}</span>
                                <span className="mn__t" aria-hidden="true">
                                  {[...item.label].map((char, charIndex) => (
                                    <span
                                      key={charIndex}
                                      className="mn__c"
                                      style={{ "--j": charIndex } as CSSProperties}
                                    >
                                      <span className="mn__b">{char}</span>
                                      <span className="mn__k">{char}</span>
                                    </span>
                                  ))}
                                </span>
                                {item.count !== undefined && (
                                  <sup className="mn__count">({item.count})</sup>
                                )}
                              </span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
                <div
                  className="mn__foot"
                  lang={locale === "pl" ? "en" : undefined}
                >
                  <p className="mn__status">
                    <span className="mn__dot" aria-hidden="true" />
                    {availability}
                  </p>
                  <a className="mn__mail" href={`mailto:${email}`}>
                    {email}
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
