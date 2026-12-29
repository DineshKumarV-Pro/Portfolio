import { HeroSection } from "@/features/home";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div
        aria-hidden="true"
        style={{ minHeight: "100vh", background: "var(--black)" }}
      />
    </>
  );
}
