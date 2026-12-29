import { AboutEffects } from "../effects/about-effects";

const LEDE_BEFORE_FACE = ["I'm", "Piotr"];
const LEDE_AFTER_FACE = [
  "—",
  "Product",
  "Designer",
  "/",
  "Design",
  "Engineer",
  "based",
  "in",
  "Poland,",
  "deep",
  "into",
  "Design",
  "Systems.",
  "I",
  "build",
  "slick",
  "SaaS",
  "products,",
  "apps,",
  "and",
  "websites",
  "-",
  "down",
  "to",
  "the",
  "details",
  "that",
  "make",
  "them",
  "click.",
];

export function AboutSection() {
  return (
    <section className="ch f-sec f-about" id="about" data-tone="white">
      <div className="f-grid">
        <h2 className="sr-only">About me</h2>
        <p className="f-lede">
          {LEDE_BEFORE_FACE.map((word, index) => (
            <span key={`b-${index}`}>
              <span className="f-w">{word}</span>{" "}
            </span>
          ))}
          <span className="f-w f-face" role="img" aria-label="Piotr">
            {/* eslint-disable-next-line @next/next/no-img-element -- exact original dimensions and unoptimized local PNG portrait */}
            <img
              alt=""
              loading="lazy"
              width={120}
              height={120}
              decoding="async"
              className="f-face__img"
              style={{ color: "transparent" }}
              src="/media/home/about/head.png"
            />
          </span>{" "}
          {LEDE_AFTER_FACE.map((word, index) => (
            <span key={`a-${index}`}>
              <span className="f-w">{word}</span>
              {index < LEDE_AFTER_FACE.length - 1 ? " " : null}
            </span>
          ))}
        </p>

        <div className="f-about__body">
          <p>
            melon studio is the one-person design studio of Piotr Brzeziński, a
            product designer and design engineer based in Poznań, Poland. It
            designs SaaS products, web and mobile apps, design systems and
            websites for startups and SaaS teams, and builds websites in Next.js
            and Tailwind CSS. Currently, I&apos;m focused on growing in AI and
            design engineering.
          </p>
          <p>
            I build projects in code from the very start, checking my work with
            developers along the way. This new way of designing, where a
            designer can work in code, really excites me. I&apos;m also a fan of
            sharing knowledge - whether it&apos;s mentoring teams, giving
            feedback, helping people level up in Figma, or showing how AI can
            actually make our work smarter, faster, and more fun.
          </p>
        </div>

        <a className="f-showall f-about__more" href="/about">
          <span className="f-roll">
            <span className="f-roll__in">
              <span className="f-roll__t">More about me</span>
              <span className="f-roll__t f-roll__t--b" aria-hidden="true">
                More about me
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
      <AboutEffects />
    </section>
  );
}
