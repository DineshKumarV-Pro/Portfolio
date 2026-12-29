export interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  type: string;
  about: string;
  success: string;
  budget: string;
  timeline: string;
  source: string;
}

export type ContactFieldName = keyof ContactFormValues;
export type ContactErrorCode = "required" | "short" | "long" | "email";
export type ContactErrors = Partial<Record<ContactFieldName, ContactErrorCode>>;

export const CONTACT_EMAIL = "hello@melon.studio";
export const CONTACT_BOOKING_URL = "https://cal.com/melon-studio/intro";

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  companyMax: 120,
  aboutMin: 20,
  aboutMax: 3000,
  successMax: 3000,
  chipMax: 60,
} as const;

export const INITIAL_CONTACT_VALUES: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  type: "",
  about: "",
  success: "",
  budget: "",
  timeline: "",
  source: "",
};

export const CONTACT_FIELD_ORDER: readonly ContactFieldName[] = [
  "name",
  "email",
  "company",
  "type",
  "about",
  "success",
  "budget",
  "timeline",
  "source",
] as const;

export const PROJECT_TYPES: readonly string[] = [
  "Product / SaaS",
  "Website",
  "E-commerce",
  "Design system",
  "App",
  "Audit",
  "Something else",
] as const;

export const BUDGET_OPTIONS: readonly string[] = [
  "Under $5k",
  "$5–10k",
  "$10–25k",
  "$25–50k",
  "Over $50k",
  "Not sure yet",
] as const;

export const TIMELINE_OPTIONS: readonly string[] = [
  "As soon as possible",
  "In 1–3 months",
  "Later this year",
  "Just exploring",
] as const;

export const SOURCE_OPTIONS: readonly string[] = [
  "Google search",
  "ChatGPT / AI assistant",
  "LinkedIn",
  "Recommendation / referral",
  "Agency partner",
  "Awwwards / CSSDA",
  "Dribbble / Behance",
  "Clutch",
  "Event / meetup",
  "PAIH / trade mission",
  "You messaged me",
  "Other",
] as const;

export const CONTACT_COPY = {
  availability: "Open to new projects.",
  title: "Let's talk",
  lede: "Two things about your project and a rough budget are enough to start working with melon studio, UX/UI and product design from Poznań. The more honest the brief, the better my answer.",
  meta: {
    email: "Email",
    call: "Call",
    callLink: "Book a 20-minute call",
    reply: "Reply",
    replyText: "I reply personally within one working day, usually the same day.",
    time: "Local time",
  },
  steps: {
    you: "About you",
    project: "The project",
    budget: "Budget and timing",
    send: "Send",
  },
  name: "Your name",
  email: "Email",
  company: "Company",
  optional: "optional",
  type: "What kind of project?",
  about: "What are we building?",
  aboutHint: "The product, who it is for and where it stands today.",
  success: "What would make it a success?",
  successHint: "The result you would call a win, in a sentence or two.",
  budget: "Rough budget",
  budgetNote: "A rough range is fine. It helps me suggest the right scope.",
  timeline: "Timing",
  source: "How did you find me?",
  send: "Send the brief",
  privacy: "I use your details only to answer you. More in the",
  privacyLink: "privacy policy",
  moreOne: "{n} more character",
  moreOther: "{n} more characters",
  enough: "Long enough.",
  honeypot: "Website",
  noscript:
    "The form needs JavaScript for its spam check. Write to me directly:",
  errors: {
    required: "Please fill this in.",
    short: "A little more, please.",
    long: "That is longer than the form takes.",
    email: "This doesn’t look like an email address.",
    pick: "Pick one, even a rough guess.",
  },
  failure: {
    invalid: "Some answers need a second look.",
    unavailable: "The message couldn’t be sent right now.",
  },
  orMail: "Or write to me directly:",
  brief: {
    label: "Your brief",
    name: "From",
    email: "Reply to",
    company: "Company",
    type: "Type",
    about: "Building",
    success: "A success",
    budget: "Budget",
    timing: "Timing",
    source: "Found via",
    blank: "…",
    written: "Written",
    draft: "Draft",
    ready: "Ready to send",
  },
} as const;

export const CONTACT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      url: "https://melon.studio/contact",
      name: "Start a project or book a 20-minute call",
      description:
        "Tell me about your product or website and a rough budget. I reply within one working day. Based in Poznań, Poland; remote for teams in the US and Europe.",
      inLanguage: "en",
      isPartOf: { "@id": "https://melon.studio/#website" },
      about: { "@id": "https://melon.studio/#studio" },
    },
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://melon.studio/#studio",
      name: "melon studio",
      alternateName: ["Melon Studio", "melon.studio"],
      description:
        "melon studio is the one-person design studio of Piotr Brzeziński in Poznań, Poland. It designs SaaS products, apps and websites for funded startups, SaaS teams and agencies, and builds websites in Next.js.",
      disambiguatingDescription:
        "UX/UI and product design studio of Piotr Brzeziński in Poznań, Poland; not related to other companies named Melon.",
      url: "https://melon.studio/",
      email: "hello@melon.studio",
      foundingDate: "2023",
      award: [
        "Awwwards Honorable Mention, April 2024",
        "Awwwards Honorable Mention, December 2026",
      ],
      logo: "https://melon.studio/brand/Logo-melon.svg",
      image: "https://melon.studio/brand/Logo-melon.svg",
      address: {
        "@type": "PostalAddress",
        streetAddress: "ul. Kościelna 17 lok. 24",
        postalCode: "60-536",
        addressLocality: "Poznań",
        addressCountry: "PL",
      },
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "Poland" },
        { "@type": "Place", name: "European Union" },
        { "@type": "Place", name: "Worldwide (remote)" },
      ],
      founder: { "@id": "https://melon.studio/#person" },
      employee: { "@id": "https://melon.studio/#person" },
      knowsAbout: [
        "SaaS product design",
        "UX/UI design",
        "Web design",
        "Design systems",
        "Website audits",
        "Web accessibility",
      ],
      knowsLanguage: ["en", "pl"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "hello@melon.studio",
        url: "https://melon.studio/contact",
        availableLanguage: ["en", "pl"],
      },
      sameAs: [
        "https://www.behance.net/MelonToPies",
        "https://dribbble.com/MelonToPies",
        "https://clutch.co/profile/melon-studio",
        "https://www.awwwards.com/melon-studio/",
      ],
    },
    {
      "@type": "Person",
      "@id": "https://melon.studio/#person",
      name: "Piotr Brzeziński",
      alternateName: "Piotr Brzezinski",
      url: "https://melon.studio/about",
      description:
        "Product designer and design engineer in Poznań, Poland. Founder of melon studio. Designs SaaS products, apps, design systems and websites, and builds in Next.js.",
      email: "hello@melon.studio",
      jobTitle: "Product Designer and Design Engineer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Poznań",
        addressCountry: "PL",
      },
      knowsLanguage: ["en", "pl"],
      knowsAbout: [
        "SaaS product design",
        "UX/UI design",
        "Design systems",
        "Web design",
        "Next.js",
        "Web accessibility (WCAG 2.2)",
      ],
      worksFor: { "@id": "https://melon.studio/#studio" },
      sameAs: ["https://www.linkedin.com/in/piotr-brzezinski-ux-ui-design"],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://melon.studio/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact",
          item: "https://melon.studio/contact",
        },
      ],
    },
  ],
} as const;
