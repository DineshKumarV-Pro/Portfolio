"use client";

import Image from "next/image";
import Link from "next/link";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import "@/styles/foundations/system-pages.css";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="sys-page">
      <header className="sys-head">
        <Link className="sys-logo" href="/" aria-label="Dinesh Kumar, home">
          <Image
            src="/brand/Logo-dinesh-kumar.svg"
            alt="Dinesh Kumar"
            width={114}
            height={50}
            priority
            unoptimized
          />
        </Link>

        <span className="sys-badge">
          <span className="sys-dot" aria-hidden="true" />
          Unexpected error
        </span>
      </header>

      <main className="sys-main" aria-labelledby="error-title">
        <p className="sys-kicker">Something went wrong</p>

        <h1 id="error-title" className="sys-title">
          We hit a snag
        </h1>

        <p className="sys-lead">
          An unexpected error interrupted this page. You can try loading it
          again or head back to the homepage.
        </p>

        <div className="sys-actions">
          <button type="button" className="sys-btn" onClick={() => reset()}>
            Try again
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </button>

          <Link className="sys-link f-u" href="/">
            Back to home
          </Link>

          <Link className="sys-link f-u" href="/contact">
            Contact
          </Link>
        </div>
      </main>

      <footer className="sys-foot">
        <span>© 2026 {SITE_METADATA.name}</span>
        <span>No technical details are displayed for your safety.</span>
      </footer>
    </div>
  );
}
