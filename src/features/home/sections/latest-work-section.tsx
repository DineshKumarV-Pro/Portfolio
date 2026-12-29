import Link from "next/link";
import { LATEST_WORK_PROJECTS } from "@/data/shared/work-data";
import { LatestWorkEffects } from "../effects/latest-work-effects";

function ShowAllArrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      className={back ? "f-showall__arr f-showall__arr--b" : "f-showall__arr"}
      viewBox="0 0 16 16"
    >
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

export function LatestWorkSection() {
  return (
    <section className="work" id="work" aria-label="Selected work">
      <div className="f-work__head">
        <h2 className="work__heading">Latest Work</h2>
        <Link className="f-showall" href="/work">
          <span className="f-roll">
            <span className="f-roll__in">
              <span className="f-roll__t">Show all</span>
              <span className="f-roll__t f-roll__t--b" aria-hidden="true">
                Show all
              </span>
            </span>
          </span>
          <span className="f-showall__arrs" aria-hidden="true">
            <ShowAllArrow />
            <ShowAllArrow back />
          </span>
        </Link>
      </div>

      <div id="track">
        {LATEST_WORK_PROJECTS.map((project) => (
          <article
            key={project.slug}
            className="proj"
            data-slug={project.slug}
            data-video={project.video}
          >
            <Link
              className="proj__card"
              aria-label={`${project.title}: open project`}
              href={project.href}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- exact original dimensions and unoptimized local WebP assets */}
              <img
                alt={project.alt}
                loading={project.loading}
                width={1280}
                height={720}
                decoding="async"
                className="proj__img"
                style={{ color: "transparent" }}
                src={project.thumbnail}
              />
              <video
                className="proj__vid"
                data-src={`/media/videos/${project.video}.webm`}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
              />
            </Link>
            <div className="proj__cap">
              <h3 className="proj__title">{project.title}</h3>
              <p className="proj__kind">{project.kind}</p>
            </div>
          </article>
        ))}
      </div>

      <LatestWorkEffects />
    </section>
  );
}
