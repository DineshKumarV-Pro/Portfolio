"use client";

import type { CSSProperties, MouseEvent } from "react";
import { useEffect, useState } from "react";
import { HERO_IDENTITY, HERO_NAV_ITEMS } from "@/lib/hero-content";

interface HeroHeaderProps {
  onNavigate?: (href: string) => void;
}

export function HeroHeader({ onNavigate }: HeroHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (menuOpen) {
      html.classList.add("menu-open");
    } else {
      html.classList.remove("menu-open");
    }
    return () => {
      html.classList.remove("menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onNavigate) onNavigate(href);
  };

  return (
    <>
      <header className="topbar is-blend">
        <a
          className="topbar__logo"
          href="#hero"
          data-nav="hero"
          aria-label={HERO_IDENTITY.logoLabel}
          onClick={(e) => handleLink(e, "#hero")}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={HERO_IDENTITY.logoSrc}
            alt={HERO_IDENTITY.logoAlt}
            loading="eager"
            width={114}
            height={50}
          />
        </a>

        <nav className="topbar__nav" aria-label="Main">
          {HERO_NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              className="f-u"
              href={item.href}
              onClick={(e) => handleLink(e, item.href)}
            >
              <span className="f-nav__in">{item.label}</span>
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="burger"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="burger__in">
            <span className="burger__line" />
            <span className="burger__line" />
          </span>
        </button>
      </header>

      {/* Inverted ink copy masked strictly inside the high-luminance top of the wordmark */}
      <div className="topbar-ink" aria-hidden="true">
        <div className="topbar-ink__bar">
          <span className="topbar__logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HERO_IDENTITY.logoSrc}
              alt=""
              loading="eager"
              width={114}
              height={50}
            />
          </span>
          <span className="topbar__nav">
            {HERO_NAV_ITEMS.map((item) => (
              <span key={item.label} className="f-u">
                <span className="f-nav__in">{item.label}</span>
              </span>
            ))}
          </span>
          <span className="burger">
            <span className="burger__in">
              <span className="burger__line" />
              <span className="burger__line" />
            </span>
          </span>
        </div>
      </div>

      {/* Full-screen mobile wipe menu */}
      <div
        id="mobile-menu"
        className={`mn ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="mn__wipe">
          <div className="mn__ground" />
        </div>
        <div className="mn__body">
          <nav className="mn__nav" aria-label="Mobile menu">
            <ul className="mn__list">
              {HERO_NAV_ITEMS.map((item, i) => (
                <li
                  key={item.label}
                  className="mn__item"
                  style={{ "--i": i } as CSSProperties}
                >
                  <a
                    className="mn__a"
                    href={item.href}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={(e) => handleLink(e, item.href)}
                  >
                    <span className="mn__line">
                      <span className="mn__word">{item.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mn__foot">
            <p className="mn__status">
              <span className="mn__dot" aria-hidden="true" />
              {HERO_IDENTITY.availability}
            </p>
            <p className="mn__loc">
              {HERO_IDENTITY.shortName} · {HERO_IDENTITY.location}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
