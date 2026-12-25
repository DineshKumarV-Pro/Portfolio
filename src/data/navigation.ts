export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
  description?: string;
}

export interface NavColumn {
  heading: string;
  size: "large" | "small";
  items: NavLinkItem[];
}

export interface NavMenuItem {
  id: string;
  label: string;
  href?: string;
  external?: boolean;
  columns?: NavColumn[];
}

export const PRIMARY_NAV_ITEMS: NavMenuItem[] = [
  {
    id: "work",
    label: "Work",
    href: "#work",
    columns: [
      {
        heading: "Explore Work",
        size: "large",
        items: [
          {
            label: "Selected Work",
            href: "#work",
            description: "Flagship interactive websites and digital products.",
          },
          {
            label: "Case Studies",
            href: "#case-studies",
            description: "Deep dives into architecture, motion, and craft.",
          },
          {
            label: "Experiments",
            href: "#labs",
            description: "Creative coding studies, shaders, and UI prototypes.",
          },
          {
            label: "Design Systems",
            href: "#systems",
            description: "Accessible component libraries and design tokens.",
          },
          {
            label: "Archive",
            href: "#archive",
            description: "Complete chronological index of shipped projects.",
          },
        ],
      },
      {
        heading: "Latest Projects",
        size: "small",
        items: [
          { label: "Monograph 26", href: "#work-monograph" },
          { label: "Kinetic Grid", href: "#work-kinetic" },
          { label: "Atlas Index", href: "#work-atlas" },
          { label: "Spatial Audio UI", href: "#work-spatial" },
          { label: "Neural Canvas", href: "#work-neural" },
        ],
      },
    ],
  },
  {
    id: "labs",
    label: "Labs",
    columns: [
      {
        heading: "Explore Labs",
        size: "large",
        items: [
          {
            label: "Motion Lab",
            href: "https://github.com",
            external: true,
            description: "Spring physics, view transitions, and micro-interactions.",
          },
          {
            label: "WebGL Shaders",
            href: "#labs",
            description: "GPU-driven displacement and editorial image effects.",
          },
          {
            label: "Type Tools",
            href: "https://github.com",
            external: true,
            description: "Variable font specimens and optical scale utilities.",
          },
        ],
      },
      {
        heading: "Resources",
        size: "small",
        items: [
          { label: "Changelog", href: "#journal" },
          { label: "Prototypes", href: "#labs" },
          { label: "Component Kit", href: "#systems" },
          { label: "Notes & Essays", href: "#journal" },
          { label: "Reading List", href: "#journal" },
        ],
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    href: "#services",
    columns: [
      {
        heading: "Explore Services",
        size: "large",
        items: [
          {
            label: "Overview",
            href: "#services",
            description: "Independent creative engineering and product design.",
          },
          {
            label: "Capabilities",
            href: "#capabilities",
            description: "Full-stack frontend architecture through motion polish.",
          },
          {
            label: "Process",
            href: "#process",
            description: "Iterative prototyping, design reviews, and launch.",
          },
          {
            label: "Collaborations",
            href: "#collaborations",
            description: "Working directly with founders, agencies, and teams.",
          },
          {
            label: "Availability",
            href: "#contact",
            description: "Booking select projects for Q1 & Q2.",
          },
          {
            label: "Contact",
            href: "#contact",
            description: "Start a conversation about your next release.",
          },
        ],
      },
      {
        heading: "Disciplines",
        size: "small",
        items: [
          { label: "Creative Dev", href: "#services" },
          { label: "Design Engineering", href: "#services" },
          { label: "Interactive Web", href: "#services" },
          { label: "Design Systems", href: "#systems" },
          { label: "Motion Direction", href: "#labs" },
          { label: "Prototyping", href: "#labs" },
        ],
      },
      {
        heading: "Focus Areas",
        size: "small",
        items: [
          { label: "Editorial Sites", href: "#work" },
          { label: "Product Launches", href: "#work" },
          { label: "Flagship Portfolios", href: "#work" },
          { label: "AI Interfaces", href: "#work" },
          { label: "WebGL Experiences", href: "#labs" },
          { label: "Accessibility", href: "#capabilities" },
          { label: "More focus areas", href: "#services" },
        ],
      },
    ],
  },
  {
    id: "stack",
    label: "Stack",
    href: "#stack",
    columns: [
      {
        heading: "Explore Stack",
        size: "large",
        items: [
          {
            label: "Next.js & React",
            href: "https://nextjs.org",
            external: true,
            description: "App Router, Server Components, and streaming UI.",
          },
          {
            label: "TypeScript",
            href: "https://www.typescriptlang.org",
            external: true,
            description: "Strict end-to-end typing and predictable architectures.",
          },
          {
            label: "Motion & GSAP",
            href: "https://gsap.com",
            external: true,
            description: "Timeline choreography, scroll triggers, and springs.",
          },
          {
            label: "Three.js / WebGL",
            href: "https://threejs.org",
            external: true,
            description: "Real-time shaders and interactive 3D canvases.",
          },
          {
            label: "Tailwind CSS",
            href: "https://tailwindcss.com",
            external: true,
            description: "Design token systems with fluid responsive typography.",
          },
        ],
      },
      {
        heading: "Resources",
        size: "small",
        items: [
          { label: "GitHub", href: "https://github.com", external: true },
          { label: "Code Sandbox", href: "https://github.com", external: true },
          { label: "Architecture Notes", href: "#journal", external: false },
          { label: "Starter Templates", href: "https://github.com", external: true },
          { label: "Open Source", href: "https://github.com", external: true },
          { label: "Build Logs", href: "#journal", external: false },
          { label: "Benchmarks", href: "#stack", external: false },
        ],
      },
    ],
  },
  {
    id: "about",
    label: "About",
    href: "#about",
    columns: [
      {
        heading: "Explore About",
        size: "large",
        items: [
          {
            label: "Biography",
            href: "#about",
            description: "Creative developer & design engineer based in India.",
          },
          {
            label: "Experience",
            href: "#experience",
            description: "Building web experiences, tools, and design systems.",
          },
          {
            label: "Recognition",
            href: "#recognition",
            description: "Featured work, honors, and community highlights.",
          },
          {
            label: "Speaking",
            href: "#about",
            description: "Talks, workshops, and frontend engineering sessions.",
          },
          {
            label: "Studio Notes",
            href: "#journal",
            description: "Thoughts on typography, motion, and software craft.",
          },
        ],
      },
      {
        heading: "Resources",
        size: "small",
        items: [
          { label: "Resume / CV", href: "#resume" },
          { label: "Press Kit", href: "#about" },
        ],
      },
    ],
  },
  {
    id: "journal",
    label: "Journal",
    href: "#journal",
  },
];

export const SOCIAL_MENU_LINKS: NavLinkItem[] = [
  { label: "GitHub", href: "https://github.com", external: true },
  { label: "LinkedIn", href: "https://linkedin.com", external: true },
  { label: "X / Twitter", href: "https://x.com", external: true },
  { label: "Email", href: "mailto:hello@dineshkumar.dev", external: false },
];

export interface SearchEntry {
  title: string;
  category: string;
  href: string;
  external?: boolean;
}

export const SEARCH_INDEX: SearchEntry[] = [
  ...PRIMARY_NAV_ITEMS.flatMap((nav) => {
    const entries: SearchEntry[] = [];
    if (nav.href && !nav.columns) {
      entries.push({
        title: nav.label,
        category: "Navigation",
        href: nav.href,
        external: nav.external,
      });
    }
    if (nav.columns) {
      for (const col of nav.columns) {
        for (const item of col.items) {
          entries.push({
            title: item.label,
            category: `${nav.label} · ${col.heading}`,
            href: item.href,
            external: item.external,
          });
        }
      }
    }
    return entries;
  }),
];
