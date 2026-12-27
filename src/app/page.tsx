import { HeroExperience } from "@/components/hero-experience";
import { LatestWorkSection } from "@/components/latest-work-section";
import { AboutSection } from "@/components/about-section";
import { ExperienceSection } from "@/components/experience-section";
import { InsightsSection } from "@/components/insights-section";

export default function HomePage() {
  return (
    <>
      <a className="skip sr-only" href="#main">
        Skip to content
      </a>
      <div className="f-page" aria-hidden="true" />
      <main id="main" tabIndex={-1}>
        <HeroExperience />
        <LatestWorkSection />
        <div id="chapters">
          <AboutSection />
          <ExperienceSection />
          <InsightsSection />
        </div>
      </main>
    </>
  );
}
