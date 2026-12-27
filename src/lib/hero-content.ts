export interface NavItem {
  label: string;
  href: string;
}

export const HERO_IDENTITY = {
  name: "Dinesh Kumar",
  shortName: "Dk",
  location: "India",
  headline: "I engineer products and interfaces built to ship.",
  availability: "Open to new projects.",
  srTitle: "Dinesh Kumar (Dk) — Developer, Product Builder & Entrepreneur",
  logoSrc: "/hero/Logo-dinesh-kumar.svg",
  logoAlt: "Dinesh Kumar",
  logoLabel: "Dinesh Kumar, back to top",
} as const;

export const HERO_NAV_ITEMS: readonly NavItem[] = [
  { label: "work", href: "#work" },
  { label: "services", href: "#services" },
  { label: "pricing", href: "#pricing" },
  { label: "articles", href: "#insights" },
  { label: "about", href: "#about" },
  { label: "contact", href: "#contact" },
] as const;
