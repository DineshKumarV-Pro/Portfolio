"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100svh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "clamp(28px, 4vw, 48px) clamp(20px, 4vw, 40px)",
          boxSizing: "border-box",
          backgroundColor: "#0f0000",
          color: "#f6efed",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <span
            style={{
              fontSize: "14px",
              fontWeight: 500,
              letterSpacing: "-0.01em",
            }}
          >
            melon studio
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontFamily: "ui-monospace, monospace",
              fontSize: "12px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "rgba(246, 239, 237, 0.72)",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "999px",
                backgroundColor: "#ff0000",
              }}
            />
            Recovery
          </span>
        </header>

        <main
          style={{
            width: "100%",
            maxWidth: "760px",
            marginBlock: "clamp(48px, 10svh, 112px)",
          }}
        >
          <p
            style={{
              margin: "0 0 20px",
              fontFamily: "ui-monospace, monospace",
              fontSize: "12px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "rgba(246, 239, 237, 0.62)",
            }}
          >
            Application error
          </p>

          <h1
            style={{
              margin: 0,
              fontSize: "clamp(2.5rem, 7vw, 5.25rem)",
              fontWeight: 300,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
            }}
          >
            Something went wrong
          </h1>

          <p
            style={{
              margin: "24px 0 0",
              fontSize: "clamp(1.0625rem, 1.4vw, 1.25rem)",
              lineHeight: 1.5,
              color: "rgba(246, 239, 237, 0.78)",
              maxWidth: "52ch",
            }}
          >
            A critical error prevented the page from rendering. Try again to
            recover, or return to the homepage.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "16px 28px",
              marginTop: "36px",
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                minHeight: "48px",
                padding: "0 24px",
                borderRadius: "999px",
                border: "1px solid #f6efed",
                backgroundColor: "#f6efed",
                color: "#0f0000",
                fontFamily: "inherit",
                fontSize: "15px",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Try again
            </button>

            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- intentional full-page navigation recovery outside the crashed root layout/router */}
            <a
              href="/"
              style={{
                color: "rgba(246, 239, 237, 0.85)",
                fontSize: "15px",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              Back to home
            </a>
          </div>
        </main>

        <footer
          style={{
            paddingTop: "20px",
            borderTop: "1px solid rgba(246, 239, 237, 0.16)",
            fontFamily: "ui-monospace, monospace",
            fontSize: "12px",
            color: "rgba(246, 239, 237, 0.55)",
          }}
        >
          © 2026 melon studio
        </footer>
      </body>
    </html>
  );
}
