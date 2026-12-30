import { ContactEffects } from "../effects/contact-effects";

export function ContactSection() {
  return (
    <section className="f-sec f-contact" id="contact" data-tone="black">
      <div className="f-grid">
        <h2 className="sr-only">Contact</h2>
        <a className="f-contact__mail f-u" href="mailto:hello@Dinesh.Kumar">
          hello@Dinesh.Kumar
        </a>
        <a className="f-showall f-contact__go" href="/contact">
          <span className="f-roll">
            <span className="f-roll__in">
              <span className="f-roll__t">Start a project</span>
              <span className="f-roll__t f-roll__t--b" aria-hidden="true">
                Start a project
              </span>
            </span>
          </span>
          <span className="f-showall__arrs" aria-hidden="true">
            <svg className="f-showall__arr" viewBox="0 0 16 16">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
            <svg className="f-showall__arr f-showall__arr--b" viewBox="0 0 16 16">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </span>
        </a>
      </div>
      <ContactEffects />
    </section>
  );
}
