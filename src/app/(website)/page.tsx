import type { Metadata } from "next";
import { SITE_METADATA } from "@/data/metadata/site-metadata";
import {
  AboutSection,
  ClientsSection,
  ExperienceSection,
  HeroSection,
  HomeHeadingEffects,
  InsightsSection,
  LatestWorkSection,
  TestimonialsSection,
  ToneEffects,
} from "@/features/home";

export const metadata: Metadata = {
  title: "Dinesh Kumar — UX/UI, product design & websites",
  description:
    "I design and build websites and digital products. SaaS products, design systems and Next.js websites for teams in the US and Europe.",
  alternates: {
    canonical: SITE_METADATA.url,
  },
  openGraph: {
    title: "Dinesh Kumar — UX/UI, product design & websites",
    description:
      "I design and build websites and digital products. SaaS products, design systems and Next.js websites for teams in the US and Europe.",
    url: SITE_METADATA.url,
    siteName: SITE_METADATA.name,
    locale: SITE_METADATA.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinesh Kumar — UX/UI, product design & websites",
    description:
      "I design and build websites and digital products. SaaS products, design systems and Next.js websites for teams in the US and Europe.",
  },
};

export default function HomePage() {
  return (
    <>
      <div className="f-page" aria-hidden="true" />
      <HeroSection />
      <LatestWorkSection />
      <div id="chapters">
        <AboutSection />
        <ExperienceSection />
        <InsightsSection />
        <ClientsSection />
        <TestimonialsSection />
        <HomeHeadingEffects />
      </div>
      <ToneEffects />
    </>
  );
}
