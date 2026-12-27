"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { ProjectDetailSheet } from "@/components/project-detail-sheet";
import type { Project } from "@/lib/projects";

interface ProjectOverlayProps {
  project: Project;
  onClose: () => void;
  onSelectProject: (slug: string) => void;
}

export function ProjectOverlay({
  project,
  onClose,
  onSelectProject,
}: ProjectOverlayProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  // Scroll to top and reset Close pill contrast when switching projects
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    overlayRef.current?.classList.remove("is-light-bar");
  }, [project.slug]);

  // Body scroll lock, Escape key, and initial focus
  useEffect(() => {
    const html = document.documentElement;
    const prevOverflow = document.body.style.overflow;
    html.classList.add("pj-open");
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      html.classList.remove("pj-open");
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  // Adapt floating Close pill contrast when scrolling onto light case-study sections
  const handleScroll = () => {
    const overlay = overlayRef.current;
    const scroller = scrollRef.current;
    if (!overlay || !scroller) return;
    const heroBand = scroller.querySelector<HTMLElement>(".pj-top");
    if (!heroBand) return;
    const rect = heroBand.getBoundingClientRect();
    overlay.classList.toggle("is-light-bar", rect.bottom < 72);
  };

  const overlayStyle = {
    "--pj-bg": project.theme.heroBg,
    "--pj-fg": project.theme.heroFg,
    "--pj-sheet-bg": project.theme.sheetBg,
    "--pj-sheet-fg": project.theme.sheetFg,
  } as CSSProperties;

  return (
    <div
      ref={overlayRef}
      id="overlay"
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      style={overlayStyle}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ov-bar">
        <button
          ref={closeBtnRef}
          type="button"
          className="ov-close"
          onClick={onClose}
          aria-label="Close project"
        >
          <span aria-hidden="true">×</span>
          <span>Close</span>
        </button>
      </div>

      <div
        ref={scrollRef}
        className="ov-scroll"
        data-lenis-prevent="true"
        onScroll={handleScroll}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <ProjectDetailSheet
          project={project}
          onSelectProject={onSelectProject}
          onClose={onClose}
        />
      </div>
    </div>
  );
}
