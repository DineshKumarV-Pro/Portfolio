import Image from "next/image";
import { CONTACT_EMAIL } from "@/data/pages/contact/contact-data";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import "@/styles/foundations/system-pages.css";

export function MaintenancePageView() {
  return (
    <div className="sys-page">
      <header className="sys-head">
        <span className="sys-logo">
          <Image
            src="/brand/Logo-dinesh-kumar.svg"
            alt="Dinesh Kumar"
            width={114}
            height={50}
            priority
            unoptimized
          />
        </span>

        <span className="sys-badge">
          <span className="sys-dot sys-dot--pulse" aria-hidden="true" />
          Maintenance
        </span>
      </header>

      <main className="sys-main" aria-labelledby="maintenance-title">
        <p className="sys-kicker">Temporary downtime</p>

        <h1 id="maintenance-title" className="sys-title">
          Back shortly
        </h1>

        <p className="sys-lead">
          {SITE_METADATA.name} is temporarily offline while scheduled updates
          are deployed. Please check back in a little while.
        </p>

        <div className="sys-actions">
          <a className="sys-btn" href={`mailto:${CONTACT_EMAIL}`}>
            Email {CONTACT_EMAIL}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>

        <dl className="sys-meta">
          <div className="sys-meta__item">
            <dt>Status</dt>
            <dd>Scheduled maintenance</dd>
          </div>
          <div className="sys-meta__item">
            <dt>Contact</dt>
            <dd>
              <a className="f-u" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </dd>
          </div>
          <div className="sys-meta__item">
            <dt>Location</dt>
            <dd>Poznań, Poland (CET/CEST)</dd>
          </div>
        </dl>
      </main>

      <footer className="sys-foot">
        <span>© 2026 {SITE_METADATA.name}</span>
        <span>Temporary maintenance screen</span>
      </footer>
    </div>
  );
}
