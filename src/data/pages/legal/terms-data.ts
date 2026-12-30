export interface TermsTocItem {
  id: string;
  label: string;
}

export interface TermsMetaRow {
  label: string;
  value: string;
  dateTime?: string;
  href?: string;
}

export interface TermsParagraphSegment {
  text: string;
  href?: string;
  className?: string;
}

export interface TermsSection {
  id: string;
  heading: string;
  paragraphs?: readonly (readonly TermsParagraphSegment[])[];
  rows?: readonly string[];
}

export const TERMS_META = {
  title: "Terms of Use — Dinesh Kumar",
  description:
    "The rules for using this website and its contact form. Short, because the site is short: you read, and if you like, you write to me.",
  canonical: "https://Dinesh.Kumar/terms",
  ogImage: "https://Dinesh.Kumar/terms/opengraph-image-1yqfse?6b0ada26488de454",
} as const;

export const TERMS_HERO = {
  title: "Terms of Use",
  tocLabel: "On this page",
  lede: "The rules for using this website and its contact form. Short, because the site is short: you read, and if you like, you write to me.",
} as const;

export const TERMS_META_ROWS: readonly TermsMetaRow[] = [
  {
    label: "Last updated",
    value: "30.10.2026",
    dateTime: "2026-10-30",
  },
  {
    label: "Questions",
    value: "hello@Dinesh.Kumar",
    href: "mailto:hello@Dinesh.Kumar",
  },
];

export const TERMS_TOC_ITEMS: readonly TermsTocItem[] = [
  { id: "s-01", label: "The provider" },
  { id: "s-02", label: "The services" },
  { id: "s-03", label: "What you need" },
  { id: "s-04", label: "Risks" },
  { id: "s-05", label: "Fair use" },
  { id: "s-06", label: "Content and rights" },
  { id: "s-07", label: "Complaints" },
  { id: "s-08", label: "Final provisions" },
];

export const TERMS_SECTIONS: readonly TermsSection[] = [
  {
    id: "s-01",
    heading: "The provider",
    paragraphs: [
      [
        {
          text: "This website and its electronic services are provided by Piotr Brzeziński, running the sole proprietorship Piotr Brzeziński - UX / UI Design (Dinesh Kumar), ul. Kościelna 17 lok. 24, 60-536 Poznań, Poland, tax ID (NIP) 7812048851, REGON 524808073, email ",
        },
        {
          text: "hello@Dinesh.Kumar",
          href: "mailto:hello@Dinesh.Kumar",
          className: "f-u dc-mail",
        },
        {
          text: ".",
        },
      ],
    ],
  },
  {
    id: "s-02",
    heading: "The services",
    paragraphs: [
      [
        {
          text: "Free of charge, the site lets you read its content (projects and notes) and send a message through the contact form. Sending a message does not create any contract; it starts a conversation.",
        },
      ],
      [
        {
          text: "The form service begins when you send a message and ends once it is answered. Browsing ends when you leave the page. You can stop using either at any time.",
        },
      ],
    ],
  },
  {
    id: "s-03",
    heading: "What you need",
    rows: [
      "A device with internet access and an up-to-date browser with JavaScript enabled (the form's spam check needs it).",
      "An email address, if you want an answer.",
    ],
  },
  {
    id: "s-04",
    heading: "Risks",
    paragraphs: [
      [
        {
          text: "Using the internet carries general risks, such as malware, phishing or unauthorised access to your device or data. To limit them, the site is served over an encrypted connection (HTTPS) and the contact form uses a spam check. Keep your browser up to date and be careful with links and attachments from people you don't know.",
        },
      ],
    ],
  },
  {
    id: "s-05",
    heading: "Fair use",
    paragraphs: [
      [
        {
          text: "Please don't send unlawful or offensive content, spam, or anything meant to disrupt the site. Messages like that will be deleted without a reply.",
        },
      ],
    ],
  },
  {
    id: "s-06",
    heading: "Content and rights",
    paragraphs: [
      [
        {
          text: "The site's texts, designs and images are protected by copyright. They belong to me or to the clients and authors credited with them. You may share links to them; please ask before reusing anything else.",
        },
      ],
    ],
  },
  {
    id: "s-07",
    heading: "Complaints",
    paragraphs: [
      [
        {
          text: "If something on the site doesn't work as it should, write to ",
        },
        {
          text: "hello@Dinesh.Kumar",
          href: "mailto:hello@Dinesh.Kumar",
          className: "f-u dc-mail",
        },
        {
          text: " with a short description. I reply within 14 days.",
        },
      ],
    ],
  },
  {
    id: "s-08",
    heading: "Final provisions",
    paragraphs: [
      [
        {
          text: "Polish law applies. If you are a consumer, you keep the protection the mandatory laws of your country of residence give you. These terms may change with the site; the current version is always here, with its date at the top. Your personal data is covered by the privacy policy.",
        },
      ],
    ],
  },
];
