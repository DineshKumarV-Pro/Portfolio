import "../legal.css";
import {
  TERMS_HERO,
  TERMS_META_ROWS,
  TERMS_SECTIONS,
  TERMS_TOC_ITEMS,
} from "@/data/pages/legal/terms-data";
import { LegalEffects } from "../legal-effects";
import { LegalToc } from "../legal-toc";

export function TermsPageView() {
  return (
    <div className="dc-page">
      <div className="dc">
        <header className="dc-hero dc-hero--solo f-grid" data-pg="true">
          <h1 className="dc-title" data-pr="lines">
            {TERMS_HERO.title}
          </h1>
        </header>

        <div className="dc-body f-grid">
          <LegalToc label={TERMS_HERO.tocLabel} items={TERMS_TOC_ITEMS} />

          <div className="dc-sections">
            <div className="dc-intro" data-pg="true">
              <span className="dc-rule" data-pr="rule" aria-hidden="true" />
              <p className="dc-lede" data-pr="lines">
                {TERMS_HERO.lede}
              </p>

              <dl className="dc-meta">
                {TERMS_META_ROWS.map((row) => (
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

            {TERMS_SECTIONS.map((section) => {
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

                    {section.paragraphs?.map((segments, pIndex) => (
                      <p
                        key={`${section.id}-p-${pIndex}`}
                        className="dc-p"
                        data-pr="lines"
                      >
                        {segments.map((segment, sIndex) =>
                          segment.href ? (
                            <a
                              key={`${section.id}-p-${pIndex}-s-${sIndex}`}
                              className={segment.className}
                              href={segment.href}
                            >
                              {segment.text}
                            </a>
                          ) : (
                            segment.text
                          ),
                        )}
                      </p>
                    ))}

                    {section.rows && (
                      <ul className="dc-rows">
                        {section.rows.map((row, rIndex) => (
                          <li key={`${section.id}-r-${rIndex}`} data-pr="el">
                            {row}
                          </li>
                        ))}
                      </ul>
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
