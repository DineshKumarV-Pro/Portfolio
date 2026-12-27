import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ProjectDetailSheet } from "@/components/project-detail-sheet";
import { PROJECTS, getProjectBySlug } from "@/lib/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} — Dinesh Kumar`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const pageStyle = {
    "--pj-bg": project.theme.heroBg,
    "--pj-fg": project.theme.heroFg,
    "--pj-sheet-bg": project.theme.sheetBg,
    "--pj-sheet-fg": project.theme.sheetFg,
  } as CSSProperties;

  return (
    <div className="pj-route-page" style={pageStyle}>
      <div className="ov-bar">
        <Link
          href="/#work"
          className="ov-close"
          aria-label="Close project and return to latest work"
        >
          <span aria-hidden="true">×</span>
          <span>Close</span>
        </Link>
      </div>
      <main id="main" className="pj-route-scroll">
        <ProjectDetailSheet project={project} />
      </main>
    </div>
  );
}
