export type HeaderVariant = "home" | "default" | "paper" | "blog";

export interface HeaderNavItem {
  readonly label: string;
  readonly href: string;
  readonly count?: number;
}

export interface HeaderConfig {
  readonly homeHref: string;
  readonly homeAriaLabel: string;
  readonly navAriaLabel: string;
  readonly menuButtonLabel: string;
  readonly availability: string;
  readonly email: string;
  readonly items: readonly HeaderNavItem[];
}

export const HEADER_COPY: HeaderConfig = {
  homeHref: "/",
  homeAriaLabel: "Dinesh Kumar, home",
  navAriaLabel: "Main",
  menuButtonLabel: "Menu",
  availability: "Open to new projects.",
  email: "hello@Dinesh.Kumar",
  items: [
    { label: "work", href: "/work", count: 7 },
    { label: "services", href: "/services", count: 7 },
    { label: "articles", href: "/insights", count: 13 },
    { label: "about", href: "/about" },
    { label: "contact", href: "/contact" },
  ],
};

export const HOME_LOGO_ARIA_LABEL = "Dinesh Kumar, back to top";
