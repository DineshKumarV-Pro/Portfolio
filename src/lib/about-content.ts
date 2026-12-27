export interface AboutContent {
  srHeading: string;
  ledeBefore: readonly string[];
  badge: {
    ariaLabel: string;
    src: string;
    alt: string;
    isMark: boolean;
  };
  ledeAfter: readonly string[];
  bodyParagraphs: readonly string[];
  cta: {
    label: string;
    href: string;
  };
}

export const ABOUT_CONTENT: AboutContent = {
  srHeading: "About me",
  ledeBefore: ["I'm", "Dinesh"],
  badge: {
    ariaLabel: "Dinesh Kumar",
    // Swap to a personal headshot path later with isMark: false
    src: "/hero/Logo-dinesh-kumar.svg",
    alt: "",
    isMark: true,
  },
  ledeAfter: [
    "—",
    "Developer,",
    "Product",
    "Builder",
    "/",
    "Entrepreneur",
    "based",
    "in",
    "India,",
    "building",
    "with",
    "code",
    "from",
    "day",
    "one.",
    "I",
    "ship",
    "focused",
    "web",
    "products,",
    "interfaces,",
    "and",
    "systems",
    "—",
    "down",
    "to",
    "the",
    "details",
    "that",
    "matter.",
  ],
  bodyParagraphs: [
    "I'm Dinesh Kumar (Dk), a developer, product builder, and entrepreneur based in India. I'm currently pursuing a B.E. in Computer Science and Engineering at Alpha College of Engineering, graduating in 2029. Alongside my degree, I founded ALPHA CodeX to turn technical ideas into practical software and build a community centered on learning by shipping.",
    "I approach product building from first principles, working directly in code from the very start so design decisions and engineering stay aligned. Every project is an opportunity to sharpen my craft across frontend systems, interaction quality, and modern web architecture — focusing on software that feels intentional, fast, and clear for the people using it.",
  ],
  cta: {
    label: "More about me",
    // Update to "/about" once a dedicated About page is created
    href: "#about",
  },
};
