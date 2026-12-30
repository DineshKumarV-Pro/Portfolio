import Link from "next/link";
import { Fragment } from "react";
import {
  SERVICES_AUDIENCES,
  SERVICES_ITEM_LIST_JSON_LD,
  SERVICES_ITEMS,
  SERVICES_PAGE_COPY,
} from "@/data/pages/services/services-data";
import { ServicesEffects } from "./services-effects";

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

function ServiceArrow() {
  return (
    <svg className="ab-sv__arr" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

function CtaArrow() {
  return (
    <svg className="ab-cta__arr" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12h17M14 6l6 6-6 6" />
    </svg>
  );
}

export function ServicesPageView() {
  return (
    <div className="ab-page sv-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SERVICES_ITEM_LIST_JSON_LD),
        }}
      />

      <div className="ab sv">
        {/* Hero */}
        <section className="sv-hero f-grid" aria-labelledby="sv-title">
          <h1 className="sv-title" id="sv-title">
            {SERVICES_PAGE_COPY.heroTitle}
          </h1>
          <div className="sv-hero__side" data-pg="true">
            <p className="sv-lead" data-pr="lines">
              {SERVICES_PAGE_COPY.heroLead}
            </p>
            <div data-pr="el">
              <Link className="f-showall" href={SERVICES_PAGE_COPY.heroCtaHref}>
                <span className="f-roll">
                  <span className="f-roll__in">
                    <span className="f-roll__t">{SERVICES_PAGE_COPY.heroCta}</span>
                    <span className="f-roll__t f-roll__t--b" aria-hidden="true">
                      {SERVICES_PAGE_COPY.heroCta}
                    </span>
                  </span>
                </span>
                <span className="f-showall__arrs" aria-hidden="true">
                  <ShowAllArrow />
                  <ShowAllArrow back />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* What I do */}
        <section className="ab-sec ab-sv" aria-labelledby="sv-list">
          <div className="f-grid" data-sv-reveal="true">
            <h2 className="ab-sv__title" id="sv-list">
              {SERVICES_PAGE_COPY.listTitle}
            </h2>

            <p className="ab-sv__run" data-pg="true" data-pr="el">
              {SERVICES_ITEMS.map((item, index) => (
                <Fragment key={item.slug}>
                  <span className="ab-sv__n">{item.shortName}</span>
                  {index < SERVICES_ITEMS.length - 1 && (
                    <i className="ab-sv__sep" aria-hidden="true">
                      &nbsp;/{" "}
                    </i>
                  )}
                </Fragment>
              ))}
            </p>

            <ul className="ab-sv__texts" data-pg="true">
              {SERVICES_ITEMS.map((item) => (
                <li key={item.slug}>
                  <h3 data-pr="lines">{item.title}</h3>
                  <p data-pr="lines">
                    {item.descriptionPrefix}
                    {item.descriptionUsd && (
                      <span data-usd={item.descriptionUsd.amount}>
                        {item.descriptionUsd.display}
                      </span>
                    )}
                    {item.descriptionSuffix}
                  </p>
                  <p className="sv-price" data-pr="lines">
                    {item.pricePrefix}
                    <span data-usd={item.priceUsd}>{item.priceDisplay}</span>
                    {item.priceSuffix}
                  </p>
                  <span data-pr="el">
                    <Link className="ab-sv__go f-u" href={item.href}>
                      {SERVICES_PAGE_COPY.seeServiceLabel}
                      <span className="sr-only">: {item.title}</span>
                      <ServiceArrow />
                    </Link>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Who I work with */}
        <nav className="ab-sec f-grid sv-more" aria-labelledby="sv-more">
          <div className="ab-wide" data-pg="true" data-sv-reveal="true">
            <h2 className="sv-more__title" id="sv-more" data-pr="lines">
              {SERVICES_PAGE_COPY.moreTitle}
            </h2>
            <ul className="ab-tools sv-more__list">
              {SERVICES_AUDIENCES.map((audience) => (
                <li key={audience.label} data-pr="el">
                  {audience.href ? (
                    <Link className="sv-more__link f-u" href={audience.href}>
                      {audience.label}
                    </Link>
                  ) : (
                    <span className="sv-more__link">{audience.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Full-bleed red CTA */}
        <section className="ab-cta" data-pg="true" aria-labelledby="sv-cta">
          <div className="f-grid" data-sv-reveal="true">
            <h2 className="ab-cta__title" id="sv-cta" data-pr="lines">
              {SERVICES_PAGE_COPY.ctaTitle}
            </h2>
            <div className="ab-cta__side">
              <p className="ab-cta__text" data-pr="lines">
                {SERVICES_PAGE_COPY.ctaText}
              </p>
              <div data-pr="el">
                <Link
                  className="ab-cta__go"
                  data-fx-btn="true"
                  href={SERVICES_PAGE_COPY.ctaHref}
                >
                  <span
                    className="ab-cta__fill"
                    data-fx-host="true"
                    aria-hidden="true"
                  />
                  <span data-fx-t="true">{SERVICES_PAGE_COPY.ctaButton}</span>
                  <CtaArrow />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <ServicesEffects />
    </div>
  );
}
