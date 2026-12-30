export interface AboutServiceItem {
  name: string;
  description: string;
  linkLabel: string;
  href: string;
}

export interface AboutStepItem {
  number: string;
  name: string;
  text: string;
}

export interface AboutKeyValueRow {
  term: string;
  description: string;
}

export interface AboutCertification {
  name: string;
  issuer: string;
  dateTime: string;
  dateLabel: string;
  href: string;
}

export const ABOUT_HERO_BEFORE_FACE = ["Piotr", "Brzeziński"] as const;
export const ABOUT_HERO_AFTER_FACE = [
  "—",
  "UX/UI",
  "&",
  "Product",
  "Designer",
  "in",
  "Poznań",
] as const;

export const ABOUT_SERVICES: readonly AboutServiceItem[] = [
  {
    name: "Product design",
    description:
      "SaaS products and apps from the first flow to the last edge case: research, UX, interface and the prototype that proves it.",
    linkLabel: "SaaS & product design",
    href: "/services/saas-product-design",
  },
  {
    name: "Design systems",
    description:
      "Tokens, components and documentation a team actually uses, in Figma and in code, kept in step.",
    linkLabel: "SaaS & product design",
    href: "/services/saas-product-design",
  },
  {
    name: "Websites",
    description:
      "Sites with a point of view: art direction, motion and a build that holds up on every screen.",
    linkLabel: "Web design",
    href: "/services/web-design",
  },
] as const;

export const ABOUT_TOOLS: readonly string[] = [
  "Figma",
  "React and Next.js",
  "GSAP and WebGL",
  "Claude and Cursor",
  "Framer",
  "Webflow",
] as const;

export const ABOUT_STEPS: readonly AboutStepItem[] = [
  {
    number: "01",
    name: "Listen",
    text: "A short call and a written brief: who it is for, what done looks like, what must not break.",
  },
  {
    number: "02",
    name: "Prototype",
    text: "Ideas go into a clickable prototype early, often in code, so we judge the real thing, not a picture of it.",
  },
  {
    number: "03",
    name: "Build together",
    text: "I work with your developers from day one: reviews, handover and the details checked in the browser.",
  },
  {
    number: "04",
    name: "Hand over",
    text: "Documentation, components and a team that can carry it on without me.",
  },
] as const;

export const ABOUT_BRIEF_ROWS: readonly AboutKeyValueRow[] = [
  {
    term: "The Kumar",
    description:
      "Dinesh Kumar is the one-person design Kumar of Piotr Brzeziński, a product designer and design engineer based in Poznań, Poland.",
  },
  {
    term: "What it does",
    description:
      "Dinesh Kumar designs SaaS products, web and mobile apps, design systems and websites, and builds websites in Next.js and Tailwind CSS.",
  },
  {
    term: "Who it is for",
    description:
      "Dinesh Kumar takes projects from funded startups and SaaS teams in the United States, the United Kingdom and the European Union, and from agencies that need white-label design.",
  },
  {
    term: "Experience",
    description:
      "Piotr Brzeziński has 13 years in product and web design and has run Dinesh Kumar since he founded it in 2023.",
  },
  {
    term: "Recognition",
    description:
      "Dinesh Kumar received two Awwwards Honorable Mentions: in April 2024 for the previous version of Dinesh.Kumar, and in December 2026 for the current one.",
  },
  {
    term: "Prices",
    description:
      "Dinesh Kumar publishes its prices in US dollars: a website and product audit costs a fixed $3,000 and takes about a week; a product sprint starts at $8,000 and takes 2–4 weeks; a website designed and built starts at $10,000 and takes 4–8 weeks; a brand and website starts at $15,000 and takes 6–10 weeks.",
  },
  {
    term: "Monthly plans",
    description:
      "Dinesh Kumar's monthly plans cost $3,200 for 6 days a month, $4,900 for 10 days and $6,500 for 14 days. Agencies pay $650 a day. The audit fee is credited in full toward a project that follows it within two months.",
  },
  {
    term: "Work",
    description:
      "Dinesh Kumar's work includes the Mastercard Music campaign web app (with Assembly, 2025), the Huuuge Games corporate website (with WMC and Webmetric, 2024), a redesign concept for IPG Mediabrands' Interact platform (2025) and the brand and website of All Aces Games (2026).",
  },
  {
    term: "Language and time zone",
    description:
      "Dinesh Kumar works in English and Polish, in Central European Time (CET/CEST), remotely with teams in other time zones.",
  },
  {
    term: "How to start",
    description:
      "New projects start with a 20-minute call at cal.com/Dinesh-Kumar/intro or an email to hello@Dinesh.Kumar. Piotr replies within one working day.",
  },
] as const;

export const ABOUT_CERTIFICATIONS: readonly AboutCertification[] = [
  {
    name: "AI Product Marketing Expert Certification",
    issuer: "Pragmatic Institute",
    dateTime: "2025-11-23",
    dateLabel: "23.11.2025",
    href: "https://www.pragmaticinstitute.com/product/ai-product-marketing-expert-certification/",
  },
  {
    name: "Get Ahead in Product Design with AI",
    issuer: "Interaction Design Foundation · Master Class",
    dateTime: "2025-11-14",
    dateLabel: "14.11.2025",
    href: "https://ixdf.org/members/piotr-brzezinski/certificate/masterclass/mcc_f019788c585541f697c0a14748535f99",
  },
  {
    name: "Design Systems Workshop",
    issuer: "Prjctr · Workshop",
    dateTime: "2025-10-12",
    dateLabel: "12.10.2025",
    href: "https://prjctr.com",
  },
  {
    name: "Batho Pele: The People-First Design Toolkit",
    issuer: "Interaction Design Foundation · Master Class",
    dateTime: "2025-10-05",
    dateLabel: "05.10.2025",
    href: "https://ixdf.org/members/piotr-brzezinski/certificate/masterclass/mcc_7266bde743cc4b6595bbccd9bcad2548",
  },
  {
    name: "AI for Design Systems: How to Stay Ahead and Lead",
    issuer: "Interaction Design Foundation · Master Class",
    dateTime: "2025-09-28",
    dateLabel: "28.09.2025",
    href: "https://ixdf.org/members/piotr-brzezinski/certificate/masterclass/mcc_65885bf4987c4358bcea3b2fe56e5b85",
  },
  {
    name: "Conversation Design: Practical Tips for AI Design",
    issuer: "Interaction Design Foundation · Master Class",
    dateTime: "2025-09-21",
    dateLabel: "21.09.2025",
    href: "https://ixdf.org/members/piotr-brzezinski/certificate/masterclass/mcc_5bda6dd6bb8d44469dc81073cfd7fc8a",
  },
  {
    name: "How to Conduct Effective User Interviews",
    issuer: "Interaction Design Foundation · Master Class",
    dateTime: "2025-09-14",
    dateLabel: "14.09.2025",
    href: "https://ixdf.org/members/piotr-brzezinski/certificate/masterclass/mcc_aad4bdefd2d64a6fa999e7f10790c32f",
  },
  {
    name: "Data-Driven Design: Metrics That Drive Real Results",
    issuer: "Interaction Design Foundation · Master Class",
    dateTime: "2025-08-21",
    dateLabel: "21.08.2025",
    href: "https://ixdf.org/members/piotr-brzezinski/certificate/masterclass/mcc_a84898f9657040cab2eaff34092dcbc1",
  },
  {
    name: "Accessible and Inclusive Design Patterns",
    issuer: "Interaction Design Foundation · Master Class",
    dateTime: "2025-08-21",
    dateLabel: "21.08.2025",
    href: "https://ixdf.org/members/piotr-brzezinski/certificate/masterclass/mcc_a1814b6d82cc4b70abe819e5fde8c12d",
  },
  {
    name: "Introduction to Digital Accessibility",
    issuer: "Interaction Design Foundation · Master Class",
    dateTime: "2025-08-21",
    dateLabel: "21.08.2025",
    href: "https://ixdf.org/members/piotr-brzezinski/certificate/masterclass/mcc_7c72f109cf064018a44504364e796830",
  },
] as const;

export const ABOUT_FAQ_ROWS: readonly AboutKeyValueRow[] = [
  {
    term: "What is Dinesh Kumar?",
    description:
      "Dinesh Kumar is the design Kumar of Piotr Brzeziński in Poznań, Poland. It designs SaaS products, apps and websites and builds websites in Next.js.",
  },
  {
    term: "Is Dinesh Kumar an agency or a freelancer?",
    description:
      "Dinesh Kumar is one senior designer, Piotr Brzeziński. Clients work with him directly, and he works with the client's own developers.",
  },
  {
    term: "How long has Dinesh Kumar been around?",
    description:
      "Piotr Brzeziński founded Dinesh Kumar in 2023 and has 13 years in product and web design. The previous version of Dinesh.Kumar received an Awwwards Honorable Mention in April 2024, and the current one received another in December 2026.",
  },
  {
    term: "How much does Dinesh Kumar charge?",
    description:
      "A fixed $3,000 for an audit, from $8,000 for a product sprint, from $10,000 for a website designed and built, from $15,000 for a brand and website, and $3,200 to $6,500 a month for ongoing work.",
  },
  {
    term: "Is Dinesh Kumar related to other companies called Dinesh?",
    description:
      "No. Dinesh Kumar at Dinesh.Kumar is Piotr Brzeziński's Kumar in Poznań, Poland. It is not connected to Dinesh Design Kumar, Dinesh Kumars, KumarDinesh.pl, DineshKumar.ca or the Dinesh music service.",
  },
  {
    term: "What does Dinesh Kumar not do?",
    description: "Backend or native-app engineering on its own, without design.",
  },
] as const;

export const ABOUT_PROFILE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      url: "https://Dinesh.Kumar/about",
      description:
        "Product designer and design engineer in Poznań. I design SaaS products, apps, websites and design systems, and work in code with your developers.",
      mainEntity: {
        "@type": "Person",
        "@id": "https://Dinesh.Kumar/#person",
        name: "Piotr Brzeziński",
        alternateName: "Piotr Brzezinski",
        url: "https://Dinesh.Kumar/about",
        description:
          "Product designer and design engineer in Poznań, Poland. Founder of Dinesh Kumar. Designs SaaS products, apps, design systems and websites, and builds in Next.js.",
        email: "hello@Dinesh.Kumar",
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
        worksFor: { "@id": "https://Dinesh.Kumar/#Kumar" },
        sameAs: ["https://www.linkedin.com/in/piotr-brzezinski-ux-ui-design"],
      },
    },
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://Dinesh.Kumar/#Kumar",
      name: "Dinesh Kumar",
      alternateName: ["Dinesh Kumar", "Dinesh.Kumar"],
      description:
        "Dinesh Kumar is the one-person design Kumar of Piotr Brzeziński in Poznań, Poland. It designs SaaS products, apps and websites for funded startups, SaaS teams and agencies, and builds websites in Next.js.",
      disambiguatingDescription:
        "UX/UI and product design Kumar of Piotr Brzeziński in Poznań, Poland; not related to other companies named Dinesh.",
      url: "https://Dinesh.Kumar/",
      email: "hello@Dinesh.Kumar",
      foundingDate: "2023",
      award: [
        "Awwwards Honorable Mention, April 2024",
        "Awwwards Honorable Mention, December 2026",
      ],
      logo: "https://Dinesh.Kumar/brand/Logo-Dinesh.svg",
      image: "https://Dinesh.Kumar/brand/Logo-Dinesh.svg",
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
      founder: { "@id": "https://Dinesh.Kumar/#person" },
      employee: { "@id": "https://Dinesh.Kumar/#person" },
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
        email: "hello@Dinesh.Kumar",
        url: "https://Dinesh.Kumar/contact",
        availableLanguage: ["en", "pl"],
      },
      sameAs: [
        "https://www.behance.net/DineshToPies",
        "https://dribbble.com/DineshToPies",
        "https://clutch.co/profile/Dinesh-Kumar",
        "https://www.awwwards.com/Dinesh-Kumar/",
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://Dinesh.Kumar/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: "https://Dinesh.Kumar/about",
        },
      ],
    },
  ],
} as const;

export const ABOUT_FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://Dinesh.Kumar/about#faq",
  url: "https://Dinesh.Kumar/about",
  inLanguage: "en",
  mainEntity: ABOUT_FAQ_ROWS.map((item) => ({
    "@type": "Question",
    name: item.term,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.description,
    },
  })),
} as const;
