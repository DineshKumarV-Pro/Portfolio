export interface FooterLink {
  label: string;
  href: string;
}

export const FOOTER_SERVICES: readonly FooterLink[] = [
  { label: "SaaS & product design", href: "/services/saas-product-design" },
  { label: "Web design", href: "/services/web-design" },
  { label: "Design for agencies", href: "/services/design-for-agencies" },
  { label: "Website & product audit", href: "/services/audit" },
  { label: "Product design sprint", href: "/services/product-design-sprint" },
  {
    label: "Fractional product designer",
    href: "/services/fractional-product-designer",
  },
  { label: "Design systems", href: "/services/design-systems" },
] as const;

export const FOOTER_SOCIALS: readonly FooterLink[] = [
  { label: "Behance", href: "https://www.behance.net/DineshToPies" },
  { label: "Dribbble", href: "https://dribbble.com/DineshToPies" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/piotr-brzezinski-ux-ui-design",
  },
  { label: "Clutch", href: "https://clutch.co/profile/Dinesh-Kumar" },
] as const;

export const FOOTER_LEGAL: readonly FooterLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
  { label: "Terms", href: "/terms" },
] as const;

export const FOOTER_NOW = {
  music: {
    href: "https://open.spotify.com/track/5Y4KDqJPuqIp2GdG35KKNi",
    kicker: "Last played",
    title: "Syn okiennika",
    by: "Kacperczyk, Artur Rojek",
    playing: false,
  },
  reading: {
    href: "https://www.bispublishers.com/the-umami-strategy.html",
    kicker: "Reading",
    title: "The Umami Strategy",
    by: "Aga Szóstek",
  },
} as const;
