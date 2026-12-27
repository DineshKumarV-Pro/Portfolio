import type { Metadata } from "next";
import { Preloader } from "@/components/preloader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dk — Dinesh Kumar | Developer, Product Builder & Entrepreneur",
  description:
    "Personal portfolio of Dinesh Kumar (Dk) — Developer, Product Builder, and Entrepreneur based in India.",
};

const PRELOADER_GATE_SCRIPT = `(function(){var h=document.documentElement;h.classList.add('motion');try{history.scrollRestoration='manual'}catch(e){}if(/^\\/(?:work\\/[^/]+\\/?)?$/.test(location.pathname)){h.classList.add('f-loading')}else{h.classList.add('motion-revealed')}setTimeout(function(){if(!h.classList.contains('motion-live')){h.classList.remove('motion','f-loading');h.classList.add('motion-revealed','motion-timeout')}},10000)})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: PRELOADER_GATE_SCRIPT }}
        />
        <link
          rel="preload"
          href="/hero/Logo-dinesh-kumar.svg"
          as="image"
          type="image/svg+xml"
        />
        <link
          rel="preload"
          href="/fonts/early-sans-variable-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/lekick-regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/hero/hero-still-1600.webp"
          as="image"
          media="(min-width: 810px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          href="/hero/hero-still-800.webp"
          as="image"
          media="(max-width: 809.98px)"
          fetchPriority="high"
        />
      </head>
      <body>
        <Preloader />
        {children}
      </body>
    </html>
  );
}
