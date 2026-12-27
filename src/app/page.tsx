import { HeroExperience } from "@/components/hero-experience";
import { LatestWorkSection } from "@/components/latest-work-section";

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
      </main>
    </>
  );
}
