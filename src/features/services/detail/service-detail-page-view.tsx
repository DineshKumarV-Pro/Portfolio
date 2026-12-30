import Link from "next/link";
import { Fragment } from "react";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import {
  segmentsToPlainText,
  type InlineSegment,
  type ServiceDetailData,
} from "@/data/pages/services/service-detail-data";
import { ServiceDetailEffects } from "./service-detail-effects";
import "../services.css";
import "./service-detail.css";

function renderInline(segments: readonly InlineSegment[]) {
  return segments.map((seg, i) => {
    switch (seg.type) {
      case "text":
        return <Fragment key={i}>{seg.value}</Fragment>;
      case "link":
        return (
          <Link key={i} className="dc-a" href={seg.href}>
            {seg.text}
          </Link>
        );
      case "usd":
        return (
          <span key={i} data-usd={seg.amount}>
            {seg.display}
          </span>
        );
      case "cur":
        return (
          <span key={i} data-cur-name="">
            {seg.text}
          </span>
        );
    }
  });
}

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

function CaseArrow() {
  return (
    <svg className="sv-case__arr" viewBox="0 0 16 16" aria-hidden="true">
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

export function ServiceDetailPageView({ data }: { data: ServiceDetailData }) {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.hero.title,
    description: data.meta.description,
    url: data.meta.canonical,
    provider: {
      "@type": "ProfessionalService",
      name: SITE_METADATA.name,
      url: SITE_METADATA.url,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: segmentsToPlainText(item.a),
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_METADATA.url}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${SITE_METADATA.url}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: data.hero.title,
        item: data.meta.canonical,
      },
    ],
  };

  return (
    <div className="ab-page sv-page sv-detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="ab sv">
        {/* Hero */}
        <section className="sv-hero f-grid" aria-labelledby="sv-title">
          <h1 className="sv-title" id="sv-title">
            {data.hero.title}
          </h1>
          <div className="sv-hero__side" data-pg="true">
            <p className="sv-lead" data-pr="lines">
              {renderInline(data.hero.lead)}
            </p>
            <p className="sv-price" data-pr="el">
              {renderInline(data.hero.price)}
            </p>
            <div data-pr="el">
              <Link className="f-showall" href={data.hero.ctaHref}>
                <span className="f-roll">
                  <span className="f-roll__in">
                    <span className="f-roll__t">{data.hero.ctaLabel}</span>
                    <span className="f-roll__t f-roll__t--b" aria-hidden="true">
                      {data.hero.ctaLabel}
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

        {/* What's included / The plans / What's checked / What you get / What I build */}
        <section className="ab-sec ab-sv" aria-labelledby="sv-included">
          <div className="f-grid" data-sv-reveal="true">
            <h2 className="ab-sv__title" id="sv-included">
              {data.included.heading}
            </h2>

            <p className="ab-sv__run" data-pg="true" data-pr="el">
              {data.included.items.map((item, index) => (
                <Fragment key={item.title}>
                  <span className="ab-sv__n">{item.title}</span>
                  {index < data.included.items.length - 1 && (
                    <i className="ab-sv__sep" aria-hidden="true">
                      &nbsp;/{" "}
                    </i>
                  )}
                </Fragment>
              ))}
            </p>

            <ul className="ab-sv__texts" data-pg="true">
              {data.included.items.map((item) => (
                <li key={item.title}>
                  <h3 data-pr="lines">{item.title}</h3>
                  <p data-pr="lines">{renderInline(item.body)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Optional: Who it is for (Sprint, Fractional, Design Systems only) */}
        {data.fit && (
          <section className="ab-sec f-grid sv-faq sv-fit" aria-labelledby="sv-fit">
            <div className="ab-wide" data-pg="true" data-sv-reveal="true">
              <header className="ab-head">
                <h2 className="f-title ab-title2" id="sv-fit" data-pr="lines">
                  {data.fit.heading}
                </h2>
              </header>
              <dl className="sv-faq__list">
                {data.fit.rows.map((row) => (
                  <div className="sv-faq__row" key={row.q}>
                    <span className="dc-rule" data-pr="rule" aria-hidden="true" />
                    <dt className="sv-faq__q" data-pr="lines">
                      {row.q}
                    </dt>
                    <dd className="sv-faq__a" data-pr="lines">
                      {renderInline(row.a)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {/* Selected work / Product work / Websites I've designed */}
        <section className="ab-sec f-grid sv-work" aria-labelledby="sv-work">
          <div className="ab-wide" data-pg="true" data-sv-reveal="true">
            <header className="ab-head sv-work__head">
              <h2 className="f-title ab-title2" id="sv-work" data-pr="lines">
                {data.work.heading}
              </h2>
              <div data-pr="el">
                <Link className="f-showall" href={data.work.ctaHref}>
                  <span className="f-roll">
                    <span className="f-roll__in">
                      <span className="f-roll__t">{data.work.ctaLabel}</span>
                      <span className="f-roll__t f-roll__t--b" aria-hidden="true">
                        {data.work.ctaLabel}
                      </span>
                    </span>
                  </span>
                  <span className="f-showall__arrs" aria-hidden="true">
                    <ShowAllArrow />
                    <ShowAllArrow back />
                  </span>
                </Link>
              </div>
            </header>

            <ul className="sv-cases" data-n={data.work.cases.length}>
              {data.work.cases.map((project) => (
                <li className="sv-case" key={project.href} data-pr="el">
                  <Link className="sv-case__card" href={project.href}>
                    <span className="sv-case__media">
                      {/* eslint-disable-next-line @next/next/no-img-element -- exact original dimensions and unoptimized local WebP assets */}
                      <img
                        alt=""
                        loading="lazy"
                        width={1280}
                        height={720}
                        decoding="async"
                        className="sv-case__img"
                        style={{ color: "transparent" }}
                        src={project.image}
                      />
                    </span>
                    <span className="sv-case__cap">
                      <span className="sv-case__title">{project.title}</span>
                      <span className="sv-case__kind">{project.kind}</span>
                      <span className="sv-case__go">
                        Case study
                        <CaseArrow />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Process steps */}
        <section
          className="ab-sec ab-steps-sec f-grid"
          aria-labelledby="sv-process"
        >
          <div className="ab-wide" data-pg="true" data-sv-reveal="true">
            <header className="ab-head">
              <h2 className="f-title ab-title2" id="sv-process" data-pr="lines">
                {data.process.heading}
              </h2>
            </header>
            <ol className="ab-steps">
              {data.process.steps.map((step) => (
                <li className="ab-step" key={step.n}>
                  <span className="dc-rule" data-pr="rule" aria-hidden="true" />
                  <span className="ab-step__n" data-pr="el" aria-hidden="true">
                    {step.n}
                  </span>
                  <h3 className="ab-step__name" data-pr="lines">
                    {step.name}
                  </h3>
                  <p className="ab-step__text" data-pr="lines">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Questions / FAQ */}
        <section className="ab-sec f-grid sv-faq" aria-labelledby="sv-faq">
          <div className="ab-wide" data-pg="true" data-sv-reveal="true">
            <header className="ab-head">
              <h2 className="f-title ab-title2" id="sv-faq" data-pr="lines">
                {data.faq.heading}
              </h2>
            </header>
            <dl className="sv-faq__list">
              {data.faq.items.map((item) => (
                <div className="sv-faq__row" key={item.q}>
                  <span className="dc-rule" data-pr="rule" aria-hidden="true" />
                  <dt className="sv-faq__q" data-pr="lines">
                    {item.q}
                  </dt>
                  <dd className="sv-faq__a" data-pr="lines">
                    {renderInline(item.a)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* More services */}
        <nav className="ab-sec f-grid sv-more" aria-labelledby="sv-more">
          <div className="ab-wide" data-pg="true" data-sv-reveal="true">
            <h2 className="sv-more__title" id="sv-more" data-pr="lines">
              {data.more.heading}
            </h2>
            <ul className="ab-tools sv-more__list">
              {data.more.links.map((link) => (
                <li key={link.href} data-pr="el">
                  <Link className="sv-more__link f-u" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Full-bleed red CTA */}
        <section className="ab-cta" data-pg="true" aria-labelledby="sv-cta">
          <div className="f-grid" data-sv-reveal="true">
            <h2 className="ab-cta__title" id="sv-cta" data-pr="lines">
              {data.cta.title}
            </h2>
            <div className="ab-cta__side">
              <p className="ab-cta__text" data-pr="lines">
                {data.cta.text}
              </p>
              <div data-pr="el">
                <Link
                  className="ab-cta__go"
                  data-fx-btn="true"
                  href={data.cta.href}
                >
                  <span
                    className="ab-cta__fill"
                    data-fx-host="true"
                    aria-hidden="true"
                  />
                  <span data-fx-t="true">{data.cta.label}</span>
                  <CtaArrow />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <ServiceDetailEffects />
    </div>
  );
}
