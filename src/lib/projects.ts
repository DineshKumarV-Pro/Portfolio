export interface ProjectTheme {
  heroBg: string;
  heroFg: string;
  sheetBg: string;
  sheetFg: string;
  accent?: string;
}

export interface ProjectCredit {
  role: string;
  name: string;
  url?: string;
}

export interface ProjectDeliverable {
  label: string;
  value: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectStorySection {
  id: string;
  number: string;
  label: string;
  heading: string;
  body: string[];
  layout?: "stack" | "split";
  splitImage?: ProjectImage;
  quote?: string;
  pairImages?: [ProjectImage, ProjectImage];
  trioImages?: [ProjectImage, ProjectImage, ProjectImage];
  wideImages?: ProjectImage[];
  deliverables?: ProjectDeliverable[];
}

export interface Project {
  slug: string;
  title: string;
  kind: string;
  year: string;
  caption: string;
  orderLabel: string;
  thumbnail: string;
  video: string;
  heroImage: string;
  role: string;
  client: string;
  clientUrl?: string;
  liveUrl?: string;
  credits: ProjectCredit[];
  services: string[];
  ctaServiceLabel: string;
  description: string;
  theme: ProjectTheme;
  sections: ProjectStorySection[];
}

/**
 * Last 4 projects from the live melon.studio Latest Work sequence (positions 4–7 of 7),
 * preserved in exact displayed order:
 * 4. Sawicki Legal
 * 5. Huuuge Games
 * 6. Interact
 * 7. HiProMine
 *
 * Replace entries here (and media under /public/media/) to swap in your own 4 projects
 * without modifying any section or detail-page components.
 */
export const PROJECTS: readonly Project[] = [
  {
    slug: "sawicki-legal",
    title: "Sawicki Legal",
    kind: "Law firm website",
    year: "2025",
    caption: "Law firm website, 2025",
    orderLabel: "01",
    thumbnail: "/media/projects/sawicki-legal/thumbnail.webp",
    video: "/media/video/sawicki-legal.webm",
    heroImage: "/media/story/sawicki-legal/01-hero.webp",
    role: "Product design",
    client: "Sawicki Legal",
    clientUrl: "https://www.sawickilegal.pl/",
    liveUrl: "https://www.sawickilegal.pl/",
    credits: [
      { role: "Agency", name: "zu.agency", url: "https://www.zu.agency/" },
    ],
    services: [
      "Web design",
      "Information architecture",
      "UI design",
      "Motion",
    ],
    ctaServiceLabel: "Website Design",
    description:
      "Sawicki Legal is a business law firm from Łódź working with founders, shareholders and family companies. On behalf of zu.agency I designed a website that starts from the situation a client is in, not from legal categories, and keeps a free consultation one click away.",
    theme: {
      heroBg: "oklch(24.7% 0.0749 260.78)",
      heroFg: "oklch(100% 0 0)",
      sheetBg: "oklch(100% 0 0)",
      sheetFg: "oklch(24.7% 0.0749 260.78)",
      accent: "#1652f0",
    },
    sections: [
      {
        id: "context",
        number: "01",
        label: "Context",
        heading: "Business law for founders and owners",
        body: [
          "Sawicki Legal advises entrepreneurs, shareholders and family-owned businesses through high-stakes transitions — disputes, restructuring, succession and day-to-day corporate governance.",
          "The existing site spoke in internal legal taxonomy. We reframed the entire experience around the real situations founders face when they search for help.",
        ],
        wideImages: [
          {
            src: "/media/story/sawicki-legal/01-hero.webp",
            alt: "Sawicki Legal website hero and primary navigation layout",
          },
        ],
      },
      {
        id: "challenge",
        number: "02",
        label: "Challenge",
        heading: "From legal categories to real problems",
        body: [
          "Business owners rarely arrive looking for a specific statute. They arrive trying to resolve a shareholder deadlock, protect a family business or sign an exit agreement without surprises.",
          "The structure needed to balance calm authority with immediate clarity — guiding each visitor to the right team and a direct consultation CTA.",
        ],
        pairImages: [
          {
            src: "/media/story/sawicki-legal/02-pair-a.webp",
            alt: "Sawicki Legal editorial overview layout",
          },
          {
            src: "/media/story/sawicki-legal/02-pair-b.webp",
            alt: "Sawicki Legal service categorization layout",
          },
        ],
        quote:
          "Founders search for a way out of a conflict, not for corporate law.",
        wideImages: [
          {
            src: "/media/story/sawicki-legal/02-wide.webp",
            alt: "Full-width view of Sawicki Legal problem-first page flow",
          },
        ],
      },
      {
        id: "approach",
        number: "03",
        label: "Approach",
        heading: "HUB pages built around situations",
        body: [
          "I grouped the services into HUB pages such as Business Conflicts and Family Businesses. Each HUB describes one business situation, lists the services that solve it, shows client opinions, the way the firm works and the questions people ask, then points to the other HUBs.",
          "Service pages go deeper on scope and process while keeping the free consultation action persistently accessible.",
        ],
        layout: "split",
        splitImage: {
          src: "/media/story/sawicki-legal/03-split.webp",
          alt: "Sawicki Legal Business Conflicts HUB page design",
        },
        trioImages: [
          {
            src: "/media/story/sawicki-legal/03-trio-a.webp",
            alt: "Sawicki Legal mobile HUB page screen",
          },
          {
            src: "/media/story/sawicki-legal/03-trio-b.webp",
            alt: "Sawicki Legal mobile service overview screen",
          },
          {
            src: "/media/story/sawicki-legal/03-trio-c.webp",
            alt: "Sawicki Legal mobile consultation flow screen",
          },
        ],
      },
      {
        id: "deliverables",
        number: "04",
        label: "Deliverables",
        heading: "What shipped",
        body: [
          "A complete modular site system handed off to the zu.agency team for Webflow development, designed for rapid editorial growth.",
        ],
        deliverables: [
          {
            label: "Pages",
            value:
              "Home, five HUB pages, service pages, Case Study, Blog, About, Contact",
          },
          {
            label: "Process",
            value:
              "Benchmark, information architecture, lo-fi and hi-fi design, review of the build",
          },
          {
            label: "Lead magnet",
            value:
              "A free guide for business partners, promoted in the top bar",
          },
          {
            label: "Brand",
            value:
              "Blue square markers, two-tone headlines, full wordmark in the footer",
          },
          {
            label: "Build",
            value: "Built in Webflow by the zu.agency team",
          },
        ],
        wideImages: [
          {
            src: "/media/story/sawicki-legal/04-wide.webp",
            alt: "Sawicki Legal deliverables and page template overview",
          },
        ],
      },
      {
        id: "design-system",
        number: "05",
        label: "Design system",
        heading: "A quiet system with one blue accent",
        body: [
          "Generous white space, crisp hairline dividers and a restrained typographic scale let legal content breathe without feeling dense or intimidating.",
        ],
        layout: "split",
        splitImage: {
          src: "/media/story/sawicki-legal/05-split.webp",
          alt: "Sawicki Legal typography and blue accent token usage",
        },
        pairImages: [
          {
            src: "/media/story/sawicki-legal/05-pair-a.webp",
            alt: "Sawicki Legal component grid and cards",
          },
          {
            src: "/media/story/sawicki-legal/05-pair-b.webp",
            alt: "Sawicki Legal footer wordmark and navigation",
          },
        ],
        quote:
          "One blue accent carries the whole identity, from the first label to the footer.",
        wideImages: [
          {
            src: "/media/story/sawicki-legal/05-wide.webp",
            alt: "Wide showcase of the complete Sawicki Legal design system",
          },
        ],
      },
      {
        id: "outcome",
        number: "06",
        label: "Outcome",
        heading: "A law firm that speaks business",
        body: [
          "The redesigned site gives Sawicki Legal a confident, approachable digital presence aligned with the founders and family companies it serves — turning complex legal offerings into clear paths toward a conversation.",
        ],
      },
    ],
  },
  {
    slug: "huuuge-games",
    title: "Huuuge Games",
    kind: "Games website",
    year: "2024",
    caption: "Games website, 2024",
    orderLabel: "02",
    thumbnail: "/media/projects/huuuge-games/thumbnail.webp",
    video: "/media/video/huuuge-games.webm",
    heroImage: "/media/story/huuuge-games/01-hero.webp",
    role: "Product design",
    client: "Huuuge Games",
    clientUrl: "https://huuugegames.com/",
    liveUrl: "https://huuugegames.com/",
    credits: [
      { role: "Agency", name: "WMC", url: "https://agencjawmc.pl/" },
      { role: "Agency", name: "Webmetric", url: "https://webmetric.com/" },
    ],
    services: ["Web design", "UI design", "Art direction", "Motion"],
    ctaServiceLabel: "Website Design",
    description:
      "Huuuge Games develops and publishes social casino games played around the world. I designed a corporate website that carries the playful energy of Huuuge Casino and Billionaire Casino into the company’s story.",
    theme: {
      heroBg: "oklch(11.9% 0.0208 275.14)",
      heroFg: "oklch(100% 0 0)",
      sheetBg: "oklch(94.9% 0 0)",
      sheetFg: "oklch(11.9% 0.0208 275.14)",
      accent: "#e30613",
    },
    sections: [
      {
        id: "context",
        number: "01",
        label: "Context",
        heading: "Social casino, built to play together",
        body: [
          "As a global free-to-play mobile gaming publisher, Huuuge Games needed a flagship website serving players, prospective talent, partners and investors from a single cohesive home.",
        ],
        wideImages: [
          {
            src: "/media/story/huuuge-games/01-hero.webp",
            alt: "Huuuge Games desktop and mobile website showcase",
          },
        ],
      },
      {
        id: "challenge",
        number: "02",
        label: "Challenge",
        heading: "Playful, but still a company site",
        body: [
          "The visual language had to feel unmistakably energetic and game-native without losing the credibility required of a publicly traded studio.",
        ],
        pairImages: [
          {
            src: "/media/story/huuuge-games/02-pair-a.webp",
            alt: "Huuuge Games dark game hero section",
          },
          {
            src: "/media/story/huuuge-games/02-pair-b.webp",
            alt: "Huuuge Games light corporate content layout",
          },
        ],
        quote:
          "The casino energy lives in the composition, not in the typography.",
        wideImages: [
          {
            src: "/media/story/huuuge-games/02-wide.webp",
            alt: "Full-width view of Huuuge Games flagship page composition",
          },
        ],
      },
      {
        id: "approach",
        number: "03",
        label: "Approach",
        heading: "Dark game worlds, light company pages",
        body: [
          "High-contrast transitions divide dark, vibrant game showcases from clean light editorial blocks carrying company news, careers and investor links.",
          "A single reusable game template powers both Huuuge Casino and Billionaire Casino.",
        ],
        layout: "split",
        splitImage: {
          src: "/media/story/huuuge-games/03-split.webp",
          alt: "Huuuge Games split showcasing game template layout",
        },
        trioImages: [
          {
            src: "/media/story/huuuge-games/03-trio-a.webp",
            alt: "Huuuge Games mobile home view",
          },
          {
            src: "/media/story/huuuge-games/03-trio-b.webp",
            alt: "Huuuge Games mobile game showcase",
          },
          {
            src: "/media/story/huuuge-games/03-trio-c.webp",
            alt: "Huuuge Games mobile news and navigation",
          },
        ],
      },
      {
        id: "deliverables",
        number: "04",
        label: "Deliverables",
        heading: "What shipped",
        body: [
          "End-to-end visual direction, responsive page templates and layered illustration guidance delivered for implementation by WMC and Webmetric.",
        ],
        deliverables: [
          {
            label: "Pages",
            value:
              "Home, Games, game page template, Company, Contact, News, Post, Search, 404",
          },
          {
            label: "Game pages",
            value: "Huuuge Casino and Billionaire Casino on one template",
          },
          {
            label: "Links out",
            value: "Investors, Careers, Player Support",
          },
          {
            label: "Brand",
            value: "Red H mark, red diagonal line, Roboto",
          },
          {
            label: "Illustration",
            value: "Chips, balls and emoji as floating page layers",
          },
          {
            label: "Build",
            value: "WMC agency and Webmetric, from my designs",
          },
        ],
        wideImages: [
          {
            src: "/media/story/huuuge-games/04-wide.webp",
            alt: "Wide overview of Huuuge Games page templates",
          },
        ],
      },
      {
        id: "details",
        number: "05",
        label: "Details",
        heading: "Fewer objects, plain copy",
        body: [
          "Floating chips and spheres frame key sections without overwhelming headlines, while direct copy keeps every audience focused on its next action.",
        ],
        layout: "split",
        splitImage: {
          src: "/media/story/huuuge-games/05-split.webp",
          alt: "Detail view of Huuuge Games floating layered assets",
        },
        pairImages: [
          {
            src: "/media/story/huuuge-games/05-pair-a.webp",
            alt: "Huuuge Games editorial cards and typography",
          },
          {
            src: "/media/story/huuuge-games/05-pair-b.webp",
            alt: "Huuuge Games contact and footer layout",
          },
        ],
        wideImages: [
          {
            src: "/media/story/huuuge-games/05-wide.webp",
            alt: "Full-width final showcase for Huuuge Games website",
          },
        ],
      },
      {
        id: "outcome",
        number: "06",
        label: "Outcome",
        heading: "One language for players and investors",
        body: [
          "The resulting platform balances playfulness and corporate clarity, uniting Huuuge’s flagship titles with the company’s wider story.",
        ],
      },
    ],
  },
  {
    slug: "ipg-interact",
    title: "Interact",
    kind: "Redesign concept",
    year: "2025",
    caption: "Redesign concept, 2025",
    orderLabel: "03",
    thumbnail: "/media/projects/ipg-interact/thumbnail.webp",
    video: "/media/video/ipg-interact.webm",
    heroImage: "/media/story/ipg-interact/01-hero.webp",
    role: "UX/UI design, ideation",
    client: "IPG Mediabrands",
    clientUrl: "https://www.omc.com/",
    credits: [],
    services: [
      "UX design",
      "UI design",
      "Ideation",
      "Design system",
      "Prototyping",
    ],
    ctaServiceLabel: "SaaS Product Design",
    description:
      "A redesign concept for Interact, IPG’s platform for designing and optimising media plans. I explored a new core — login, Home with an AI assistant, the Design Console and the Budget Optimizer — and the navigation that ties them together, in dark and light themes.",
    theme: {
      heroBg: "oklch(14.1% 0.0044 285.82)",
      heroFg: "oklch(98.5% 0 0)",
      sheetBg: "oklch(93.2% 0.0054 286.3)",
      sheetFg: "oklch(18.8% 0.006 285.81)",
      accent: "#ff4f37",
    },
    sections: [
      {
        id: "context",
        number: "01",
        label: "Context",
        heading: "Media planning in one product",
        body: [
          "Enterprise media teams jump between separate consoles for audience research, creative production, budget allocation and activation.",
          "This redesign concept explores how Interact can feel like one coherent workspace rather than a suite of loosely connected tools.",
        ],
        wideImages: [
          {
            src: "/media/story/ipg-interact/01-hero.webp",
            alt: "Interact dark and light theme split dashboard showcase",
          },
        ],
      },
      {
        id: "challenge",
        number: "02",
        label: "Challenge",
        heading: "One product instead of several tools",
        body: [
          "Each console carried dense controls and historical workflows. Unifying them required a predictable navigation spine and a clean token system capable of supporting both dark and light modes effortlessly.",
        ],
        pairImages: [
          {
            src: "/media/story/ipg-interact/02-pair-a.webp",
            alt: "Interact login and workspace entry concept",
          },
          {
            src: "/media/story/ipg-interact/02-pair-b.webp",
            alt: "Interact AI assistant Home screen layout",
          },
        ],
        quote:
          "One navigation model, one component library, two complete themes.",
        wideImages: [
          {
            src: "/media/story/ipg-interact/02-wide.webp",
            alt: "Wide view of Interact unified console workspace",
          },
        ],
      },
      {
        id: "approach",
        number: "03",
        label: "Approach",
        heading: "A grid you can see and feel",
        body: [
          "Built on Geist typography and a disciplined spatial grid, every screen pairs clear breadcrumbs with fast client and market switching and a persistent AI assistant side panel.",
        ],
        layout: "split",
        splitImage: {
          src: "/media/story/ipg-interact/03-split.webp",
          alt: "Interact spatial grid and Design Console detail",
        },
        trioImages: [
          {
            src: "/media/story/ipg-interact/03-trio-a.webp",
            alt: "Interact sidebar navigation state",
          },
          {
            src: "/media/story/ipg-interact/03-trio-b.webp",
            alt: "Interact Budget Optimizer panel view",
          },
          {
            src: "/media/story/ipg-interact/03-trio-c.webp",
            alt: "Interact search and command palette detail",
          },
        ],
      },
      {
        id: "deliverables",
        number: "04",
        label: "Deliverables",
        heading: "What I designed",
        body: [
          "Clickable prototypes spanning the core product flows in both dark and light appearances.",
        ],
        deliverables: [
          {
            label: "Screens",
            value: "Login, Home, Design Console, Budget Optimizer",
          },
          {
            label: "Navigation",
            value:
              "Main menu with search, breadcrumbs, client and market selectors",
          },
          {
            label: "Themes",
            value: "Dark and light, switched from the profile menu",
          },
          { label: "Type", value: "Geist" },
          {
            label: "Prototype",
            value: "Clickable flows: menus, breadcrumbs, theme switch",
          },
        ],
        wideImages: [
          {
            src: "/media/story/ipg-interact/04-wide.webp",
            alt: "Wide showcase of Interact core product screens",
          },
        ],
      },
      {
        id: "design-system",
        number: "05",
        label: "Design system",
        heading: "Dark and light from one source",
        body: [
          "Every surface, border and interactive state maps to semantic tokens so switching themes keeps visual hierarchy identical.",
        ],
        layout: "split",
        splitImage: {
          src: "/media/story/ipg-interact/05-split.webp",
          alt: "Interact semantic dark and light component states",
        },
        pairImages: [
          {
            src: "/media/story/ipg-interact/05-pair-a.webp",
            alt: "Interact dark mode console view",
          },
          {
            src: "/media/story/ipg-interact/05-pair-b.webp",
            alt: "Interact light mode console view",
          },
        ],
        quote:
          "The menu groups every console by what you do with it: Mine, Make, Manage.",
        wideImages: [
          {
            src: "/media/story/ipg-interact/05-wide.webp",
            alt: "Full-width overview of Interact dual-theme design system",
          },
        ],
      },
      {
        id: "outcome",
        number: "06",
        label: "Outcome",
        heading: "A concept for one product",
        body: [
          "The concept demonstrates how complex enterprise workflows can feel calm, fast and unified without sacrificing depth or keyboard speed.",
        ],
      },
    ],
  },
  {
    slug: "hipromine",
    title: "HiProMine",
    kind: "Home page design",
    year: "2025",
    caption: "Home page design, 2025",
    orderLabel: "04",
    thumbnail: "/media/projects/hipromine/thumbnail.webp",
    video: "/media/video/hipromine.webm",
    heroImage: "/media/story/hipromine/01-hero.webp",
    role: "Web design",
    client: "HiProMine",
    clientUrl: "https://hipromine.com/",
    liveUrl: "https://hipromine.com/",
    credits: [
      { role: "Agency", name: "Brandma", url: "https://brandma.pl/" },
    ],
    services: [
      "Web design",
      "Information architecture",
      "UI design",
      "Component library",
    ],
    ctaServiceLabel: "Design Partner for Agencies",
    description:
      "HiProMine produces insect-based feed ingredients and fertilisers from black soldier fly larvae. I designed the home page of its website, built on the brand identity by Brandma, with a mega menu that guides farm, pet-food, aquaculture and crop buyers to the right product by the animal being fed.",
    theme: {
      heroBg: "oklch(22% 0.03 155)",
      heroFg: "oklch(96% 0.01 155)",
      sheetBg: "oklch(97.2% 0.012 100)",
      sheetFg: "oklch(22% 0.03 155)",
      accent: "#eab308",
    },
    sections: [
      {
        id: "context",
        number: "01",
        label: "Context",
        heading: "Insect protein for feed and pet food",
        body: [
          "HiProMine turns black soldier fly larvae into sustainable nutrition components for livestock, pets, aquaculture and agriculture.",
          "Building on Brandma’s visual identity, the home page needed to turn deep biotech credibility into a clear B2B storefront.",
        ],
        wideImages: [
          {
            src: "/media/story/hipromine/01-hero.webp",
            alt: "HiProMine desktop and mobile home page showcase",
          },
        ],
      },
      {
        id: "challenge",
        number: "02",
        label: "Challenge",
        heading: "One raw material, many markets",
        body: [
          "Different buyers care about completely different outcomes — from aquaculture feed performance to sustainable pet nutrition and soil health.",
        ],
        pairImages: [
          {
            src: "/media/story/hipromine/02-pair-a.webp",
            alt: "HiProMine market segmentation blocks",
          },
          {
            src: "/media/story/hipromine/02-pair-b.webp",
            alt: "HiProMine product presentation layout",
          },
        ],
        quote:
          "Start from the animal being fed, then introduce the product that fits it.",
        wideImages: [
          {
            src: "/media/story/hipromine/02-wide.webp",
            alt: "Full-width view of HiProMine market-first home page flow",
          },
        ],
      },
      {
        id: "approach",
        number: "03",
        label: "Approach",
        heading: "A mega menu organised by animal",
        body: [
          "The Products and About us mega menus route every visitor by market immediately, surfacing products, articles and contact options one hover away.",
        ],
        layout: "split",
        splitImage: {
          src: "/media/story/hipromine/03-split.webp",
          alt: "HiProMine mega menu organised by animal category",
        },
        trioImages: [
          {
            src: "/media/story/hipromine/03-trio-a.webp",
            alt: "HiProMine mobile home view",
          },
          {
            src: "/media/story/hipromine/03-trio-b.webp",
            alt: "HiProMine mobile product navigation",
          },
          {
            src: "/media/story/hipromine/03-trio-c.webp",
            alt: "HiProMine mobile FAQ and contact block",
          },
        ],
      },
      {
        id: "deliverables",
        number: "04",
        label: "Deliverables",
        heading: "What the design covers",
        body: [
          "A structured home page, mega menu architecture and reusable component library built for WordPress in Polish and English.",
        ],
        deliverables: [
          {
            label: "Navigation",
            value: "Products and About us mega menus",
          },
          {
            label: "Home page",
            value:
              "Hero, markets, benefits, case studies, products, articles, FAQ and contact",
          },
          {
            label: "Components",
            value:
              "Buttons, navigation, menu items, product and article tiles",
          },
          {
            label: "Mobile",
            value: "An adaptation of the home page for phones",
          },
          {
            label: "Platform",
            value: "The site runs on WordPress, in Polish and English",
          },
        ],
        wideImages: [
          {
            src: "/media/story/hipromine/04-wide.webp",
            alt: "Wide overview of HiProMine component system and page sections",
          },
        ],
      },
      {
        id: "details",
        number: "05",
        label: "Details",
        heading: "Science, made approachable",
        body: [
          "Warm photography, generous margins and crisp yellow accents make technical sustainability data easy to scan for busy commercial buyers.",
        ],
        layout: "split",
        splitImage: {
          src: "/media/story/hipromine/05-split.webp",
          alt: "HiProMine warm editorial and scientific imagery balance",
        },
        pairImages: [
          {
            src: "/media/story/hipromine/05-pair-a.webp",
            alt: "HiProMine article and case study tiles",
          },
          {
            src: "/media/story/hipromine/05-pair-b.webp",
            alt: "HiProMine FAQ and conversion block",
          },
        ],
        quote:
          "Products, articles and contact sit one hover away from the buyer’s first choice.",
        wideImages: [
          {
            src: "/media/story/hipromine/05-wide.webp",
            alt: "Final wide showcase of HiProMine home page design",
          },
        ],
      },
      {
        id: "outcome",
        number: "06",
        label: "Outcome",
        heading: "Every buyer finds their animal first",
        body: [
          "With clear market routing and a cohesive visual system, HiProMine’s home page explains complex insect biotechnology with clarity and warmth.",
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectIndex(slug: string): number {
  return PROJECTS.findIndex((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project | null {
  const idx = getProjectIndex(slug);
  if (idx === -1 || idx >= PROJECTS.length - 1) return null;
  return PROJECTS[idx + 1];
}
