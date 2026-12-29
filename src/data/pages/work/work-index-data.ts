import { SITE_METADATA } from "@/data/metadata/site-metadata";
import {
  LATEST_WORK_PROJECTS,
  type WorkProject,
} from "@/data/shared/work-data";

export interface WorkIndexProject extends WorkProject {
  discipline: string;
  year: string;
  indexLoading: "eager" | "lazy";
}

function splitKind(kind: string): { discipline: string; year: string } {
  const match = kind.match(/^(.*),\s*(\d{4})$/);
  if (!match) {
    return { discipline: kind, year: "" };
  }
  return {
    discipline: match[1].trim(),
    year: match[2],
  };
}

/**
 * Exact project order, copy, and loading strategy extracted from
 * reference-evidence/03-DOM/raw/work-4cb27751-rendered.html.
 * Reuses LATEST_WORK_PROJECTS so project data is never duplicated.
 */
export const WORK_INDEX_PROJECTS: readonly WorkIndexProject[] =
  LATEST_WORK_PROJECTS.map((project, index) => {
    const { discipline, year } = splitKind(project.kind);
    return {
      ...project,
      discipline,
      year,
      // First three thumbnails are eager-loaded on /work in the original HTML
      indexLoading: index < 3 ? "eager" : "lazy",
    };
  });

export const WORK_PAGE_COPY = {
  title: "Work",
  lede: "I design SaaS products, apps, websites and brands for startups, SaaS teams and agencies, from the first flow to the design system developers build on, often prototyped in code. The case studies below include a campaign web app for Mastercard Music with Assembly, the Huuuge Games corporate website with WMC and Webmetric, a redesign concept for IPG Mediabrands' Interact platform, and the brand and website of All Aces Games. Each one names my part and the people I made it with.",
  backToHome: "Back to home",
  backToTop: "Back to top",
  gridAriaLabel: "All projects",
  endNavAriaLabel: "Leave the index",
} as const;

export const WORK_ITEM_LIST_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Work",
  numberOfItems: WORK_INDEX_PROJECTS.length,
  itemListElement: WORK_INDEX_PROJECTS.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: project.title,
    url: `${SITE_METADATA.url}${project.href}`,
  })),
} as const;
