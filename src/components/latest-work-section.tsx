"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ShowAllLink } from "@/components/show-all-link";
import { ProjectOverlay } from "@/components/project-overlay";
import {
  PROJECTS,
  getProjectBySlug,
  type Project,
} from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
  eager: boolean;
  onOpen: (slug: string, triggerEl: HTMLAnchorElement | null) => void;
}

function ProjectCard({ project, eager, onOpen }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const linkRef = useRef<HTMLAnchorElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(eager);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
        }
        setInView(entry.intersectionRatio >= 0.45);
      },
      { threshold: [0, 0.25, 0.45, 0.7] }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const wantsPlay = hovered || inView;

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !shouldLoadVideo) return;

    if (wantsPlay) {
      const p = vid.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } else {
      vid.pause();
    }
  }, [wantsPlay, shouldLoadVideo]);

  const isPlaying = wantsPlay && videoReady;

  return (
    <article
      ref={cardRef}
      className={`proj ${isPlaying ? "is-playing" : ""}`.trim()}
      data-slug={project.slug}
      data-proj-card="true"
      onMouseEnter={() => {
        setShouldLoadVideo(true);
        setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
    >
      <a
        ref={linkRef}
        className="proj__card"
        href={`/work/${project.slug}`}
        aria-label={`${project.title}: open project`}
        onClick={(e) => {
          if (
            e.metaKey ||
            e.ctrlKey ||
            e.shiftKey ||
            e.altKey ||
            e.button !== 0
          ) {
            return;
          }
          e.preventDefault();
          onOpen(project.slug, linkRef.current);
        }}
      >
        <img
          alt={`${project.title}: ${project.kind}`}
          loading={eager ? "eager" : "lazy"}
          width={1280}
          height={720}
          decoding="async"
          className="proj__img"
          src={project.thumbnail}
        />
        {shouldLoadVideo && (
          <video
            ref={videoRef}
            className="proj__vid"
            src={project.video}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            onCanPlay={() => setVideoReady(true)}
            onPlaying={() => setVideoReady(true)}
          />
        )}
      </a>
      <div className="proj__cap">
        <h3 className="proj__title">{project.title}</h3>
        <p className="proj__kind">{project.caption}</p>
      </div>
    </article>
  );
}

export function LatestWorkSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lastTriggerRef = useRef<HTMLAnchorElement | null>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const activeProject = activeSlug ? getProjectBySlug(activeSlug) : undefined;

  const openProject = useCallback(
    (slug: string, triggerEl?: HTMLAnchorElement | null) => {
      if (triggerEl) {
        lastTriggerRef.current = triggerEl;
      }
      setActiveSlug(slug);
      const nextUrl = `/work/${slug}`;
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({ projectSlug: slug }, "", nextUrl);
      }
    },
    []
  );

  const selectProjectInOverlay = useCallback((slug: string) => {
    setActiveSlug(slug);
    const nextUrl = `/work/${slug}`;
    if (window.location.pathname !== nextUrl) {
      window.history.pushState({ projectSlug: slug }, "", nextUrl);
    }
  }, []);

  const closeProject = useCallback(() => {
    setActiveSlug(null);
    if (window.location.pathname.startsWith("/work/")) {
      window.history.pushState({}, "", "/");
    }
    const trigger = lastTriggerRef.current;
    if (trigger) {
      requestAnimationFrame(() => {
        trigger.focus({ preventScroll: true });
      });
    }
  }, []);

  // Browser Back/Forward synchronization
  useEffect(() => {
    const onPopState = () => {
      const match = window.location.pathname.match(/^\/work\/([^/]+)\/?$/);
      if (match && getProjectBySlug(match[1])) {
        setActiveSlug(match[1]);
      } else {
        setActiveSlug(null);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Scroll-velocity warp & perspective skew matching Melon Studio kinetic feel
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const cards = Array.from(
      root.querySelectorAll<HTMLElement>("[data-proj-card='true']")
    );
    if (cards.length === 0) return;

    let lastY = window.scrollY;
    let smoothVelocity = 0;
    let rafId = 0;
    let ticking = true;

    const tick = () => {
      if (!ticking) return;

      const currentY = window.scrollY;
      const rawVelocity = currentY - lastY;
      lastY = currentY;

      smoothVelocity += (rawVelocity - smoothVelocity) * 0.14;
      if (Math.abs(smoothVelocity) < 0.01) smoothVelocity = 0;

      const vh = window.innerHeight || 900;
      const clampedVel = Math.max(-60, Math.min(60, smoothVelocity));

      for (const card of cards) {
        const rect = card.getBoundingClientRect();
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const clampedOffset = Math.max(-1.2, Math.min(1.2, centerOffset));

        // Combine subtle scroll-position tilt + velocity warp
        const skewY = (clampedVel * 0.08 + clampedOffset * 0.4).toFixed(2);
        const skewX = (clampedVel * -0.14).toFixed(2);
        const rotateX = (clampedOffset * -2.2).toFixed(2);
        const shiftY = (clampedOffset * 14).toFixed(1);

        card.style.setProperty("--card-skew-y", `${skewY}deg`);
        card.style.setProperty("--card-skew-x", `${skewX}deg`);
        card.style.setProperty("--card-rx", `${rotateX}deg`);
        card.style.setProperty("--card-shift", `${shiftY}px`);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      ticking = false;
      window.cancelAnimationFrame(rafId);
      for (const card of cards) {
        card.style.removeProperty("--card-skew-y");
        card.style.removeProperty("--card-skew-x");
        card.style.removeProperty("--card-rx");
        card.style.removeProperty("--card-shift");
      }
    };
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="work"
        id="work"
        aria-label="Latest work"
      >
        <div className="f-work__head">
          <h2 className="work__heading">Latest Work</h2>
          <ShowAllLink
            label="Show all"
            href="#track"
            onClick={(e) => {
              e.preventDefault();
              const track = document.getElementById("track");
              track?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>

        <div id="track">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              eager={index < 2}
              onOpen={openProject}
            />
          ))}
        </div>
      </section>

      {activeProject && (
        <ProjectOverlay
          project={activeProject}
          onClose={closeProject}
          onSelectProject={selectProjectInOverlay}
        />
      )}
    </>
  );
}
