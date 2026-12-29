import {
  EXPERIENCE_ROLES,
  FREELANCE_PARTNERS,
} from "@/data/shared/experience-data";
import { ExperienceEffects } from "./experience-effects";

export function ExperienceSection() {
  return (
    <section
      className="ch f-sec f-split f-xp"
      id="experience"
      data-tone="black"
    >
      <div className="f-grid">
        <header className="f-split__head">
          <h2 className="f-title">Experience</h2>
        </header>

        <div className="f-split__body">
          <ol className="f-list f-xp__list">
            {EXPERIENCE_ROLES.map((item) => (
              <li className="f-row f-xp__row" key={item.company}>
                <span className="f-rule" aria-hidden="true" />
                <div className="f-row__in f-xp__main">
                  {/* eslint-disable-next-line @next/next/no-img-element -- exact original dimensions and unoptimized local logo tiles */}
                  <img
                    alt={item.alt}
                    loading="lazy"
                    width={72}
                    height={72}
                    decoding="async"
                    className="f-xp__tile"
                    style={{ color: "transparent" }}
                    src={item.tile}
                  />
                  <div className="f-xp__text">
                    <h3 className="f-xp__company">{item.company}</h3>
                    <p className="f-xp__role">{item.role}</p>
                  </div>
                  <span className="f-xp__years">{item.years}</span>
                </div>
              </li>
            ))}
            <li className="f-row f-row--end" aria-hidden="true">
              <span className="f-rule" />
            </li>
          </ol>

          <div className="f-free">
            <p className="f-free__label">As a freelancer I worked with</p>
            <ul className="f-free__logos">
              {FREELANCE_PARTNERS.map((partner) => (
                <li className="f-free__item" key={partner}>
                  <span
                    className="f-logo f-logo--word"
                    role="img"
                    aria-label={partner}
                  >
                    <span aria-hidden="true">{partner}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <ExperienceEffects />
    </section>
  );
}
