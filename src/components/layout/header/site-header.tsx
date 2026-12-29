"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import {
  HEADER_COPY,
  HOME_LOGO_ARIA_LABEL,
  isNavItemActive,
  resolveHeaderLocale,
  resolveHeaderVariant,
  type HeaderLocale,
  type HeaderVariant,
} from "./header-data";
import { HeaderEffects } from "./header-effects";
import { MobileMenu } from "./mobile-menu";

export interface SiteHeaderProps {
  variant?: HeaderVariant;
  locale?: HeaderLocale;
  showInkOverlay?: boolean;
}

export function SiteHeader({
  variant: variantProp,
  locale: localeProp,
  showInkOverlay = true,
}: SiteHeaderProps) {
  const pathname = usePathname() || "/";
  const headerRef = useRef<HTMLElement>(null);

  const locale = localeProp ?? resolveHeaderLocale(pathname);
  const variant = variantProp ?? resolveHeaderVariant(pathname);
  const copy = HEADER_COPY[locale];

  const isHome = variant === "home";
  const isBlog = variant === "blog";
  const isPaper = variant === "paper";

  const headerClassName = isHome
    ? "topbar"
    : isBlog
      ? "topbar bl-bar"
      : isPaper
        ? "topbar ew-bar is-paper"
        : "topbar ew-bar";

  const linkClassName = isHome ? "f-u" : isBlog ? "bl-u" : "f-u";

  const logoAriaLabel = isHome ? HOME_LOGO_ARIA_LABEL : copy.homeAriaLabel;
  const logoHref = isHome ? "#hero" : copy.homeHref;

  return (
    <>
      <header ref={headerRef} className={headerClassName}>
        <Link
          className="topbar__logo"
          href={logoHref}
          data-nav={isHome ? "hero" : undefined}
          aria-label={logoAriaLabel}
        >
          <Image
            src="/brand/Logo-dinesh-kumar.svg"
            alt="Dinesh Kumar"
            width={114}
            height={50}
            loading="eager"
            priority
            unoptimized
          />
        </Link>

        <nav className="topbar__nav" aria-label={copy.navAriaLabel}>
          {copy.items.map((item) => {
            const active = isNavItemActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                className={linkClassName}
                href={item.href}
                lang={item.lang}
                hrefLang={item.lang}
                aria-current={active ? "page" : undefined}
              >
                <span className="f-nav__in">
                  {item.label}
                  {item.count !== undefined && (
                    <sup className="count">{item.count}</sup>
                  )}
                </span>
              </Link>
            );
          })}
        </nav>

        <MobileMenu
          items={copy.items}
          locale={locale}
          navAriaLabel={copy.navAriaLabel}
          buttonLabel={copy.menuButtonLabel}
          availability={copy.availability}
          email={copy.email}
        />
      </header>

      {isHome && showInkOverlay && (
        <div className="topbar-ink" aria-hidden="true" inert>
          <div className="topbar-ink__bar">
            <span className="topbar__logo">
              <Image
                src="/brand/Logo-dinesh-kumar.svg"
                alt="Dinesh Kumar"
                width={114}
                height={50}
                loading="eager"
                unoptimized
              />
            </span>
            <span className="topbar__nav">
              {copy.items.map((item) => (
                <span key={item.href} className="f-u">
                  <span className="f-nav__in">
                    {item.label}
                    {item.count !== undefined && (
                      <sup className="count">{item.count}</sup>
                    )}
                  </span>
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
      )}

      <HeaderEffects headerRef={headerRef} isHome={isHome} />
    </>
  );
}
