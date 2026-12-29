export interface ServiceItem {
  slug: string;
  shortName: string;
  title: string;
  descriptionPrefix: string;
  descriptionUsd?: {
    amount: string;
    display: string;
  };
  descriptionSuffix?: string;
  pricePrefix: string;
  priceUsd: string;
  priceDisplay: string;
  priceSuffix: string;
  href: string;
}

export interface AudienceLink {
  label: string;
  href: string;
}

/**
 * Exact copy, currency hooks (`data-usd`), order, and links extracted from
 * reference-evidence/03-DOM/raw/services-242d73d4-rendered.html.
 */
export const SERVICES_PAGE_COPY = {
  heroTitle: "Design services",
  heroLead:
    "I design SaaS products and apps, design systems and websites, by the project or by the month, for agencies under their name too, and audit what you already have. From Poznań, with teams in the US and Europe.",
  heroCta: "Start a project",
  heroCtaHref: "/contact",
  listTitle: "What I do",
  seeServiceLabel: "See the service",
  moreTitle: "Who I work with",
  ctaTitle: "Have a project in mind?",
  ctaText:
    "Tell me two things about it and a rough budget. I reply within one working day.",
  ctaButton: "Start a project",
  ctaHref: "/contact",
} as const;

export const SERVICES_ITEMS: readonly ServiceItem[] = [
  {
    slug: "saas-product-design",
    shortName: "SaaS & product design",
    title: "SaaS Product Design",
    descriptionPrefix:
      "I design SaaS products and apps from the first flow to the last edge case: research, UX, the interface and a prototype that proves it. Often in code, always with the people who will build it.",
    pricePrefix: "From ",
    priceUsd: "8000",
    priceDisplay: "$8,000",
    priceSuffix: " · 2–4 weeks",
    href: "/services/saas-product-design",
  },
  {
    slug: "web-design",
    shortName: "Web design",
    title: "Website Design",
    descriptionPrefix:
      "I design websites with a point of view: art direction, motion and a build that holds up on every screen. Games publishers, a law firm, a Microsoft partner: each site starts from what its visitors came for.",
    pricePrefix: "From ",
    priceUsd: "10000",
    priceDisplay: "$10,000",
    priceSuffix: " · 4–8 weeks",
    href: "/services/web-design",
  },
  {
    slug: "design-for-agencies",
    shortName: "Design for agencies",
    title: "Design Partner for Agencies",
    descriptionPrefix:
      "I design for agencies, under your name or inside your team. You keep the client; I bring the product and web design your developers can build. So far with Assembly, WMC, zu.agency and Brandma.",
    pricePrefix: "At ",
    priceUsd: "650",
    priceDisplay: "$650",
    priceSuffix: " a day · white label",
    href: "/services/design-for-agencies",
  },
  {
    slug: "audit",
    shortName: "Website & product audit",
    title: "Website & Product Audit",
    descriptionPrefix:
      "A week-long audit of a site or a product you already have: how fast it is, who it shuts out and where visitors give up. You get the fixes in order of what they are worth, and a call to go through them.",
    pricePrefix: "Fixed price ",
    priceUsd: "3000",
    priceDisplay: "$3,000",
    priceSuffix: " · About a week · credited to a build",
    href: "/services/audit",
  },
  {
    slug: "product-design-sprint",
    shortName: "Product design sprint",
    title: "Product Design Sprint",
    descriptionPrefix:
      "One flow of your product, from the problem to a tested prototype your developers can build: the onboarding people drop out of, the dashboard in every demo, the workflow customers complain about. A fixed fee, agreed in writing before the work starts.",
    pricePrefix: "From ",
    priceUsd: "8000",
    priceDisplay: "$8,000",
    priceSuffix: " · 2–4 weeks",
    href: "/services/product-design-sprint",
  },
  {
    slug: "fractional-product-designer",
    shortName: "Fractional product designer",
    title: "Fractional Product Designer",
    descriptionPrefix:
      "A senior product designer who also codes, on your team for a set number of days every month, before you hire a full-time designer or instead of one. Product flows, the design system, new pages and prototypes in code, from ",
    descriptionUsd: {
      amount: "3200",
      display: "$3,200",
    },
    descriptionSuffix: " a month.",
    pricePrefix: "From ",
    priceUsd: "3200",
    priceDisplay: "$3,200",
    priceSuffix: " a month · 6, 10 or 14 days a month",
    href: "/services/fractional-product-designer",
  },
  {
    slug: "design-systems",
    shortName: "Design systems",
    title: "Design Systems",
    descriptionPrefix:
      "I build and rebuild design systems for SaaS products: tokens, components and documentation in Figma and in code, kept in step, with rules your designers, developers and AI coding agents can follow. An audit of the system you have, a rebuild of it, or a new one.",
    pricePrefix: "From ",
    priceUsd: "3000",
    priceDisplay: "$3,000",
    priceSuffix: "",
    href: "/services/design-systems",
  },
] as const;

export const SERVICES_AUDIENCES: readonly AudienceLink[] = [
  { label: "Funded startups", href: "/for/funded-startups" },
  { label: "US companies", href: "/for/us-companies" },
] as const;

export const SERVICES_ITEM_LIST_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Design services",
  numberOfItems: SERVICES_ITEMS.length,
  itemListElement: SERVICES_ITEMS.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.title,
    url: `https://melon.studio${item.href}`,
  })),
} as const;
