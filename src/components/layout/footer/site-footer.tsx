import { CookieSettingsButton } from "./cookie-settings";
import {
  FOOTER_LEGAL,
  FOOTER_NOW,
  FOOTER_SERVICES,
  FOOTER_SOCIALS,
} from "./footer-data";
import { LiveClock } from "@/features/home/live-clock";

export function SiteFooter() {
  return (
    <footer className="foot" id="foot">
      <div className="f-foot__col f-foot__contact">
        <p className="f-foot__label">Contact</p>
        <p className="f-foot__cta">
          <span className="f-foot__dot" aria-hidden="true" />
          <a className="f-foot__go f-u" href="/contact">
            Open to new projects.
          </a>
        </p>
        <nav className="f-foot__services" aria-label="Services">
          <p className="f-foot__label" aria-hidden="true">
            Services
          </p>
          <ul className="f-foot__list">
            {FOOTER_SERVICES.map((item) => (
              <li key={item.href}>
                <a className="f-foot__link f-u" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <nav className="f-foot__col f-foot__social" aria-label="Social">
        <p className="f-foot__label" aria-hidden="true">
          Social
        </p>
        <ul className="f-foot__list">
          {FOOTER_SOCIALS.map((item) => (
            <li key={item.href}>
              <a
                className="f-foot__link f-u"
                href={item.href}
                target="_blank"
                rel="noopener"
              >
                {item.label}
                <svg className="f-foot__arr" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4.5 11.5l7-7M6 4.5h5.5V10" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="f-now" role="group" aria-label="Listening and reading">
        <p className="f-now__label f-foot__label">Listening &amp; Reading</p>
        <div className="f-now__list">
          <a
            className="f-now__item f-now__music"
            href={FOOTER_NOW.music.href}
            target="_blank"
            rel="noopener"
            data-playing={String(FOOTER_NOW.music.playing)}
          >
            <span className="f-cover f-cover--album" aria-hidden="true">
              <span className="f-rec__gen">
                <span className="f-rec__gen-t">{FOOTER_NOW.music.title}</span>
                <span className="f-rec__gen-a">{FOOTER_NOW.music.by}</span>
              </span>
            </span>
            <span className="f-now__meta">
              <span className="f-now__kicker">
                <span className="f-eq" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                {FOOTER_NOW.music.kicker}
              </span>
              <span className="f-now__title f-u">{FOOTER_NOW.music.title}</span>
              <span className="f-now__by">{FOOTER_NOW.music.by}</span>
            </span>
          </a>

          <div className="f-now__item f-now__reading">
            <a
              className="f-cover f-cover--book"
              href={FOOTER_NOW.reading.href}
              target="_blank"
              rel="noopener"
              tabIndex={-1}
              aria-hidden="true"
            >
              <span className="f-book__gen">
                <span className="f-book__gen-a">{FOOTER_NOW.reading.by}</span>
                <span className="f-book__gen-t">{FOOTER_NOW.reading.title}</span>
              </span>
            </a>
            <span className="f-now__meta">
              <span className="f-now__kicker">{FOOTER_NOW.reading.kicker}</span>
              <a
                className="f-now__title f-now__link f-u"
                href={FOOTER_NOW.reading.href}
                target="_blank"
                rel="noopener"
              >
                {FOOTER_NOW.reading.title}
              </a>
              <span className="f-now__by">{FOOTER_NOW.reading.by}</span>
            </span>
          </div>
        </div>
      </div>

      <span className="f-foot__rule" aria-hidden="true" />

      <div className="foot__row">
        {/* eslint-disable-next-line @next/next/no-img-element -- exact original dimensions and unoptimized local SVG asset */}
        <img
          alt="Dinesh Kumar"
          loading="lazy"
          width={400}
          height={175}
          decoding="async"
          className="foot__logo"
          style={{ color: "transparent" }}
          src="/brand/dinesh-logo-footer.svg"
        />
        <p className="f-foot__where">
          <LiveClock cityLabel="Poznań, Poland" />
        </p>
        <p className="f-foot__copy">© 2026 melon studio</p>
        <nav className="f-foot__legal" aria-label="Legal">
          <ul>
            {FOOTER_LEGAL.map((item) => (
              <li key={item.href}>
                <a
                  className="f-u"
                  href={item.href}
                  lang={item.lang}
                  hrefLang={item.hrefLang}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="f-foot__settings">
              <CookieSettingsButton />
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
