import { LiveClock } from "@/components/shared/live-clock";
import { HeroEffects } from "../effects/hero-effects";

export function HeroSection() {
  return (
    <>
      <section className="hero" id="hero" aria-label="Introduction">
        <div className="hero__inner">
          <div className="hero__logo-blend" aria-hidden="true">
            <div className="hero__wordmark" />
          </div>
          <div className="hero__silhouette" aria-hidden="true" />
          <div className="hero__gradient">
            <div className="hero__wave" />
          </div>
          <h1 className="sr-only">
            melon studio — product and web design for startups and SaaS teams
          </h1>
        </div>
        <div className="hero__fade" aria-hidden="true" />
      </section>

      <div className="atf-what-box">
        <div className="atf-what">
          <p className="atf-st">
            I design and build websites and digital products.
          </p>
          <div className="atf-meta">
            <p className="atf-meta__l">
              <span className="atf-m">
                <span className="atf-m__in">
                  <LiveClock cityLabel="Poznań, Poland" />
                </span>
              </span>
            </p>
            <p className="atf-meta__l">
              <span className="atf-m">
                <span className="atf-m__in">
                  <span className="atf-dot" aria-hidden="true" />
                  Open to new projects.
                </span>
              </span>
            </p>
          </div>
        </div>
      </div>

      <HeroEffects />
    </>
  );
}
