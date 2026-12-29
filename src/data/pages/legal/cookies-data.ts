export interface CookiesTocItem {
  readonly id: string;
  readonly label: string;
}

export interface CookiesMetaRow {
  readonly label: string;
  readonly value: string;
  readonly dateTime?: string;
  readonly href?: string;
}

export interface CookiesSection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly rows?: readonly string[];
  readonly hasCookieSettingsButton?: boolean;
}

export const COOKIES_META = {
  title: "Cookie Policy — melon studio",
  description:
    "This site sets two small cookies of its own, for your cookie choice and your currency, and analytics cookies only if you say yes. Here is the full list.",
  canonical: "https://melon.studio/cookies",
  ogImage: "https://melon.studio/cookies/opengraph-image-uqifue?b3ec1014a9b0a8ef",
} as const;

export const COOKIES_HERO = {
  title: "Cookie Policy",
  tocLabel: "On this page",
  lede: "This site sets two small cookies of its own, for your cookie choice and your currency, and analytics cookies only if you say yes. Here is the full list.",
  settingsButtonLabel: "Cookie settings",
} as const;

export const COOKIES_META_ROWS: readonly CookiesMetaRow[] = [
  {
    label: "Last updated",
    value: "14.12.2026",
    dateTime: "2026-12-14",
  },
  {
    label: "Questions",
    value: "hello@melon.studio",
    href: "mailto:hello@melon.studio",
  },
];

export const COOKIES_SECTIONS: readonly CookiesSection[] = [
  {
    id: "s-01",
    heading: "What cookies are",
    paragraphs: [
      "Cookies are small text files a website stores in your browser. Some are needed for the site to work; others, like analytics, are optional and need your consent first.",
    ],
  },
  {
    id: "s-02",
    heading: "Necessary",
    paragraphs: [
      "Always on, because without them the site would ask you about cookies on every visit, or show its prices in a currency that isn't yours. Neither tracks you.",
    ],
    rows: [
      "consent: remembers whether you accepted or declined analytics. First party, kept for 12 months.",
      "cur: shows prices in euros or pounds if you visit from the EU, the EEA, Switzerland or the UK, based on the country your IP address is in. It holds only the currency. First party, kept for 30 days.",
    ],
  },
  {
    id: "s-03",
    heading: "Analytics (optional)",
    paragraphs: [
      "Set only after you accept analytics. They help me see which pages people read and where the site could be better. I don't use them for advertising.",
    ],
    rows: [
      "_ga: Google Analytics 4, tells visits apart. First party, kept for 13 months.",
      "_ga_<ID>: Google Analytics 4, keeps the state of a session. First party, kept for 13 months.",
    ],
  },
  {
    id: "s-04",
    heading: "Other services",
    paragraphs: [
      'The spam check on the contact form (Vercel BotID), the cookieless visit statistics (Vercel Web Analytics and Speed Insights) and the site\'s typefaces (Adobe Fonts) don\'t store cookies on this site. The cover images in the footer\'s "Now playing" load from Spotify\'s servers; this site\'s code sets no cookies for them. All of them receive your IP address and browser details when they load; the privacy policy says more.',
    ],
  },
  {
    id: "s-05",
    heading: "Changing your mind",
    paragraphs: [
      'You can change your choice at any time with the button below or the "Cookie settings" link in the footer. Declining removes the analytics cookies this site has set. You can also block or delete cookies in your browser\'s settings.',
    ],
    hasCookieSettingsButton: true,
  },
];

export const COOKIES_TOC_ITEMS: readonly CookiesTocItem[] = COOKIES_SECTIONS.map(
  ({ id, heading }) => ({
    id,
    label: heading,
  }),
);
