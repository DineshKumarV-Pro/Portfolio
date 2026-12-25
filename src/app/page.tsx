import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const SELECTED_WORK = [
  {
    id: "work-monograph",
    index: "01",
    title: "Monograph 26",
    category: "Editorial Platform / Design System",
    year: "2026",
    description:
      "An archival reading experience built around typographic rhythm, fluid grid transitions, and quiet motion.",
    surface: "from-[#f5f3ef] via-[#e9e4da] to-[#dcd5c7] text-black",
    accent: "text-black/55",
  },
  {
    id: "work-kinetic",
    index: "02",
    title: "Kinetic Grid",
    category: "Creative Dev / Motion Lab",
    year: "2026",
    description:
      "Interactive layout engine exploring spring choreography, optical sizing, and viewport-linked parallax.",
    surface: "from-[#14171c] via-[#1c232d] to-[#0f1318] text-white",
    accent: "text-white/55",
  },
  {
    id: "work-atlas",
    index: "03",
    title: "Atlas Index",
    category: "Product Interface / Next.js",
    year: "2025",
    description:
      "High-density knowledge index balancing editorial calm with sub-50ms keyboard-first navigation.",
    surface: "from-[#0d1f1b] via-[#122e27] to-[#0a1815] text-white",
    accent: "text-white/55",
  },
  {
    id: "work-spatial",
    index: "04",
    title: "Spatial Audio UI",
    category: "Prototyping / WebGL",
    year: "2025",
    description:
      "Real-time acoustic field visualizer translated into tactile browser controls and subtle shader feedback.",
    surface: "from-[#1d1514] via-[#2b1e1b] to-[#140e0d] text-white",
    accent: "text-white/55",
  },
];

const CAPABILITIES = [
  {
    label: "Creative Engineering",
    detail: "Next.js, React, TypeScript, WebGL & high-frame-rate browser motion.",
  },
  {
    label: "Design Systems",
    detail: "Tokenized typography, accessible primitives, and durable component APIs.",
  },
  {
    label: "Editorial Interfaces",
    detail: "Asymmetric grids, optical hierarchy, and disciplined negative space.",
  },
];

export default function Home() {
  return (
    <main id="main" className="min-h-screen bg-black pt-16 text-white">
      {/* Experimental Editorial Hero */}
      <section className="mx-auto w-full px-6 pb-20 pt-20 md:px-8 md:pb-28 md:pt-28 xl:px-[68px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-4xl">
            <p className="mb-6 font-mono text-[12px] uppercase tracking-[0.14em] text-white/45">
              Creative Developer &middot; Design Engineer &middot; Portfolio 2026
            </p>
            <h1 className="text-[clamp(2.75rem,7.2vw,6.75rem)] font-medium leading-[0.95] tracking-[-0.04em] text-white">
              Crafting quiet,
              <br />
              kinetic digital
              <br />
              experiences.
            </h1>
          </div>

          <div className="max-w-sm lg:pb-2">
            <p className="text-[15px] leading-[1.6] text-white/60">
              Independent frontend engineer focused on experimental editorial
              interfaces, typographic precision, and software that feels
              effortlessly responsive.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <Link
                href="#work"
                className="inline-flex h-10 items-center justify-center rounded-full bg-white px-5 text-[14px] font-medium text-black transition-colors hover:bg-white/85"
              >
                Explore Work
              </Link>
              <Link
                href="#contact"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-white/[0.12] px-5 text-[14px] font-medium text-white transition-colors hover:bg-white/[0.2]"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Asymmetric Selected Work Showcase */}
      <section
        id="work"
        className="mx-auto w-full border-t border-white/10 px-6 py-20 md:px-8 xl:px-[68px]"
      >
        <div className="mb-12 flex items-baseline justify-between">
          <h2 className="text-[13px] font-medium uppercase tracking-[0.1em] text-white/50">
            Selected Work
          </h2>
          <span className="font-mono text-[12px] text-white/40">
            2025 &mdash; 2026
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {SELECTED_WORK.map((project, idx) => (
            <article
              key={project.id}
              id={project.id}
              className={`group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br p-8 transition-transform duration-300 md:p-10 ${project.surface} ${
                idx === 0 || idx === 3 ? "lg:col-span-7" : "lg:col-span-5"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className={`font-mono text-[12px] ${project.accent}`}>
                  {project.index} / {project.year}
                </span>
                <span className={`text-[12px] font-medium ${project.accent}`}>
                  {project.category}
                </span>
              </div>

              <div className="mt-20">
                <h3 className="text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.03em]">
                  {project.title}
                </h3>
                <p className={`mt-3 max-w-md text-[14px] leading-[1.55] ${project.accent}`}>
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Capabilities Index */}
      <section
        id="services"
        className="mx-auto w-full border-t border-white/10 px-6 py-20 md:px-8 xl:px-[68px]"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[13px] font-medium uppercase tracking-[0.1em] text-white/50">
              Capabilities
            </h2>
          </div>
          <div className="flex flex-col divide-y divide-white/10 lg:col-span-8">
            {CAPABILITIES.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-2 py-7 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <h3 className="text-[22px] font-medium tracking-[-0.02em] text-white">
                  {item.label}
                </h3>
                <p className="max-w-sm text-[14px] leading-[1.55] text-white/55 sm:text-right">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Footer / Contact Anchor */}
      <footer
        id="contact"
        className="mx-auto w-full border-t border-white/10 px-6 py-16 md:px-8 xl:px-[68px]"
      >
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-white/40">
              Available for select collaborations
            </p>
            <a
              href="mailto:hello@dineshkumar.dev"
              className="mt-3 inline-flex items-center gap-2 text-[clamp(1.5rem,3vw,2.5rem)] font-medium tracking-[-0.03em] text-white transition-opacity hover:opacity-70"
            >
              <span>hello@dineshkumar.dev</span>
              <ArrowUpRight className="h-6 w-6" strokeWidth={1.6} />
            </a>
          </div>
          <p className="text-[13px] text-white/40">
            &copy; 2026 Dinesh Kumar
          </p>
        </div>
      </footer>
    </main>
  );
}
