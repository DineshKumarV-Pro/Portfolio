import "../legal.css";
import { CookieSettingsTrigger } from "./cookie-settings-trigger";
import {
  COOKIES_HERO,
  COOKIES_META_ROWS,
  COOKIES_SECTIONS,
  COOKIES_TOC_ITEMS,
} from "@/data/pages/legal/cookies-data";
import { LegalEffects } from "../legal-effects";
import { LegalToc } from "../legal-toc";

export function CookiesPageView() {
  return (
    <div className="dc-page">
      <div className="dc">
        <header className="dc-hero dc-hero--solo f-grid" data-pg="true">
          <h1 className="dc-title" data-pr="lines">
            {COOKIES_HERO.title}
          </h1>
        </header>

        <div className="dc-body f-grid">
          <LegalToc label={COOKIES_HERO.tocLabel} items={COOKIES_TOC_ITEMS} />

          <div className="dc-sections">
            <div className="dc-intro" data-pg="true">
              <span className="dc-rule" data-pr="rule" aria-hidden="true" />
              <p className="dc-lede" data-pr="lines">
                {COOKIES_HERO.lede}
              </p>

              <dl className="dc-meta">
                {COOKIES_META_ROWS.map((row) => (
                  <div key={row.label}>
                    <dt>
                      <span className="mask">
                        <span className="up">{row.label}</span>
                      </span>
                    </dt>
                    <dd>
                      <span className="mask">
                        <span className="up">
                          {row.dateTime ? (
                            <time dateTime={row.dateTime}>{row.value}</time>
                          ) : row.href ? (
                            <a className="f-u" href={row.href}>
                              {row.value}
                            </a>
                          ) : (
                            row.value
                          )}
                        </span>
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {COOKIES_SECTIONS.map((section) => {
              const headingId = `${section.id}-h`;

              return (
                <section
                  key={section.id}
                  id={section.id}
                  className="dc-sec"
                  aria-labelledby={headingId}
                  data-pg="true"
                >
                  <span className="dc-rule" data-pr="rule" aria-hidden="true" />
                  <div className="dc-text">
                    <h2 className="dc-h" id={headingId} data-pr="lines">
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((paragraph, index) => (
                      <p
                        key={`${section.id}-p-${index}`}
                        className="dc-p"
                        data-pr="lines"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {section.rows && (
                      <ul className="dc-rows">
                        {section.rows.map((row, index) => (
                          <li key={`${section.id}-r-${index}`} data-pr="el">
                            {row}
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.hasCookieSettingsButton && (
                      <div className="dc-after" data-pr="el">
                        <CookieSettingsTrigger
                          label={COOKIES_HERO.settingsButtonLabel}
                        />
                      </div>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>

      <LegalEffects />
    </div>
  );
}
