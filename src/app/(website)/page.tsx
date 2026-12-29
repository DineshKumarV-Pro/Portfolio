import {
  AboutSection,
  ClientsSection,
  ExperienceSection,
  HeroSection,
  HomeHeadingEffects,
  InsightsSection,
  LatestWorkSection,
} from "@/features/home";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LatestWorkSection />
      <div id="chapters">
        <AboutSection />
        <ExperienceSection />
        <InsightsSection />
        <ClientsSection />
        <HomeHeadingEffects />
      </div>
    </>
  );
}
