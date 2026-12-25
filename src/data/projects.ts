export interface FeaturedProject {
  id: string;
  number: string;
  title: string;
  /** Optional — supply approved copy when available (do not fabricate). */
  description?: string;
  /** Optional — supply approved category/type when available. */
  category?: string;
  /** Optional — supply approved tech stack when available. */
  technologies?: string[];
  /** Optional — path under /public/images/... when product visual is added. */
  image?: string;
  imageAlt?: string;
  /** Optional — live URL or case study route when available. */
  href?: string;
  /** Visual composition variant so each stacked sheet feels distinct. */
  layout: "asymmetric-right" | "full-stage" | "asymmetric-left";
  /** Expected asset filename documented for easy drop-in. */
  expectedAssetPath: string;
  /** Monochromatic surface tone for physical sheet layering. */
  surfaceClass: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "clou",
    number: "01",
    title: "CLOU",
    layout: "asymmetric-right",
    expectedAssetPath: "/images/clou.webp",
    surfaceClass: "bg-[#0d0d0d]",
  },
  {
    id: "alpha-codex-web",
    number: "02",
    title: "ALPHA CodeX Web",
    layout: "full-stage",
    expectedAssetPath: "/images/alpha-codex-web.webp",
    surfaceClass: "bg-[#151515]",
  },
  {
    id: "pockit",
    number: "03",
    title: "POCKIT",
    layout: "asymmetric-left",
    expectedAssetPath: "/images/pockit.webp",
    surfaceClass: "bg-[#080808]",
  },
];
