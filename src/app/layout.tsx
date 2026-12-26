import type { Metadata } from "next";
import "./globals.css";
import "../components/hero/hero.css";
import { PortfolioHeader } from "@/components/header/PortfolioHeader";

export const metadata: Metadata = {
  title: "Dinesh Kumar — Creative Developer & Design Engineer",
  description:
    "The portfolio of Dinesh Kumar, creative developer and design engineer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <PortfolioHeader />
        {children}
      </body>
    </html>
  );
}
