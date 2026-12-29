import { LiveClock } from "@/components/shared/live-clock";
import {
  CONTACT_BOOKING_URL,
  CONTACT_COPY,
  CONTACT_EMAIL,
  CONTACT_JSON_LD,
} from "@/data/pages/contact/contact-data";
import { ContactEffects } from "./contact-effects";
import { ContactForm } from "./contact-form";
import "./contact.css";

function MaskLine({ children }: { children: React.ReactNode }) {
  return (
    <span className="mask">
      <span className="up">{children}</span>
    </span>
  );
}

export function ContactPageView() {
  return (
    <div className="ct-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(CONTACT_JSON_LD),
        }}
      />

      <div className="ct">
        <header className="dc-hero f-grid" data-pg="true">
          <div className="ct-lead">
            <p className="ct-avail" data-pr="el">
              <span className="ct-avail__dot" aria-hidden="true" />
              {CONTACT_COPY.availability}
            </p>
            <h1 className="dc-title" data-pr="lines">
              {CONTACT_COPY.title}
            </h1>
          </div>

          <div className="dc-aside">
            <p className="dc-lede" data-pr="lines">
              {CONTACT_COPY.lede}
            </p>
            <dl className="dc-meta">
              <div>
                <dt>
                  <MaskLine>{CONTACT_COPY.meta.email}</MaskLine>
                </dt>
                <dd>
                  <MaskLine>
                    <a className="f-u" href={`mailto:${CONTACT_EMAIL}`}>
                      {CONTACT_EMAIL}
                    </a>
                  </MaskLine>
                </dd>
              </div>
              <div>
                <dt>
                  <MaskLine>{CONTACT_COPY.meta.call}</MaskLine>
                </dt>
                <dd>
                  <MaskLine>
                    <a
                      className="f-u"
                      href={CONTACT_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {CONTACT_COPY.meta.callLink}
                      <svg
                        viewBox="0 0 16 16"
                        width="0.75em"
                        height="0.75em"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={{
                          marginLeft: "0.3em",
                          verticalAlign: "-0.05em",
                        }}
                      >
                        <path d="M4 12 12 4M5.5 4H12v6.5" />
                      </svg>
                    </a>
                  </MaskLine>
                </dd>
              </div>
              <div>
                <dt>
                  <MaskLine>{CONTACT_COPY.meta.reply}</MaskLine>
                </dt>
                <dd>
                  <MaskLine>{CONTACT_COPY.meta.replyText}</MaskLine>
                </dd>
              </div>
              <div>
                <dt>
                  <MaskLine>{CONTACT_COPY.meta.time}</MaskLine>
                </dt>
                <dd>
                  <MaskLine>
                    <LiveClock cityLabel="Poznań, Poland" />
                  </MaskLine>
                </dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="ct-body f-grid">
          <ContactForm />
        </div>
      </div>

      <ContactEffects />
    </div>
  );
}
