import { EditorialDotHero } from "@/components/hero/EditorialDotHero";
import { SelectedWorkSection } from "@/components/work/SelectedWorkSection";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <main id="main" className="min-h-screen bg-black pt-16 text-white">
      <SmoothScroll />
      <EditorialDotHero />
      <SelectedWorkSection />
    </main>
  );
}
