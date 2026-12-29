import Link from "next/link";
import { ExperienceSection } from "@/components/shared/experience";
import { LiveClock } from "@/components/shared/live-clock";
import { CLIENTS_GRID_HTML } from "@/data/site/clients-markup";
import "@/styles/foundations/about-lede.css";
import "@/styles/foundations/clients-grid.css";
import {
  ABOUT_BRIEF_ROWS,
  ABOUT_CERTIFICATIONS,
  ABOUT_FAQ_JSON_LD,
  ABOUT_FAQ_ROWS,
  ABOUT_HERO_AFTER_FACE,
  ABOUT_HERO_BEFORE_FACE,
  ABOUT_PROFILE_JSON_LD,
  ABOUT_SERVICES,
  ABOUT_STEPS,
  ABOUT_TOOLS,
} from "@/data/pages/about/about-data";
import { AboutEffects } from "./about-effects";
import "./about.css";

function ArrowRightIcon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

function ArrowUpRightIcon({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

export function AboutPageView() {
  return (
    <div className="ab-page ab">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ABOUT_PROFILE_JSON_LD),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ABOUT_FAQ_JSON_LD),
        }}
      />

      {/* 1. Hero / About me */}
      <section className="f-sec ab-me" data-tone="white" aria-label="About me">
        <div className="f-grid">
          <h1 className="f-lede">
            {ABOUT_HERO_BEFORE_FACE.map((word) => (
              <span key={word}>
                <span className="f-w">{word}</span>{" "}
              </span>
            ))}
            <span className="f-w f-face" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element -- exact original dimensions and unoptimized local portrait */}
              <img
                alt=""
                loading="eager"
                width={120}
                height={120}
                decoding="async"
                className="f-face__img"
                style={{ color: "transparent" }}
                src="/media/home/about/head.png"
              />
            </span>{" "}
            {ABOUT_HERO_AFTER_FACE.map((word, index) => (
              <span key={`${word}-${index}`}>
                <span className="f-w">{word}</span>
                {index < ABOUT_HERO_AFTER_FACE.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          <div className="f-about__body" data-pg="true">
            <p className="ab-me__lede" data-pr="lines">
              I&apos;m Piotr — Product Designer / Design Engineer based in
              Poland, deep into Design Systems. I build slick SaaS products,
              apps, and websites - down to the details that make them click.
            </p>
            <p data-pr="lines">
              melon studio is the one-person design studio of Piotr Brzeziński,
              a product designer and design engineer based in Poznań, Poland. It
              designs SaaS products, web and mobile apps, design systems and
              websites for startups and SaaS teams, and builds websites in
              Next.js and Tailwind CSS. Currently, I&apos;m focused on growing
              in AI and design engineering.
            </p>
            <p data-pr="lines">
              I build projects in code from the very start, checking my work
              with developers along the way. This new way of designing, where a
              designer can work in code, really excites me. I&apos;m also a fan
              of sharing knowledge - whether it&apos;s mentoring teams, giving
              feedback, helping people level up in Figma, or showing how AI can
              actually make our work smarter, faster, and more fun.
            </p>
          </div>
        </div>
      </section>

      {/* 2. What I do */}
      <section className="ab-sec ab-sv" aria-labelledby="ab-services">
        <div className="f-grid">
          <h2 className="ab-sv__title" id="ab-services">
            What I do
          </h2>
          <p className="ab-sv__run" data-pg="true" data-ab-reveal="" data-pr="el">
            {ABOUT_SERVICES.map((service, index) => (
              <span key={service.name}>
                <span className="ab-sv__n">{service.name}</span>
                {index < ABOUT_SERVICES.length - 1 ? (
                  <i className="ab-sv__sep" aria-hidden="true">
                    &nbsp;/{" "}
                  </i>
                ) : null}
              </span>
            ))}
          </p>
          <ul className="ab-sv__texts" data-pg="true" data-ab-reveal="">
            {ABOUT_SERVICES.map((service) => (
              <li key={service.name}>
                <h3 data-pr="lines">{service.name}</h3>
                <p data-pr="lines">{service.description}</p>
                <span data-pr="el">
                  <Link className="ab-sv__go f-u" href={service.href}>
                    {service.linkLabel}
                    <ArrowRightIcon className="ab-sv__arr" />
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Clients */}
      <section className="ab-sec ab-clients f-grid" aria-labelledby="ab-clients">
        <div className="ab-wide" data-pg="true" data-ab-reveal="">
          <header className="ab-clients__head">
            <h2 className="f-title ab-title2" id="ab-clients" data-pr="lines">
              Clients
            </h2>
            <p className="ab-clients__note" data-pr="lines">
              Brands and teams I have designed for: in-house, with agencies and
              as a freelancer.
            </p>
          </header>
          <ul
            className="f-cl"
            dangerouslySetInnerHTML={{ __html: CLIENTS_GRID_HTML }}
          />
        </div>
      </section>

      {/* 4. Tools */}
      <section className="ab-sec f-grid" aria-labelledby="ab-tools">
        <div className="ab-wide" data-pg="true" data-ab-reveal="">
          <header className="ab-head">
            <h2 className="f-title ab-title2" id="ab-tools" data-pr="lines">
              Tools
            </h2>
          </header>
          <ul className="ab-tools">
            {ABOUT_TOOLS.map((tool) => (
              <li key={tool} data-pr="el">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. How I work */}
      <section
        className="ab-sec ab-steps-sec f-grid"
        aria-labelledby="ab-approach"
      >
        <div className="ab-wide" data-pg="true" data-ab-reveal="">
          <header className="ab-head">
            <h2 className="f-title ab-title2" id="ab-approach" data-pr="lines">
              How I work
            </h2>
          </header>
          <ol className="ab-steps">
            {ABOUT_STEPS.map((step) => (
              <li className="ab-step" key={step.number}>
                <span className="dc-rule" data-pr="rule" aria-hidden="true" />
                <span className="ab-step__n" data-pr="el" aria-hidden="true">
                  {step.number}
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

      {/* 6. Manifesto / Facts */}
      <section className="ab-sec ab-mf f-grid" aria-labelledby="ab-mf">
        <div className="ab-wide" data-pg="true" data-ab-reveal="">
          <h2 className="ab-mf__statement" id="ab-mf" data-pr="lines">
            I design products the way they get built: in code, with the people
            who ship them, down to the details that make them <em>click.</em>
          </h2>
          <dl className="ab-mf__facts">
            <div data-pr="el">
              <dt>Based in</dt>
              <dd>
                <LiveClock cityLabel="Poznań, Poland" />
              </dd>
            </div>
            <div data-pr="el">
              <dt>Focus</dt>
              <dd>Product design, Design systems, Websites</dd>
            </div>
            <div data-pr="el">
              <dt>Now</dt>
              <dd>
                <i className="ab-mf__dot" aria-hidden="true" />
                Open to new projects.
              </dd>
            </div>
            <div data-pr="el">
              <dt>Write</dt>
              <dd>
                <a className="f-u" href="mailto:hello@melon.studio">
                  hello@melon.studio
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 7. melon studio in brief */}
      <section className="ab-sec f-grid sv-faq" aria-labelledby="ab-brief">
        <div className="ab-wide" data-pg="true" data-ab-reveal="">
          <header className="ab-head">
            <h2 className="f-title ab-title2" id="ab-brief" data-pr="lines">
              melon studio in brief
            </h2>
          </header>
          <dl className="sv-faq__list">
            {ABOUT_BRIEF_ROWS.map((row) => (
              <div className="sv-faq__row" key={row.term}>
                <span className="dc-rule" data-pr="rule" aria-hidden="true" />
                <dt className="sv-faq__q" data-pr="lines">
                  {row.term}
                </dt>
                <dd className="sv-faq__a" data-pr="lines">
                  {row.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 8. Experience (reused from homepage) */}
      <ExperienceSection />

      {/* 9. Certifications */}
      <section
        className="f-sec f-split ab-ce"
        data-tone="black"
        aria-labelledby="ab-certs"
      >
        <div className="f-grid">
          <header className="f-split__head">
            <h2 className="f-title" id="ab-certs">
              Certifications
            </h2>
          </header>
          <div className="f-split__body" data-pg="true" data-ab-reveal="">
            <ul className="f-list ab-ce__list">
              {ABOUT_CERTIFICATIONS.map((cert) => (
                <li className="f-row" key={cert.name}>
                  <span className="f-rule" data-pr="rule" aria-hidden="true" />
                  <a
                    className="ab-ce__in"
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-pr="el"
                  >
                    <span className="ab-ce__text">
                      <span className="ab-ce__name">
                        <span className="ab-ce__u">{cert.name}</span>
                      </span>
                      <span className="ab-ce__by">{cert.issuer}</span>
                    </span>
                    <time className="ab-ce__date" dateTime={cert.dateTime}>
                      {cert.dateLabel}
                    </time>
                    <ArrowUpRightIcon className="ab-ce__arr" />
                  </a>
                </li>
              ))}
              <li className="f-row f-row--end" aria-hidden="true">
                <span className="f-rule" data-pr="rule" />
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 10. Questions about melon studio */}
      <section className="ab-sec f-grid sv-faq" aria-labelledby="ab-faq">
        <div className="ab-wide" data-pg="true" data-ab-reveal="">
          <header className="ab-head">
            <h2 className="f-title ab-title2" id="ab-faq" data-pr="lines">
              Questions about melon studio
            </h2>
          </header>
          <dl className="sv-faq__list">
            {ABOUT_FAQ_ROWS.map((row) => (
              <div className="sv-faq__row" key={row.term}>
                <span className="dc-rule" data-pr="rule" aria-hidden="true" />
                <dt className="sv-faq__q" data-pr="lines">
                  {row.term}
                </dt>
                <dd className="sv-faq__a" data-pr="lines">
                  {row.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 11. Closing CTA */}
      <section
        className="ab-cta"
        data-pg="true"
        data-ab-reveal=""
        aria-labelledby="ab-cta"
      >
        <div className="f-grid">
          <h2 className="ab-cta__title" id="ab-cta" data-pr="lines">
            Have a project in mind?
          </h2>
          <div className="ab-cta__side">
            <p className="ab-cta__text" data-pr="lines">
              Tell me two things about it and a rough budget. I reply within one
              working day.
            </p>
            <div data-pr="el">
              <Link className="ab-cta__go" href="/contact">
                <span className="ab-cta__fill" aria-hidden="true" />
                <span>Start a project</span>
                <svg className="ab-cta__arr" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AboutEffects />
    </div>
  );
}
