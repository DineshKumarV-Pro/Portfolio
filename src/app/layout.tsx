import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Preloader } from "@/components/preloader";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import "./globals.css";

export const metadata: Metadata = {
  title: SITE_METADATA.name,
};

const BOOT_SCRIPT = `(function(){var h=document.documentElement;h.classList.add('motion');try{history.scrollRestoration='manual'}catch(e){}if(new RegExp("^\\\\/(?:work\\\\/[^/]+\\\\/?)?$").test(location.pathname))h.classList.add('f-loading');setTimeout(function(){if(!h.classList.contains('motion-live')){h.classList.remove('motion','f-loading');h.classList.add('motion-timeout')}},10000)})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body>
        {children}
        <Preloader />
      </body>
    </html>
  );
}
