import { ClientsEffects } from "./clients-effects";
import { CLIENTS_GRID_HTML } from "./clients-markup";

export function ClientsSection() {
  return (
    <section
      className="f-clients"
      id="clients"
      aria-labelledby="f-clients-title"
      data-tone="black"
    >
      <div className="f-grid f-clients__head">
        <h2 className="f-clients__title" id="f-clients-title">
          Clients
        </h2>
        <p className="f-clients__note">
          Brands and teams I have designed for: in-house, with agencies and as a
          freelancer.
        </p>
      </div>
      <div className="f-grid">
        <ul
          className="f-cl"
          dangerouslySetInnerHTML={{ __html: CLIENTS_GRID_HTML }}
        />
      </div>
      <ClientsEffects />
    </section>
  );
}
