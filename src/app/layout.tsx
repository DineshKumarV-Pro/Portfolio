import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { OpenAIHeader } from "@/components/header/OpenAIHeader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dinesh Kumar — Creative Developer & Design Engineer",
  description:
    "Experimental editorial portfolio of Dinesh Kumar featuring interactive web architecture, motion engineering, and design systems.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "dark h-full antialiased scroll-smooth",
        inter.variable,
        geistMono.variable
      )}
    >
      <body className="min-h-full flex flex-col bg-black text-white font-sans selection:bg-white selection:text-black">
        <OpenAIHeader />
        {children}
      </body>
    </html>
  );
}
