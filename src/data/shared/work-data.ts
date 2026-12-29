export interface WorkProject {
  slug: string;
  video: string;
  title: string;
  kind: string;
  alt: string;
  href: string;
  thumbnail: string;
  loading: "eager" | "lazy";
}

/**
 * Exact project order, labels, metadata, and media references extracted from
 * reference-evidence/03-DOM/raw/home-9e502412-response.html.
 */
export const LATEST_WORK_PROJECTS: readonly WorkProject[] = [
  {
    slug: "mastercard-music",
    video: "mastercard-music.74b4874e",
    title: "Mastercard Music",
    kind: "Product design, 2025",
    alt: "Mastercard Music: Product design",
    href: "/work/mastercard-music",
    thumbnail: "/media/projects/mastercard-music/thumbnail.webp",
    loading: "eager",
  },
  {
    slug: "allaces-games",
    video: "allaces-games.798ce7ca",
    title: "All Aces Games",
    kind: "Brand and website, 2026",
    alt: "All Aces Games: Brand and website",
    href: "/work/allaces-games",
    thumbnail: "/media/projects/allaces-games/thumbnail.webp",
    loading: "lazy",
  },
  {
    slug: "onedynamics",
    video: "onedynamics.5d1013f1",
    title: "oneDynamics",
    kind: "Company website, 2026",
    alt: "oneDynamics: Company website",
    href: "/work/onedynamics",
    thumbnail: "/media/projects/onedynamics/thumbnail.webp",
    loading: "lazy",
  },
  {
    slug: "sawicki-legal",
    video: "sawicki-legal.3a81741e",
    title: "Sawicki Legal",
    kind: "Law firm website, 2025",
    alt: "Sawicki Legal: Law firm website",
    href: "/work/sawicki-legal",
    thumbnail: "/media/projects/sawicki-legal/thumbnail.webp",
    loading: "lazy",
  },
  {
    slug: "huuuge-games",
    video: "huuuge-games.d28103a2",
    title: "Huuuge Games",
    kind: "Games website, 2024",
    alt: "Huuuge Games: Games website",
    href: "/work/huuuge-games",
    thumbnail: "/media/projects/huuuge-games/thumbnail.webp",
    loading: "lazy",
  },
  {
    slug: "ipg-interact",
    video: "ipg-interact.2a67d51b",
    title: "Interact",
    kind: "Redesign concept, 2025",
    alt: "Interact: Redesign concept",
    href: "/work/ipg-interact",
    thumbnail: "/media/projects/ipg-interact/thumbnail.webp",
    loading: "lazy",
  },
  {
    slug: "hipromine",
    video: "hipromine.73532c7e",
    title: "HiProMine",
    kind: "Home page design, 2025",
    alt: "HiProMine: Home page design",
    href: "/work/hipromine",
    thumbnail: "/media/projects/hipromine/thumbnail.webp",
    loading: "lazy",
  },
] as const;
