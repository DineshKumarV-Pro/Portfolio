import {
  PRIVACY_HERO_TITLE,
  PRIVACY_INTRO,
  PRIVACY_SECTIONS,
  PRIVACY_TOC_ITEMS,
  PRIVACY_TOC_LABEL,
  type PrivacyParagraphPart,
} from "@/data/pages/legal/privacy-data";
import { LegalEffects } from "../legal-effects";
import { LegalToc } from "../legal-toc";
import "../legal.css";

function renderParagraphPart(part: PrivacyParagraphPart, index: number) {
  if (typeof part === "string") {
    return part;
  }

  return (
    <a key={index} className="f-u dc-mail" href={`mailto:${part.address}`}>
      {part.address}
    </a>
  );
}

export function PrivacyPageView() {
  return (
    <div className="dc-page">
      <div className="dc">
        <header className="dc-hero dc-hero--solo f-grid" data-pg="true">
          <h1 className="dc-title" data-pr="lines">
            {PRIVACY_HERO_TITLE}
          </h1>
        </header>

        <div className="dc-body f-grid">
          <LegalToc label={PRIVACY_TOC_LABEL} items={PRIVACY_TOC_ITEMS} />

          <div className="dc-sections">
            <div className="dc-intro" data-pg="true">
              <span className="dc-rule" data-pr="rule" aria-hidden="true" />
              <p className="dc-lede" data-pr="lines">
                {PRIVACY_INTRO.lede}
              </p>
              <dl className="dc-meta">
                <div>
                  <dt>
                    <span className="mask">
                      <span className="up">
                        {PRIVACY_INTRO.lastUpdatedLabel}
                      </span>
                    </span>
                  </dt>
                  <dd>
                    <span className="mask">
                      <span className="up">
                        <time dateTime={PRIVACY_INTRO.lastUpdatedDateTime}>
                          {PRIVACY_INTRO.lastUpdatedDisplay}
                        </time>
                      </span>
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>
                    <span className="mask">
                      <span className="up">{PRIVACY_INTRO.questionsLabel}</span>
                    </span>
                  </dt>
                  <dd>
                    <span className="mask">
                      <span className="up">
                        <a
                          className="f-u"
                          href={`mailto:${PRIVACY_INTRO.questionsEmail}`}
                        >
                          {PRIVACY_INTRO.questionsEmail}
                        </a>
                      </span>
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            {PRIVACY_SECTIONS.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="dc-sec"
                aria-labelledby={`${section.id}-h`}
                data-pg="true"
              >
                <span className="dc-rule" data-pr="rule" aria-hidden="true" />
                <div className="dc-text">
                  <h2
                    className="dc-h"
                    id={`${section.id}-h`}
                    data-pr="lines"
                  >
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((paragraph, pIndex) => (
                    <p key={pIndex} className="dc-p" data-pr="lines">
                      {paragraph.map((part, partIndex) =>
                        renderParagraphPart(part, partIndex),
                      )}
                    </p>
                  ))}

                  {section.rows ? (
                    <ul className="dc-rows">
                      {section.rows.map((row, rIndex) => (
                        <li key={rIndex} data-pr="el">
                          {row}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      <LegalEffects />
    </div>
  );
}
