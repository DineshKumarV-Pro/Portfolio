import Image from "next/image";
import Link from "next/link";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import "@/styles/foundations/system-pages.css";

export default function NotFound() {
  return (
    <div className="sys-page">
      <header className="sys-head">
        <Link
          className="sys-logo"
          href="/"
          aria-label="Dinesh Kumar, home"
        >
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
          Error 404
        </span>
      </header>

      <main className="sys-main" aria-labelledby="not-found-title">
        <p className="sys-code" aria-hidden="true">
          404
        </p>

        <h1 id="not-found-title" className="sys-title">
          Page not found
        </h1>

        <p className="sys-lead">
          The page you are looking for does not exist, may have been moved, or
          is no longer available at this address.
        </p>

        <div className="sys-actions">
          <Link className="sys-btn" href="/">
            Back to home
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </Link>

          <Link className="sys-link f-u" href="/work">
            Work
          </Link>

          <Link className="sys-link f-u" href="/services">
            Services
          </Link>

          <Link className="sys-link f-u" href="/insights">
            Insights
          </Link>

          <Link className="sys-link f-u" href="/contact">
            Contact
          </Link>
        </div>
      </main>

      <footer className="sys-foot">
        <span>© 2026 {SITE_METADATA.name}</span>
        <nav className="sys-foot__links" aria-label="Fallback navigation">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </footer>
    </div>
  );
}
