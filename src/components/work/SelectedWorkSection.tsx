"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { FEATURED_PROJECTS, type FeaturedProject } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

function ProjectVisual({ project }: { project: FeaturedProject }) {
  if (project.image) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-white/[0.04]">
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.title}
          fill
          sizes="(max-width: 1023px) 100vw, 62vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[220px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[radial-gradient(ellipse_80%_70%_at_50%_40%,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.015)_58%,transparent_100%)] p-5 sm:min-h-[280px] sm:p-7">
      {/* Subtle architectural hairline registration marks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, #000 10%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, #000 10%, transparent 90%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 sm:text-[11px]">
        <span>Visual Frame</span>
        <span>{project.number} / 03</span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6 text-center">
        <span className="text-balance text-[clamp(2rem,5vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.045em] text-white/[0.14] select-none">
          {project.title}
        </span>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.1em] text-white/40 sm:text-[11px]">
        <span>Asset pending</span>
        <span className="text-white/55">{project.expectedAssetPath}</span>
      </div>
    </div>
  );
}

function ProjectMeta({ project }: { project: FeaturedProject }) {
  const hasLink = Boolean(project.href);
  const isExternal = project.href?.startsWith("http");

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
        <span>{project.number}</span>
        <span aria-hidden="true" className="h-px w-6 bg-white/25" />
        <span>{project.category ?? "Selected Project"}</span>
      </div>

      <h3 className="mt-4 text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[0.98] tracking-[-0.038em] text-white">
        {project.title}
      </h3>

      {project.description ? (
        <p className="mt-4 max-w-[38ch] text-pretty text-[15px] leading-[1.6] text-white/70 sm:text-[16px]">
          {project.description}
        </p>
      ) : (
        <p className="mt-4 max-w-[36ch] font-mono text-[12px] leading-[1.6] text-white/40">
          Project description pending in{" "}
          <span className="text-white/60">src/data/projects.ts</span>
        </p>
      )}

      {project.technologies && project.technologies.length > 0 && (
        <ul
          aria-label={`${project.title} technologies`}
          className="mt-5 flex flex-wrap gap-2"
        >
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-white/70"
            >
              {tech}
            </li>
          ))}
        </ul>
      )}

      {hasLink && project.href && (
        <div className="mt-7">
          <Link
            href={project.href}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/25 px-5 text-[13px] font-medium text-white transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:border-white hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
          >
            <span>Explore Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        </div>
      )}
    </div>
  );
}

function ProjectSheet({
  project,
  index,
}: {
  project: FeaturedProject;
  index: number;
}) {
  const layoutContent = () => {
    if (project.layout === "full-stage") {
      return (
        <div className="flex h-full flex-col gap-6 sm:gap-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.1] pb-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
                <span>{project.number}</span>
                <span aria-hidden="true" className="h-px w-6 bg-white/25" />
                <span>{project.category ?? "Selected Project"}</span>
              </div>
              <h3 className="mt-3 text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[0.98] tracking-[-0.038em] text-white">
                {project.title}
              </h3>
            </div>

            <div className="flex max-w-[40ch] flex-col gap-3 md:items-end md:text-right">
              {project.description ? (
                <p className="text-pretty text-[15px] leading-[1.58] text-white/70">
                  {project.description}
                </p>
              ) : (
                <p className="font-mono text-[12px] leading-[1.6] text-white/40">
                  Project description pending in{" "}
                  <span className="text-white/60">src/data/projects.ts</span>
                </p>
              )}
              {project.href && (
                <Link
                  href={project.href}
                  {...(project.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex h-10 w-fit items-center gap-1.5 rounded-full border border-white/25 px-5 text-[13px] font-medium text-white transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:border-white hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
                >
                  <span>Explore Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              )}
            </div>
          </div>

          <div className="min-h-[240px] flex-1 sm:min-h-[300px]">
            <ProjectVisual project={project} />
          </div>
        </div>
      );
    }

    if (project.layout === "asymmetric-left") {
      return (
        <div className="grid h-full grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-10">
          <div className="order-2 min-h-[240px] lg:order-1 lg:col-span-7 lg:min-h-0">
            <ProjectVisual project={project} />
          </div>
          <div className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-5 lg:py-2">
            <ProjectMeta project={project} />
            <div className="mt-8 hidden items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white/35 lg:flex">
              <span>Plate {project.number}</span>
              <span>Editorial Folio</span>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="grid h-full grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col justify-between lg:col-span-5 lg:py-2">
          <ProjectMeta project={project} />
          <div className="mt-8 hidden items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white/35 lg:flex">
            <span>Plate {project.number}</span>
            <span>Editorial Folio</span>
          </div>
        </div>
        <div className="min-h-[240px] lg:col-span-7 lg:min-h-0">
          <ProjectVisual project={project} />
        </div>
      </div>
    );
  };

  const stickyTopClass =
    index === 0
      ? "lg:top-[5.5rem]"
      : index === 1
        ? "lg:top-[6.75rem]"
        : "lg:top-[8rem]";

  const zIndexClass = index === 0 ? "z-10" : index === 1 ? "z-20" : "z-30";

  return (
    <div
      data-stack-item
      className={cn(
        "relative w-full lg:sticky",
        stickyTopClass,
        zIndexClass,
        index < FEATURED_PROJECTS.length - 1 ? "lg:mb-[18vh]" : "lg:mb-0"
      )}
    >
      <article
        data-stack-card
        className={cn(
          "group relative w-full overflow-hidden rounded-2xl border border-black/10 p-6 text-white shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)] sm:rounded-[28px] sm:p-8 lg:h-[min(74vh,640px)] lg:p-10",
          project.surfaceClass
        )}
      >
        {layoutContent()}

        {/* Depth scrim softly darkens each sheet as the next one slides over it */}
        <div
          data-stack-scrim
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black opacity-0"
        />
      </article>
    </div>
  );
}

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const curveTriggerRef = useRef<HTMLDivElement | null>(null);
  const curveDomeRef = useRef<HTMLDivElement | null>(null);
  const introRef = useRef<HTMLDivElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // 1. Oversized elliptical curved horizon reveal (all viewports, skipped for reduced motion)
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (curveTriggerRef.current && curveDomeRef.current) {
          gsap.fromTo(
            curveDomeRef.current,
            { scaleY: 1 },
            {
              scaleY: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: curveTriggerRef.current,
                start: "top bottom",
                end: "bottom 20%",
                scrub: true,
              },
            }
          );
        }

        // 2. Subtle editorial intro reveal
        if (introRef.current) {
          gsap.from(introRef.current.querySelectorAll("[data-intro-reveal]"), {
            y: 28,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: introRef.current,
              start: "top 82%",
              once: true,
            },
          });
        }
      });

      // 3. Desktop-only physical depth choreography for the sticky stacked deck
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const items = gsap.utils.toArray<HTMLElement>(
            "[data-stack-item]",
            deckRef.current
          );

          items.forEach((item, index) => {
            if (index >= items.length - 1) return;
            const nextItem = items[index + 1];
            const card = item.querySelector<HTMLElement>("[data-stack-card]");
            const scrim = item.querySelector<HTMLElement>("[data-stack-scrim]");
            if (!card) return;

            gsap.to(card, {
              scale: 0.945 - (items.length - 2 - index) * 0.015,
              y: -14,
              transformOrigin: "center top",
              ease: "none",
              scrollTrigger: {
                trigger: nextItem,
                start: "top 92%",
                end: "top 18%",
                scrub: true,
              },
            });

            if (scrim) {
              gsap.to(scrim, {
                opacity: 0.36,
                ease: "none",
                scrollTrigger: {
                  trigger: nextItem,
                  start: "top 92%",
                  end: "top 18%",
                  scrub: true,
                },
              });
            }
          });
        }
      );
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      className="relative w-full overflow-x-clip bg-black"
    >
      {/* Oversized elliptical curved reveal rising over the Hero's pure black floor */}
      <div
        ref={curveTriggerRef}
        aria-hidden="true"
        className="relative h-[120px] w-full overflow-hidden bg-black sm:h-[170px] lg:h-[220px]"
      >
        <div
          ref={curveDomeRef}
          className="absolute -bottom-px left-1/2 h-[200%] w-[170%] -translate-x-1/2 origin-bottom rounded-[50%_50%_0_0/100%_100%_0_0] bg-[#f4f4f2] will-change-transform sm:w-[155%] lg:w-[140%]"
        />
      </div>

      {/* Gallery-paper Selected Work chapter */}
      <div className="relative -mt-px w-full bg-[#f4f4f2] pb-20 pt-10 text-[#0a0a0a] sm:pb-24 sm:pt-14 lg:pb-32 lg:pt-16">
        {/* Restrained editorial section introduction */}
        <div
          ref={introRef}
          className="mx-auto flex w-full flex-col gap-6 px-6 pb-12 sm:pb-16 md:px-8 lg:flex-row lg:items-end lg:justify-between lg:pb-20"
        >
          <div data-intro-reveal>
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0a]/55">
              <span>Index</span>
              <span aria-hidden="true" className="h-px w-7 bg-[#0a0a0a]/25" />
              <span>01 — 03</span>
            </div>
            <h2
              id="selected-work-heading"
              className="mt-4 text-[clamp(2.85rem,8vw,6.75rem)] font-medium leading-[0.94] tracking-[-0.045em] text-[#0a0a0a]"
            >
              Selected Work.
            </h2>
          </div>

          <p
            data-intro-reveal
            className="max-w-[34ch] text-pretty text-[16px] leading-[1.55] tracking-[-0.01em] text-[#0a0a0a]/65 sm:text-[18px] lg:pb-2 lg:text-right"
          >
            A collection of ideas brought to life.
          </p>
        </div>

        {/* Hairline separator grounding the chapter introduction */}
        <div className="mx-6 mb-10 h-px bg-[#0a0a0a]/12 md:mx-8 lg:mb-14" />

        {/* Vertical Stacked Project Showcase (3 overlapping sheets) */}
        <div
          ref={deckRef}
          className="relative flex w-full flex-col gap-6 px-6 sm:gap-8 md:px-8 lg:block"
        >
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectSheet key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
