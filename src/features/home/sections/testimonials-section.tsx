import { TESTIMONIALS } from "@/data/pages/home/testimonials-data";
import { ContactSection } from "./contact-section";
import { TestimonialsCarousel } from "./testimonials-carousel";

export function TestimonialsSection() {
  return (
    <div className="f-kw">
      <div className="f-kw-bg" aria-hidden="true">
        <div className="f-kw-grain" />
      </div>
      <section className="f-sec f-rv" id="reviews" data-tone="black">
        <div className="f-grid">
          <h2 className="f-rv__title">What people say</h2>
          <TestimonialsCarousel items={TESTIMONIALS} label="What people say" />
        </div>
      </section>
      <ContactSection />
    </div>
  );
}
