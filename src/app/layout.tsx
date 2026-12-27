import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dk — Dinesh Kumar | Developer, Product Builder & Entrepreneur",
  description:
    "Personal portfolio of Dinesh Kumar (Dk) — Developer, Product Builder, and Entrepreneur based in India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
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
      <body>{children}</body>
    </html>
  );
}
