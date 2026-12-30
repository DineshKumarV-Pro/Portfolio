import type { Metadata } from "next";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import { ContactPageView } from "@/features/contact";

export const metadata: Metadata = {
  title: "Start a project or book a 20-minute call — Dinesh Kumar",
  description:
    "Tell me about your product or website and a rough budget. I reply within one working day. Based in Poznań, Poland; remote for teams in the US and Europe.",
  alternates: {
    canonical: `${SITE_METADATA.url}/contact`,
  },
  openGraph: {
    title: "Start a project or book a 20-minute call — Dinesh Kumar",
    description:
      "Tell me about your product or website and a rough budget. I reply within one working day. Based in Poznań, Poland; remote for teams in the US and Europe.",
    url: `${SITE_METADATA.url}/contact`,
    siteName: SITE_METADATA.name,
    locale: SITE_METADATA.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Start a project or book a 20-minute call — Dinesh Kumar",
    description:
      "Tell me about your product or website and a rough budget. I reply within one working day. Based in Poznań, Poland; remote for teams in the US and Europe.",
  },
};

export default function ContactPage() {
  return <ContactPageView />;
}
