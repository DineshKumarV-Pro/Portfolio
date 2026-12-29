export type HeaderVariant = "home" | "default" | "paper" | "blog";
export type HeaderLocale = "en" | "pl";

export interface HeaderNavItem {
  readonly label: string;
  readonly href: string;
  readonly count?: number;
  readonly lang?: "en" | "pl";
}

export interface HeaderLocaleConfig {
  readonly locale: HeaderLocale;
  readonly homeHref: string;
  readonly homeAriaLabel: string;
  readonly navAriaLabel: string;
  readonly menuButtonLabel: string;
  readonly availability: string;
  readonly email: string;
  readonly items: readonly HeaderNavItem[];
}

export const HEADER_COPY: Record<HeaderLocale, HeaderLocaleConfig> = {
  en: {
    locale: "en",
    homeHref: "/",
    homeAriaLabel: "melon studio, home",
    navAriaLabel: "Main",
    menuButtonLabel: "Menu",
    availability: "Open to new projects.",
    email: "hello@melon.studio",
    items: [
      { label: "work", href: "/work", count: 7 },
      { label: "services", href: "/services", count: 7 },
      { label: "pricing", href: "/pricing" },
      { label: "articles", href: "/insights", count: 13 },
      { label: "about", href: "/about" },
      { label: "contact", href: "/contact" },
    ],
  },
  pl: {
    locale: "pl",
    homeHref: "/pl",
    homeAriaLabel: "melon studio, strona główna",
    navAriaLabel: "Menu główne",
    menuButtonLabel: "Menu",
    availability: "Open to new projects.",
    email: "hello@melon.studio",
    items: [
      { label: "work", href: "/work", count: 7, lang: "en" },
      { label: "usługi", href: "/pl/uslugi", count: 4 },
      { label: "cennik", href: "/pl/cennik" },
      { label: "articles", href: "/insights", count: 13, lang: "en" },
      { label: "about", href: "/about", lang: "en" },
      { label: "kontakt", href: "/pl/kontakt" },
    ],
  },
};

export const HOME_LOGO_ARIA_LABEL = "melon studio, back to top";

export function resolveHeaderLocale(pathname: string): HeaderLocale {
  return pathname === "/pl" || pathname.startsWith("/pl/") ? "pl" : "en";
}

export function resolveHeaderVariant(pathname: string): HeaderVariant {
  if (pathname === "/") return "home";
  if (pathname === "/about" || pathname === "/pl") return "paper";
  if (pathname === "/insights") return "blog";
  return "default";
}

export function isNavItemActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
