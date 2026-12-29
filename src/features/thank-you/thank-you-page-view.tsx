import Link from "next/link";
import { CONTACT_EMAIL } from "@/data/pages/contact/contact-data";
import "@/styles/foundations/system-pages.css";

export function ThankYouPageView() {
  return (
    <section
      className="sys-page sys-page--in-layout"
      aria-labelledby="thank-you-title"
    >
      <div className="sys-main">
        <p className="sys-kicker">
          <span className="sys-dot" aria-hidden="true" />
          Inquiry confirmation
        </p>

        <h1 id="thank-you-title" className="sys-title">
          Thank you
        </h1>

        <p className="sys-lead">
          This page is the confirmation step after sharing a project brief with
          melon studio. Once your message is received, I review the details and
          reply personally within one working day.
        </p>

        <p className="sys-note" role="note">
          Heads up: direct online form delivery is not connected on this build,
          so visiting this page does not confirm a message was sent. To start a
          project right away, please email{" "}
          <a className="f-u" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>

        <div className="sys-actions">
          <a className="sys-btn" href={`mailto:${CONTACT_EMAIL}`}>
            Email {CONTACT_EMAIL}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>

          <Link className="sys-link f-u" href="/">
            Back to home
          </Link>

          <Link className="sys-link f-u" href="/work">
            Explore work
          </Link>

          <Link className="sys-link f-u" href="/contact">
            Back to contact
          </Link>
        </div>

        <dl className="sys-meta">
          <div className="sys-meta__item">
            <dt>Direct email</dt>
            <dd>
              <a className="f-u" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </dd>
          </div>
          <div className="sys-meta__item">
            <dt>Typical reply</dt>
            <dd>Within one working day</dd>
          </div>
          <div className="sys-meta__item">
            <dt>Studio</dt>
            <dd>Poznań, Poland (CET/CEST)</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
