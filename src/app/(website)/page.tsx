import {
  AboutSection,
  ClientsSection,
  ExperienceSection,
  HeroSection,
  HomeHeadingEffects,
  InsightsSection,
  LatestWorkSection,
  SmoothScroll,
  TestimonialsSection,
  ToneEffects,
} from "@/features/home";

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
      <SmoothScroll />
      <ToneEffects />
    </>
  );
}
