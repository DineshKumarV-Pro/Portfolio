import {
  LATEST_WORK_PROJECTS,
  type WorkProject,
} from "@/data/shared/work-data";

export interface ProjectThemePair {
  bg: string;
  fg: string;
}

export interface ProjectTheme {
  a: ProjectThemePair;
  b: ProjectThemePair;
}

export interface ProjectMetaEntry {
  label: string;
  values: readonly string[];
  href?: string;
}

export interface ProjectLink {
  href: string;
  label: string;
}

export interface ProjectFigure {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio: string;
  caption: string;
  isThird?: boolean;
}

export interface ProjectLabel {
  number: string;
  text: string;
}

export interface ProjectParagraph {
  lede: boolean;
  text: string;
}

export interface ProjectListItem {
  term: string;
  detail: string;
}

export interface ProjectOutcomeItem {
  value: string;
  label: string;
}

export type ProjectStoryBlock =
  | {
      type: "text";
      label: ProjectLabel;
      title: string;
      paragraphs: readonly ProjectParagraph[];
    }
  | {
      type: "split";
      flip: boolean;
      label: ProjectLabel;
      title: string;
      paragraphs: readonly ProjectParagraph[];
      figure: ProjectFigure | null;
    }
  | {
      type: "statement";
      text: string;
    }
  | {
      type: "list";
      label: ProjectLabel;
      title: string;
      items: readonly ProjectListItem[];
    }
  | ({
      type: "figure";
    } & ProjectFigure)
  | {
      type: "pair";
      items: readonly ProjectFigure[];
    }
  | {
      type: "trio";
      items: readonly ProjectFigure[];
    }
  | {
      type: "outcome";
      items: readonly ProjectOutcomeItem[];
    };

export interface WorkDetailRecord {
  slug: string;
  seo: {
    title: string;
    description: string;
    canonical: string;
  };
  theme: ProjectTheme;
  description: string;
  meta: readonly ProjectMetaEntry[];
  heroLink: ProjectLink | null;
  story: readonly ProjectStoryBlock[];
  end: {
    title: string;
    links: readonly ProjectLink[];
  };
}

export interface ResolvedWorkDetail extends WorkDetailRecord {
  project: WorkProject;
  index: number;
  total: number;
  prev: WorkProject | null;
  next: WorkProject | null;
  isLast: boolean;
}

/**
 * Verbatim project case-study content, dual-theme OKLCH tokens, media paths,
 * and section ordering extracted from reference-evidence/03-DOM/raw/work-*-rendered.html.
 * Shared card/thumbnail/video metadata is resolved from LATEST_WORK_PROJECTS
 * so project identity data is never duplicated.
 */
export const WORK_DETAIL_RECORDS: readonly WorkDetailRecord[] = [
  {
    "slug": "mastercard-music",
    "seo": {
      "title": "Mastercard Music campaign web app design — melon studio",
      "description": "Campaign web app for Mastercard Music, with Assembly: contest sign-up, a listening-based ranking and the ticket flow, designed end to end.",
      "canonical": "https://melon.studio/work/mastercard-music"
    },
    "theme": {
      "a": {
        "bg": "oklch(69.8% 0.2009 41.95)",
        "fg": "oklch(19.1% 0.002 106.59)"
      },
      "b": {
        "bg": "oklch(96.5% 0.0074 80.72)",
        "fg": "oklch(19.1% 0.002 106.59)"
      }
    },
    "description": "Fan-o-meter is a Mastercard Music campaign that rewards an artist’s most active listeners with concert tickets for PLN 1. I designed the campaign web app end to end, from the brand loader and the contest sign-up to the winner’s ticket code.",
    "meta": [
      {
        "label": "Role",
        "values": [
          "Product design"
        ]
      },
      {
        "label": "Client",
        "values": [
          "Mastercard"
        ],
        "href": "https://www.mastercard.com/us/en.html"
      },
      {
        "label": "Agency",
        "values": [
          "Assembly"
        ],
        "href": "https://www.assemblyglobal.com"
      },
      {
        "label": "Year",
        "values": [
          "2025"
        ]
      },
      {
        "label": "Services",
        "values": [
          "Product design",
          "UX flows",
          "UI design",
          "Prototyping",
          "Motion"
        ]
      }
    ],
    "heroLink": null,
    "story": [
      {
        "type": "text",
        "label": {
          "number": "01",
          "text": "Context"
        },
        "title": "Listening as a way to win tickets",
        "paragraphs": [
          {
            "lede": true,
            "text": "Fan-o-meter turns listening into a friendly competition. Fans sign up for the contest, follow an artist and listen as much as they can while the challenge is open. The most active listeners get a code for a concert ticket at PLN 1, paid with a Mastercard card and collected on the Going. ticketing platform. The campaign covers three artists, each with their own challenge."
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/mastercard-music/story/1/value/src.webp",
        "alt": "Sign-up on desktop — the offer and one log-in button beside the campaign photo",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Sign-up on desktop — the offer and one log-in button beside the campaign photo",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "02",
          "text": "Challenge"
        },
        "title": "Rules people understand in seconds",
        "paragraphs": [
          {
            "lede": true,
            "text": "The mechanic has three moving parts — a contest sign-up, a ranking nobody can see directly and a payment-card condition — and each of them is a reason to leave. The design had to explain the rules without a rules page, make the waiting feel like a challenge and make winning feel like an event, not an email."
          },
          {
            "lede": false,
            "text": "The campaign had three artists — Mata, Kizo and Sara James — so the same screens had to carry each of them, in their own colour, with their own portrait and countdown."
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/mastercard-music/story/3/value/src.webp",
        "alt": "Ranking on mobile — Mata, Kizo and Sara James, each in their own colour, with the countdown and the “You’re in the TOP!” status",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Ranking on mobile — Mata, Kizo and Sara James, each in their own colour, with the countdown and the “You’re in the TOP!” status",
        "isThird": false
      },
      {
        "type": "statement",
        "text": "Every screen asks for one thing, and the button always says what happens next."
      },
      {
        "type": "figure",
        "src": "/media/story/mastercard-music/story/5/value/src.webp",
        "alt": "Artist page, design — Mata, the challenge copy and the countdown card",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Artist page, design — Mata, the challenge copy and the countdown card",
        "isThird": false
      },
      {
        "type": "split",
        "flip": false,
        "label": {
          "number": "03",
          "text": "Approach"
        },
        "title": "Four screens, one decision each",
        "paragraphs": [
          {
            "lede": true,
            "text": "I reduced the journey to four states: loader, sign-up, artist page and winner. Every screen asks for one action and the button names it — Log in, Check, Get your ticket. On the artist page a live countdown in days, hours, minutes and seconds gives the challenge a clear end and a reason to come back before it closes."
          }
        ],
        "figure": {
          "src": "/media/story/mastercard-music/story/6/value/img/src.webp",
          "alt": "Artist page on mobile — Sara James’s cut-out portrait on her disc, the challenge copy and the countdown",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Artist page on mobile — Sara James’s cut-out portrait on her disc, the challenge copy and the countdown",
          "isThird": false
        }
      },
      {
        "type": "trio",
        "items": [
          {
            "src": "/media/story/mastercard-music/story/7/value/items/0/src.webp",
            "alt": "Sign-up detail — headline, offer and the log-in button",
            "width": 860,
            "height": 1075,
            "aspectRatio": "860 / 1075",
            "caption": "Sign-up detail — headline, offer and the log-in button",
            "isThird": true
          },
          {
            "src": "/media/story/mastercard-music/story/7/value/items/1/src.webp",
            "alt": "Artist page detail — the countdown and the Check button",
            "width": 860,
            "height": 1075,
            "aspectRatio": "860 / 1075",
            "caption": "Artist page detail — the countdown and the Check button",
            "isThird": true
          },
          {
            "src": "/media/story/mastercard-music/story/7/value/items/2/src.webp",
            "alt": "Winner detail — the ticket code with a copy icon, Get your ticket and the next challenge",
            "width": 860,
            "height": 1075,
            "aspectRatio": "860 / 1075",
            "caption": "Winner detail — the ticket code with a copy icon, Get your ticket and the next challenge",
            "isThird": true
          }
        ]
      },
      {
        "type": "list",
        "label": {
          "number": "04",
          "text": "Deliverables"
        },
        "title": "What I designed",
        "items": [
          {
            "term": "Flow",
            "detail": "Loader → sign-up → artist page → winner"
          },
          {
            "term": "Platform",
            "detail": "Campaign web app, desktop screens"
          },
          {
            "term": "Hand-offs",
            "detail": "Streaming-platform login, ticket pick-up on Going."
          },
          {
            "term": "Brand",
            "detail": "Mastercard Music, Mark For MC typeface"
          },
          {
            "term": "Motion",
            "detail": "Animated brand loader"
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/mastercard-music/story/9/value/src.webp",
        "alt": "Winner screen, design — headline, ticket code and the hand-off to Going.",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Winner screen, design — headline, ticket code and the hand-off to Going.",
        "isThird": false
      },
      {
        "type": "split",
        "flip": true,
        "label": {
          "number": "05",
          "text": "Details"
        },
        "title": "Brand-led, written for fans",
        "paragraphs": [
          {
            "lede": true,
            "text": "The visual language follows Mastercard Music: brand orange and red, the circle as the main shape and the Mark For MC typeface. The copy speaks like a friend rather than a bank — “Listening to Mata?” puts the artist first and the card condition second. On the winner screen the ticket code gets its own field with a copy icon, because it is the one thing the winner has to carry over to Going."
          }
        ],
        "figure": {
          "src": "/media/story/mastercard-music/story/10/value/img/src.webp",
          "alt": "Intro on mobile — the Mastercard Music lockup and the offer in two lines",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Intro on mobile — the Mastercard Music lockup and the offer in two lines",
          "isThird": false
        }
      },
      {
        "type": "statement",
        "text": "Winning should feel like an event, not an email."
      },
      {
        "type": "figure",
        "src": "/media/story/mastercard-music/story/12/value/src.webp",
        "alt": "The four states side by side — intro, sign-up, artist page and winner",
        "width": 2640,
        "height": 1760,
        "aspectRatio": "2640 / 1760",
        "caption": "The four states side by side — intro, sign-up, artist page and winner",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "06",
          "text": "Outcome"
        },
        "title": "A campaign flow with no dead ends",
        "paragraphs": [
          {
            "lede": true,
            "text": "Every state, including winning, points to a next step: collect the ticket, share the result or join the next artist’s challenge. Because the screens are built around the mechanic rather than one performer, the same system works for each artist in the campaign — only the portrait, the name and the copy change."
          }
        ]
      }
    ],
    "end": {
      "title": "Need a website, app or SaaS designed?",
      "links": [
        {
          "href": "/contact",
          "label": "Start a project"
        },
        {
          "href": "/services/saas-product-design",
          "label": "SaaS Product Design"
        },
        {
          "href": "/work",
          "label": "All work"
        }
      ]
    }
  },
  {
    "slug": "allaces-games",
    "seo": {
      "title": "All Aces Games: brand identity & website — melon studio",
      "description": "Brand identity, website and social templates for All Aces Games, a mobile games publisher renamed from NovaSphere. Branding and web design case study.",
      "canonical": "https://melon.studio/work/allaces-games"
    },
    "theme": {
      "a": {
        "bg": "oklch(27.1% 0.0714 135.04)",
        "fg": "oklch(94.4% 0.1241 133.03)"
      },
      "b": {
        "bg": "oklch(98.9% 0.0218 132.53)",
        "fg": "oklch(27.1% 0.0714 135.04)"
      }
    },
    "description": "All Aces Games acquires, publishes and scales proven mobile games. After its rename from NovaSphere I designed the brand from the logo up, then the website and the social templates, so a pitch to studio founders looks as bright as the games themselves.",
    "meta": [
      {
        "label": "Role",
        "values": [
          "Brand and web design"
        ]
      },
      {
        "label": "Client",
        "values": [
          "All Aces Games"
        ],
        "href": "https://allaces.games"
      },
      {
        "label": "Year",
        "values": [
          "2026"
        ]
      },
      {
        "label": "Services",
        "values": [
          "Brand identity",
          "Web design",
          "Information architecture",
          "UI design",
          "Social media"
        ]
      }
    ],
    "heroLink": {
      "href": "https://allaces.games",
      "label": "Visit the live site"
    },
    "story": [
      {
        "type": "text",
        "label": {
          "number": "01",
          "text": "Context"
        },
        "title": "A new name for a growing publisher",
        "paragraphs": [
          {
            "lede": true,
            "text": "All Aces Games, formerly NovaSphere, takes on proven mobile games and scales them with capital, user acquisition, live operations and data. Its portfolio includes Airport BillionAir Idle Tycoon, Idle Pet Shelter, Disaster Town Tycoon and Potions & Spells. The new name needed a whole identity: a logo and a brandbook, a website that explains the model to studio founders and uses the games as the proof, and templates for the social channels."
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/allaces-games/story/1/value/src.webp",
        "alt": "Home on desktop, tablet and phone — the headline beside a slider of tilted key art, with Publish game and Sell your game",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Home on desktop, tablet and phone — the headline beside a slider of tilted key art, with Publish game and Sell your game",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "02",
          "text": "Challenge"
        },
        "title": "A business pitch that still feels like games",
        "paragraphs": [
          {
            "lede": true,
            "text": "The people who matter most are studio founders deciding whether to hand over their game, so they need a clear deal and evidence. The products, though, are bright cartoon games. A sober corporate brand would hide the best argument, and a game trailer would bury the offer. The identity and the site had to keep both in view on every page."
          }
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "/media/story/allaces-games/story/3/value/items/0/src.webp",
            "alt": "Our Portfolio — each game in a tilted frame next to its download badge and a short pitch",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Our Portfolio — each game in a tilted frame next to its download badge and a short pitch",
            "isThird": false
          },
          {
            "src": "/media/story/allaces-games/story/3/value/items/1/src.webp",
            "alt": "Game page — Airport BillionAir Idle Tycoon on desktop and phone, with studio, acquisition year and status under the intro",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Game page — Airport BillionAir Idle Tycoon on desktop and phone, with studio, acquisition year and status under the intro",
            "isThird": false
          }
        ]
      },
      {
        "type": "statement",
        "text": "The games carry the energy; the two deal routes stay one click away on every page."
      },
      {
        "type": "figure",
        "src": "/media/story/allaces-games/story/5/value/src.webp",
        "alt": "Home — the lo-fi wireframe beside the final page",
        "width": 2640,
        "height": 1760,
        "aspectRatio": "2640 / 1760",
        "caption": "Home — the lo-fi wireframe beside the final page",
        "isThird": false
      },
      {
        "type": "split",
        "flip": false,
        "label": {
          "number": "03",
          "text": "Approach"
        },
        "title": "Two routes, with the art as proof",
        "paragraphs": [
          {
            "lede": true,
            "text": "I started with greyscale wireframes of the core pages, from Home and the game pages to the blog and the privacy policy. The offer split into two explicit routes, Publish game and Sell your game. Both sit as buttons in the header and return on the home page under Two paths to scale your game, so a founder never has to dig for the deal. The games do the persuading: the hero is a slider of key art, and on the portfolio page the characters climb out of their frames."
          }
        ],
        "figure": {
          "src": "/media/story/allaces-games/story/6/value/img/src.webp",
          "alt": "Portfolio — monsters and a cat climb out of the Disaster Town and Idle Pet Shelter frames",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Portfolio — monsters and a cat climb out of the Disaster Town and Idle Pet Shelter frames",
          "isThird": false
        }
      },
      {
        "type": "trio",
        "items": [
          {
            "src": "/media/story/allaces-games/story/7/value/items/0/src.webp",
            "alt": "Mobile — home hero with both routes stacked",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile — home hero with both routes stacked",
            "isThird": true
          },
          {
            "src": "/media/story/allaces-games/story/7/value/items/1/src.webp",
            "alt": "Mobile — Our Portfolio, opening on Disaster Town Tycoon",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile — Our Portfolio, opening on Disaster Town Tycoon",
            "isThird": true
          },
          {
            "src": "/media/story/allaces-games/story/7/value/items/2/src.webp",
            "alt": "Mobile — Sell your game",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile — Sell your game",
            "isThird": true
          }
        ]
      },
      {
        "type": "list",
        "label": {
          "number": "04",
          "text": "Deliverables"
        },
        "title": "What shipped",
        "items": [
          {
            "term": "Brand",
            "detail": "Logo, logotype and sign in colour and monochrome; a brandbook with logo use, colours, type and things to avoid"
          },
          {
            "term": "Pages",
            "detail": "Home, Games, game pages, Publish, Sell, About, Careers, Blog, Contact, each designed for desktop and mobile"
          },
          {
            "term": "Studio routes",
            "detail": "Publish game and Sell your game, each with its own form"
          },
          {
            "term": "Social",
            "detail": "Instagram post and story templates, Facebook and LinkedIn covers"
          },
          {
            "term": "Type",
            "detail": "Polymath Display, Playfair Display italic, Geist"
          },
          {
            "term": "Platform",
            "detail": "Built in Framer from my designs"
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/allaces-games/story/9/value/src.webp",
        "alt": "Publish with us and Sell your game — each route with How it works in three illustrated steps, above its own form",
        "width": 2640,
        "height": 1650,
        "aspectRatio": "2640 / 1650",
        "caption": "Publish with us and Sell your game — each route with How it works in three illustrated steps, above its own form",
        "isThird": false
      },
      {
        "type": "split",
        "flip": true,
        "label": {
          "number": "05",
          "text": "Brand"
        },
        "title": "From five directions to a sticker",
        "paragraphs": [
          {
            "lede": true,
            "text": "The logo started as five directions: a slanted sticker block, a serif script, angled bars, a diamond from the card suits and an AA monogram, plus a version with a phone in the mark. The sticker won and grew into a family for .games, .apps and .publishing; the final logo adds the aces as a tilted card beside ALL ACES on its slanted block. The palette comes from it: forest green for the hero and footer, acid green for buttons and statement bands, pale mint for the page. Headlines pair a heavy grotesque with one Playfair italic word, and cards and buttons share a dark outline and an offset shadow, which ties the cartoon art and the interface into one style."
          }
        ],
        "figure": {
          "src": "/media/story/allaces-games/story/10/value/img/src.webp",
          "alt": "Logo exploration — the five first directions and the phone idea, then the ALL ACES. family for games, apps and publishing",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Logo exploration — the five first directions and the phone idea, then the ALL ACES. family for games, apps and publishing",
          "isThird": false
        }
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "/media/story/allaces-games/story/11/value/items/0/src.webp",
            "alt": "Brandbook — the cover, the logo on light and dark, the colours, Polymath Display and the things to avoid",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Brandbook — the cover, the logo on light and dark, the colours, Polymath Display and the things to avoid",
            "isThird": false
          },
          {
            "src": "/media/story/allaces-games/story/11/value/items/1/src.webp",
            "alt": "Mockup — the dark-background logo printed on a black tote, with the sign on the label",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Mockup — the dark-background logo printed on a black tote, with the sign on the label",
            "isThird": false
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/allaces-games/story/12/value/src.webp",
        "alt": "Social templates — Instagram posts and a story in the same greens, type and key art as the site",
        "width": 2640,
        "height": 1650,
        "aspectRatio": "2640 / 1650",
        "caption": "Social templates — Instagram posts and a story in the same greens, type and key art as the site",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "06",
          "text": "Outcome"
        },
        "title": "A brand that plays and pitches",
        "paragraphs": [
          {
            "lede": true,
            "text": "One identity now runs from the logo to the live site at allaces.games and the social feeds. Studios reach the two deal routes from any page, every game has its own page, and a new title slots into the same frame, portfolio row and post template without a new layout."
          }
        ]
      }
    ],
    "end": {
      "title": "Need a website, app or SaaS designed?",
      "links": [
        {
          "href": "/contact",
          "label": "Start a project"
        },
        {
          "href": "/services/web-design",
          "label": "Website Design"
        },
        {
          "href": "/work",
          "label": "All work"
        }
      ]
    }
  },
  {
    "slug": "onedynamics",
    "seo": {
      "title": "oneDynamics: Microsoft partner B2B website — melon studio",
      "description": "B2B website for oneDynamics, a Microsoft Dynamics 365 partner, designed with zu.agency: information architecture that maps a broad technical offer.",
      "canonical": "https://melon.studio/work/onedynamics"
    },
    "theme": {
      "a": {
        "bg": "oklch(23% 0.0038 106.69)",
        "fg": "oklch(76.2% 0.1742 60.9)"
      },
      "b": {
        "bg": "oklch(96.4% 0 0)",
        "fg": "oklch(23% 0.0038 106.69)"
      }
    },
    "description": "oneDynamics is a Microsoft Solutions Partner implementing Dynamics 365, Power Platform and Azure. With zu.agency, as a subcontractor on their team, I designed a website that makes a broad technical offer easy to navigate for business buyers. My scope was the design: information architecture, UI and motion. Development was not part of it.",
    "meta": [
      {
        "label": "Role",
        "values": [
          "Product design (subcontractor for zu.agency)"
        ]
      },
      {
        "label": "Client",
        "values": [
          "oneDynamics"
        ],
        "href": "https://www.theonedynamics.com/en"
      },
      {
        "label": "Agency",
        "values": [
          "zu.agency"
        ],
        "href": "https://www.zu.agency/"
      },
      {
        "label": "Year",
        "values": [
          "2026"
        ]
      },
      {
        "label": "Services",
        "values": [
          "Web design",
          "Information architecture",
          "UI design",
          "Motion"
        ]
      }
    ],
    "heroLink": {
      "href": "https://www.theonedynamics.com/en",
      "label": "Visit the live site"
    },
    "story": [
      {
        "type": "text",
        "label": {
          "number": "01",
          "text": "Context"
        },
        "title": "A Microsoft partner with a wide offer",
        "paragraphs": [
          {
            "lede": true,
            "text": "oneDynamics implements, develops and supports Dynamics 365, Power Platform, Azure, Microsoft Fabric and Copilot, alongside products such as Soft HR, Continia, Tasklet and Experlogix. Its services run from consulting and AI transformation to migrations, audits, training and ongoing support, for teams in sales, customer service, finance, operations, logistics and HR. It also delivers implementations under the brand of other IT integrators."
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/onedynamics/story/1/value/src.webp",
        "alt": "Home — the hero film behind the headline with Schedule an appointment as the first action, then the offer by product and by service",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Home — the hero film behind the headline with Schedule an appointment as the first action, then the offer by product and by service",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "02",
          "text": "Challenge"
        },
        "title": "Many products, many buyers",
        "paragraphs": [
          {
            "lede": true,
            "text": "Microsoft partner websites tend to look alike and read like product catalogues. oneDynamics sells the same platform to very different people: a finance director thinks in processes, an IT lead thinks in technology, a partner thinks in delivery. The site had to let each of them find their way in without forcing everyone through one long list of Microsoft product names."
          }
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "/media/story/onedynamics/story/3/value/items/0/src.webp",
            "alt": "Technology page — Dynamics 365 Customer Insights, opened with the problems a scattered view of the customer causes",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Technology page — Dynamics 365 Customer Insights, opened with the problems a scattered view of the customer causes",
            "isThird": false
          },
          {
            "src": "/media/story/onedynamics/story/3/value/items/1/src.webp",
            "alt": "Business area page — Sales and Business Development, told from the sales team’s side: the daily problems, then the funnel before and after",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Business area page — Sales and Business Development, told from the sales team’s side: the daily problems, then the funnel before and after",
            "isThird": false
          }
        ]
      },
      {
        "type": "statement",
        "text": "Start from a product, a department or a problem, and reach the same answer."
      },
      {
        "type": "figure",
        "src": "/media/story/onedynamics/story/5/value/src.webp",
        "alt": "Technology menu — Dynamics 365, Power Platform, AI and cloud and in-house products, each with a one-line explanation",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Technology menu — Dynamics 365, Power Platform, AI and cloud and in-house products, each with a one-line explanation",
        "isThird": false
      },
      {
        "type": "split",
        "flip": false,
        "label": {
          "number": "03",
          "text": "Approach"
        },
        "title": "Three doors into the same offer",
        "paragraphs": [
          {
            "lede": true,
            "text": "I organised the offer along three axes — Technology, Business Areas and Services — so a visitor can start from the tool, the department or the kind of help they need and still land on the same solutions. Each opens as a full-width menu where every item carries a one-line explanation in plain language. Case studies and news sit next to them as proof, and Schedule an appointment stays in the header on every page."
          }
        ],
        "figure": {
          "src": "/media/story/onedynamics/story/6/value/img/src.webp",
          "alt": "Business Areas and Services menus, then the Business Areas page — departments grouped by what a company runs, each mapped to its Microsoft tools",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Business Areas and Services menus, then the Business Areas page — departments grouped by what a company runs, each mapped to its Microsoft tools",
          "isThird": false
        }
      },
      {
        "type": "trio",
        "items": [
          {
            "src": "/media/story/onedynamics/story/7/value/items/0/src.webp",
            "alt": "Mobile — home hero",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile — home hero",
            "isThird": true
          },
          {
            "src": "/media/story/onedynamics/story/7/value/items/1/src.webp",
            "alt": "Mobile — the menus as an accordion, Technology open",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile — the menus as an accordion, Technology open",
            "isThird": true
          },
          {
            "src": "/media/story/onedynamics/story/7/value/items/2/src.webp",
            "alt": "Mobile — case studies as swipeable result cards",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile — case studies as swipeable result cards",
            "isThird": true
          }
        ]
      },
      {
        "type": "list",
        "label": {
          "number": "04",
          "text": "Deliverables"
        },
        "title": "What shipped",
        "items": [
          {
            "term": "Pages",
            "detail": "Home, technology, business area and service pages"
          },
          {
            "term": "Proof",
            "detail": "Case studies, Blog, Video, News, Events"
          },
          {
            "term": "Company",
            "detail": "About Us, Career, Contact with online booking"
          },
          {
            "term": "Language",
            "detail": "Polish, English and German"
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/onedynamics/story/9/value/src.webp",
        "alt": "Case studies — a featured story above an index filtered by industry",
        "width": 2640,
        "height": 1650,
        "aspectRatio": "2640 / 1650",
        "caption": "Case studies — a featured story above an index filtered by industry",
        "isThird": false
      },
      {
        "type": "split",
        "flip": true,
        "label": {
          "number": "05",
          "text": "Details"
        },
        "title": "Editorial calm for a technical subject",
        "paragraphs": [
          {
            "lede": true,
            "text": "Every page follows the same rhythm: a dark header with a short headline and the key numbers, then light editorial sections with two-tone headlines that name the client’s problems in plain cards, explain the approach and lay out the work as numbered stages. The same parts describe consulting, a migration, an audit or a training programme. An italic serif, shared with the wordmark, gives the technical subject a warmer voice."
          }
        ],
        "figure": {
          "src": "/media/story/onedynamics/story/10/value/img/src.webp",
          "alt": "Service page — Business Consulting: the key numbers and the problems in plain cards, then the work as numbered stages",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Service page — Business Consulting: the key numbers and the problems in plain cards, then the work as numbered stages",
          "isThird": false
        }
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "/media/story/onedynamics/story/11/value/items/0/src.webp",
            "alt": "Case study — client profile, scope and products before the story, then the results in numbers",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Case study — client profile, scope and products before the story, then the results in numbers",
            "isThird": false
          },
          {
            "src": "/media/story/onedynamics/story/11/value/items/1/src.webp",
            "alt": "Careers — benefits and a three-step hiring process",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Careers — benefits and a three-step hiring process",
            "isThird": false
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/onedynamics/story/12/value/src.webp",
        "alt": "Contact — a short form or a calendar to book a slot directly",
        "width": 2640,
        "height": 1650,
        "aspectRatio": "2640 / 1650",
        "caption": "Contact — a short form or a calendar to book a slot directly",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "06",
          "text": "Outcome"
        },
        "title": "An offer that reads like a map",
        "paragraphs": [
          {
            "lede": true,
            "text": "The live site presents a wide Microsoft portfolio as a set of clear routes rather than a catalogue. Visitors can start from their own vocabulary — a product, a department or a problem — and reach the same answer, then book a conversation without waiting for a reply. The page system gives the team room to add services, case studies and articles without new layouts."
          }
        ]
      }
    ],
    "end": {
      "title": "Need a website, app or SaaS designed?",
      "links": [
        {
          "href": "/contact",
          "label": "Start a project"
        },
        {
          "href": "/services/design-for-agencies",
          "label": "Design Partner for Agencies"
        },
        {
          "href": "/work",
          "label": "All work"
        }
      ]
    }
  },
  {
    "slug": "sawicki-legal",
    "seo": {
      "title": "Sawicki Legal: law firm website design — melon studio",
      "description": "Website for Sawicki Legal, a business law firm in Łódź, designed with zu.agency around client situations, with a free consultation one click away.",
      "canonical": "https://melon.studio/work/sawicki-legal"
    },
    "theme": {
      "a": {
        "bg": "oklch(24.7% 0.0749 260.78)",
        "fg": "oklch(100% 0 0)"
      },
      "b": {
        "bg": "oklch(100% 0 0)",
        "fg": "oklch(24.7% 0.0749 260.78)"
      }
    },
    "description": "Sawicki Legal is a business law firm from Łódź working with founders, shareholders and family companies. On behalf of zu.agency I designed a website that starts from the situation a client is in, not from legal categories, and keeps a free consultation one click away.",
    "meta": [
      {
        "label": "Role",
        "values": [
          "Product design"
        ]
      },
      {
        "label": "Client",
        "values": [
          "Sawicki Legal"
        ],
        "href": "https://www.sawickilegal.pl"
      },
      {
        "label": "Agency",
        "values": [
          "zu.agency"
        ],
        "href": "https://www.zu.agency/"
      },
      {
        "label": "Year",
        "values": [
          "2025"
        ]
      },
      {
        "label": "Services",
        "values": [
          "Web design",
          "Information architecture",
          "UI design",
          "Motion"
        ]
      }
    ],
    "heroLink": {
      "href": "https://www.sawickilegal.pl",
      "label": "Visit the live site"
    },
    "story": [
      {
        "type": "text",
        "label": {
          "number": "01",
          "text": "Context"
        },
        "title": "Business law for founders and owners",
        "paragraphs": [
          {
            "lede": true,
            "text": "Sawicki Legal advises companies on partner and business disputes, investments and shareholder agreements, digital business and marketplace disputes, international expansion and family firms. Its clients are founders and owners, usually facing a partner conflict, a deal or a growth decision. They are not looking for a list of legal disciplines; they are looking for someone who understands their situation."
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/sawicki-legal/story/1/value/src.webp",
        "alt": "Home — client opinions under the Clutch rating: two featured quotes in brand blue and black, then a wall of shorter reviews",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Home — client opinions under the Clutch rating: two featured quotes in brand blue and black, then a wall of shorter reviews",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "02",
          "text": "Challenge"
        },
        "title": "From legal categories to real problems",
        "paragraphs": [
          {
            "lede": true,
            "text": "Law firm websites usually mirror the firm’s internal structure: practice areas, partners, publications. A founder in a shareholder dispute does not search for “corporate law”, they search for a way out of a conflict. The site needed to start from those situations, keep the tone calm and credible, and still give enough depth for someone comparing firms."
          }
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "/media/story/sawicki-legal/story/3/value/items/0/src.webp",
            "alt": "Information architecture — every template mapped section by section, from the home page down to a service inside a HUB",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Information architecture — every template mapped section by section, from the home page down to a service inside a HUB",
            "isThird": false
          },
          {
            "src": "/media/story/sawicki-legal/story/3/value/items/1/src.webp",
            "alt": "Business Conflicts HUB — the situation first, then four kinds of dispute the firm handles",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Business Conflicts HUB — the situation first, then four kinds of dispute the firm handles",
            "isThird": false
          }
        ]
      },
      {
        "type": "statement",
        "text": "Founders search for a way out of a conflict, not for corporate law."
      },
      {
        "type": "figure",
        "src": "/media/story/sawicki-legal/story/5/value/src.webp",
        "alt": "Family Businesses HUB — the owners’ situation first, then six services from a family foundation and succession to family governance",
        "width": 2640,
        "height": 1760,
        "aspectRatio": "2640 / 1760",
        "caption": "Family Businesses HUB — the owners’ situation first, then six services from a family foundation and succession to family governance",
        "isThird": false
      },
      {
        "type": "split",
        "flip": false,
        "label": {
          "number": "03",
          "text": "Approach"
        },
        "title": "HUB pages built around situations",
        "paragraphs": [
          {
            "lede": true,
            "text": "I grouped the services into HUB pages such as Business Conflicts and Family Businesses. Each HUB describes one business situation, lists the services that solve it, shows client opinions, the way the firm works and the questions people ask, then points to the other HUBs. Service pages go one level deeper with a process and a case study, and a free consultation is never more than a click away."
          }
        ],
        "figure": {
          "src": "/media/story/sawicki-legal/story/6/value/img/src.webp",
          "alt": "Shareholder disputes service page — the situations a client recognises, a three-step process and a case study from the same kind of conflict",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Shareholder disputes service page — the situations a client recognises, a three-step process and a case study from the same kind of conflict",
          "isThird": false
        }
      },
      {
        "type": "trio",
        "items": [
          {
            "src": "/media/story/sawicki-legal/story/7/value/items/0/src.webp",
            "alt": "Mobile — home hero with the consultation button",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile — home hero with the consultation button",
            "isThird": true
          },
          {
            "src": "/media/story/sawicki-legal/story/7/value/items/1/src.webp",
            "alt": "Mobile — the HUB tabs become stacked panels, each listing its disputes",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile — the HUB tabs become stacked panels, each listing its disputes",
            "isThird": true
          },
          {
            "src": "/media/story/sawicki-legal/story/7/value/items/2/src.webp",
            "alt": "Mobile — contact form",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile — contact form",
            "isThird": true
          }
        ]
      },
      {
        "type": "list",
        "label": {
          "number": "04",
          "text": "Deliverables"
        },
        "title": "What shipped",
        "items": [
          {
            "term": "Pages",
            "detail": "Home, five HUB pages, service pages, Case Study, Blog, About, Contact"
          },
          {
            "term": "Process",
            "detail": "Benchmark, information architecture, lo-fi and hi-fi design, review of the build"
          },
          {
            "term": "Lead magnet",
            "detail": "A free guide for business partners, promoted in the top bar"
          },
          {
            "term": "Brand",
            "detail": "Blue square markers, two-tone headlines, full wordmark in the footer"
          },
          {
            "term": "Build",
            "detail": "Built in Webflow by the zu.agency team"
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/sawicki-legal/story/9/value/src.webp",
        "alt": "Contact — a named lawyer with direct contact details beside a short form",
        "width": 2640,
        "height": 1650,
        "aspectRatio": "2640 / 1650",
        "caption": "Contact — a named lawyer with direct contact details beside a short form",
        "isThird": false
      },
      {
        "type": "split",
        "flip": true,
        "label": {
          "number": "05",
          "text": "Design system"
        },
        "title": "A quiet system with one blue accent",
        "paragraphs": [
          {
            "lede": true,
            "text": "The identity is restrained on purpose: white space, black type and one confident blue. A small blue square marks every section label, a thin blue line with square nodes connects the steps of each process, and headlines run in two tones, black for the point and grey for the context. The dot from the logo returns at full size in the wordmark that closes every page."
          }
        ],
        "figure": {
          "src": "/media/story/sawicki-legal/story/10/value/img/src.webp",
          "alt": "Detail — a section label with its blue marker, a two-tone headline, the process line with square nodes and the core colours",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Detail — a section label with its blue marker, a two-tone headline, the process line with square nodes and the core colours",
          "isThird": false
        }
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "/media/story/sawicki-legal/story/11/value/items/0/src.webp",
            "alt": "About — the team and the companies the firm works with",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "About — the team and the companies the firm works with",
            "isThird": false
          },
          {
            "src": "/media/story/sawicki-legal/story/11/value/items/1/src.webp",
            "alt": "Blog — a featured article, the latest posts and topic filters",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Blog — a featured article, the latest posts and topic filters",
            "isThird": false
          }
        ]
      },
      {
        "type": "statement",
        "text": "One blue accent carries the whole identity, from the first label to the footer."
      },
      {
        "type": "figure",
        "src": "/media/story/sawicki-legal/story/13/value/src.webp",
        "alt": "Footer — the full Sawicki.Legal wordmark closing every page",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Footer — the full Sawicki.Legal wordmark closing every page",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "06",
          "text": "Outcome"
        },
        "title": "A law firm that speaks business",
        "paragraphs": [
          {
            "lede": true,
            "text": "The live site at sawickilegal.pl leads with situations rather than disciplines, backs them with case studies, client opinions and articles, and keeps contact close at hand. The HUB structure gives the firm a natural place for new services and content, and a small set of brand rules makes a boutique firm feel distinct in a category full of interchangeable websites."
          }
        ]
      }
    ],
    "end": {
      "title": "Need a website, app or SaaS designed?",
      "links": [
        {
          "href": "/contact",
          "label": "Start a project"
        },
        {
          "href": "/services/web-design",
          "label": "Website Design"
        },
        {
          "href": "/work",
          "label": "All work"
        }
      ]
    }
  },
  {
    "slug": "huuuge-games",
    "seo": {
      "title": "Huuuge Games corporate website design — melon studio",
      "description": "Corporate website for Huuuge Games, the social casino publisher, designed with WMC and Webmetric: playful game worlds and a clear company story.",
      "canonical": "https://melon.studio/work/huuuge-games"
    },
    "theme": {
      "a": {
        "bg": "oklch(11.9% 0.0208 275.14)",
        "fg": "oklch(100% 0 0)"
      },
      "b": {
        "bg": "oklch(94.9% 0 0)",
        "fg": "oklch(11.9% 0.0208 275.14)"
      }
    },
    "description": "Huuuge Games develops and publishes social casino games played around the world. I designed a corporate website that carries the playful energy of Huuuge Casino and Billionaire Casino into the company’s story.",
    "meta": [
      {
        "label": "Role",
        "values": [
          "Product design"
        ]
      },
      {
        "label": "Client",
        "values": [
          "Huuuge Games"
        ],
        "href": "https://huuugegames.com"
      },
      {
        "label": "Agency",
        "values": [
          "WMC"
        ],
        "href": "https://agencjawmc.pl"
      },
      {
        "label": "Year",
        "values": [
          "2024"
        ]
      },
      {
        "label": "Services",
        "values": [
          "Web design",
          "UI design",
          "Art direction",
          "Motion"
        ]
      }
    ],
    "heroLink": {
      "href": "https://huuugegames.com",
      "label": "Visit the live site"
    },
    "story": [
      {
        "type": "text",
        "label": {
          "number": "01",
          "text": "Context"
        },
        "title": "Social casino, built to play together",
        "paragraphs": [
          {
            "lede": true,
            "text": "Huuuge is a global developer and publisher of free-to-play mobile games built around social, real-time play. Its flagship titles, Huuuge Casino and Billionaire Casino, are social casino games with hundreds of slots, clubs and jackpots, promoted under the line Play Together. The corporate site serves players, candidates, investors and partners from one navigation, with Investors and Careers linking out to their own platforms."
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/huuuge-games/story/1/value/src.webp",
        "alt": "Home hero — Betty and the Huuuge cast on night blue, with chips and balls floating around the logo",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Home hero — Betty and the Huuuge cast on night blue, with chips and balls floating around the logo",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "02",
          "text": "Challenge"
        },
        "title": "Playful, but still a company site",
        "paragraphs": [
          {
            "lede": true,
            "text": "The games are loud, colourful and full of motion; the corporate audience needs clarity and trust. A site that looked like a slot machine would undersell the company to investors and candidates, while a plain corporate template would feel disconnected from the products. The design needed one visual language that could be both, page by page."
          }
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "/media/story/huuuge-games/story/3/value/items/0/src.webp",
            "alt": "Huuuge Casino — the game hero with key numbers and store buttons, then Hit the Jackpot",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Huuuge Casino — the game hero with key numbers and store buttons, then Hit the Jackpot",
            "isThird": false
          },
          {
            "src": "/media/story/huuuge-games/story/3/value/items/1/src.webp",
            "alt": "Company — We are Huuuge, the red line and the studio map with mission and vision",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Company — We are Huuuge, the red line and the studio map with mission and vision",
            "isThird": false
          }
        ]
      },
      {
        "type": "statement",
        "text": "The casino energy lives in the composition, not in the typography."
      },
      {
        "type": "figure",
        "src": "/media/story/huuuge-games/story/5/value/src.webp",
        "alt": "Games — each title in its own colour band, cut by the red diagonal",
        "width": 2640,
        "height": 1760,
        "aspectRatio": "2640 / 1760",
        "caption": "Games — each title in its own colour band, cut by the red diagonal",
        "isThird": false
      },
      {
        "type": "split",
        "flip": false,
        "label": {
          "number": "03",
          "text": "Approach"
        },
        "title": "Dark game worlds, light company pages",
        "paragraphs": [
          {
            "lede": true,
            "text": "Every page follows the same idea: a dark hero that belongs to the game world, night blue on the home page, deep blue for Huuuge Casino, emerald for Billionaire Casino, and a light page underneath for the company content. One red diagonal line cuts between the two. Chips, balls and emoji float across that cut as separate layers, so the casino energy sits in the composition while the copy stays plain."
          }
        ],
        "figure": {
          "src": "/media/story/huuuge-games/story/6/value/img/src.webp",
          "alt": "Home — Featured games below the red diagonal, with chips floating over the cut",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Home — Featured games below the red diagonal, with chips floating over the cut",
          "isThird": false
        }
      },
      {
        "type": "trio",
        "items": [
          {
            "src": "/media/story/huuuge-games/story/7/value/items/0/src.webp",
            "alt": "Mobile — home hero",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile — home hero",
            "isThird": true
          },
          {
            "src": "/media/story/huuuge-games/story/7/value/items/1/src.webp",
            "alt": "Mobile — Featured games, Huuuge Casino first",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile — Featured games, Huuuge Casino first",
            "isThird": true
          },
          {
            "src": "/media/story/huuuge-games/story/7/value/items/2/src.webp",
            "alt": "Mobile — We are Huuuge, above the footer",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile — We are Huuuge, above the footer",
            "isThird": true
          }
        ]
      },
      {
        "type": "list",
        "label": {
          "number": "04",
          "text": "Deliverables"
        },
        "title": "What shipped",
        "items": [
          {
            "term": "Pages",
            "detail": "Home, Games, game page template, Company, Contact, News, Post, Search, 404"
          },
          {
            "term": "Game pages",
            "detail": "Huuuge Casino and Billionaire Casino on one template"
          },
          {
            "term": "Links out",
            "detail": "Investors, Careers, Player Support"
          },
          {
            "term": "Brand",
            "detail": "Red H mark, red diagonal line, Roboto"
          },
          {
            "term": "Illustration",
            "detail": "Chips, balls and emoji as floating page layers"
          },
          {
            "term": "Build",
            "detail": "WMC agency and Webmetric, from my designs"
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/huuuge-games/story/9/value/src.webp",
        "alt": "Contact — help-centre tiles, with Game Support in brand red and the other contacts in grey",
        "width": 2640,
        "height": 1650,
        "aspectRatio": "2640 / 1650",
        "caption": "Contact — help-centre tiles, with Game Support in brand red and the other contacts in grey",
        "isThird": false
      },
      {
        "type": "split",
        "flip": true,
        "label": {
          "number": "05",
          "text": "Details"
        },
        "title": "Fewer objects, plain copy",
        "paragraphs": [
          {
            "lede": true,
            "text": "Each section uses only a few floating objects, placed to frame a headline or a phone rather than cover it. The game pages share one template: a hero with three key numbers and store buttons, Hit the Jackpot with phone screens, a six-item feature grid and a closing Play for free band. Roboto throughout keeps the copy plain next to the louder art."
          }
        ],
        "figure": {
          "src": "/media/story/huuuge-games/story/10/value/img/src.webp",
          "alt": "Huuuge Casino — Hit the Jackpot with phone screens, the six-feature grid and the Play for free band",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Huuuge Casino — Hit the Jackpot with phone screens, the six-feature grid and the Play for free band",
          "isThird": false
        }
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "/media/story/huuuge-games/story/11/value/items/0/src.webp",
            "alt": "Billionaire Casino — the same template in the game’s emerald palette",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Billionaire Casino — the same template in the game’s emerald palette",
            "isThird": false
          },
          {
            "src": "/media/story/huuuge-games/story/11/value/items/1/src.webp",
            "alt": "Company — the history slider, opening with Gamelion in 2002, above the footer",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Company — the history slider, opening with Gamelion in 2002, above the footer",
            "isThird": false
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/huuuge-games/story/12/value/src.webp",
        "alt": "Home, Huuuge Casino, Company and Contact as full pages, side by side",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Home, Huuuge Casino, Company and Contact as full pages, side by side",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "06",
          "text": "Outcome"
        },
        "title": "One language for players and investors",
        "paragraphs": [
          {
            "lede": true,
            "text": "The site feels unmistakably like Huuuge without behaving like a game. Players reach the games and support in one click, while candidates and investors get calm, readable pages. The game page template already carries two titles, and a new one only needs its own art and palette. WMC agency and Webmetric built the site from my designs."
          }
        ]
      }
    ],
    "end": {
      "title": "Need a website, app or SaaS designed?",
      "links": [
        {
          "href": "/contact",
          "label": "Start a project"
        },
        {
          "href": "/services/web-design",
          "label": "Website Design"
        },
        {
          "href": "/work",
          "label": "All work"
        }
      ]
    }
  },
  {
    "slug": "ipg-interact",
    "seo": {
      "title": "Interact: SaaS media planning redesign concept (IPG) — melon studio",
      "description": "SaaS redesign concept for IPG’s Interact media planning platform: AI assistant home, Budget Optimizer, navigation and a dark/light design system.",
      "canonical": "https://melon.studio/work/ipg-interact"
    },
    "theme": {
      "a": {
        "bg": "oklch(14.1% 0.0044 285.82)",
        "fg": "oklch(98.5% 0 0)"
      },
      "b": {
        "bg": "oklch(93.2% 0.0054 286.3)",
        "fg": "oklch(18.8% 0.006 285.81)"
      }
    },
    "description": "A redesign concept for Interact, IPG’s platform for designing and optimising media plans. I explored a new core — login, Home with an AI assistant, the Design Console and the Budget Optimizer — and the navigation that ties them together, in dark and light themes.",
    "meta": [
      {
        "label": "Role",
        "values": [
          "UX/UI design, ideation"
        ]
      },
      {
        "label": "Client",
        "values": [
          "IPG Mediabrands"
        ],
        "href": "https://www.omc.com"
      },
      {
        "label": "Year",
        "values": [
          "2025"
        ]
      },
      {
        "label": "Services",
        "values": [
          "UX design",
          "UI design",
          "Ideation",
          "Design system",
          "Prototyping"
        ]
      }
    ],
    "heroLink": null,
    "story": [
      {
        "type": "text",
        "label": {
          "number": "01",
          "text": "Context"
        },
        "title": "Media planning in one product",
        "paragraphs": [
          {
            "lede": true,
            "text": "Interact brings media planning into one place. In the concept, Home greets you with an AI assistant and entry points to every console, grouped as Mine, Make and Manage. The Design Console lays out a planning path — Client Setup, Audience, Media Strategy, Plan Investment, Activate — next to activity and tasks, and the Budget Optimizer compares allocation scenarios for a plan."
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/ipg-interact/story/1/value/src.webp",
        "alt": "Home, dark theme — consoles grouped as Mine, Make and Manage, with the AI assistant on the right",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Home, dark theme — consoles grouped as Mine, Make and Manage, with the AI assistant on the right",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "02",
          "text": "Challenge"
        },
        "title": "One product instead of several tools",
        "paragraphs": [
          {
            "lede": true,
            "text": "The modules have very different densities: a conversational Home, a step-based console and a data-heavy optimizer. The concept had to give them one navigation model, one set of components and one visual language, and work in a dark and a light theme driven by the same structure rather than two separate sets of screens."
          }
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "/media/story/ipg-interact/story/3/value/items/0/src.webp",
            "alt": "Login, light theme — SAML SSO, Automatic Login and the theme switch in the footer",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Login, light theme — SAML SSO, Automatic Login and the theme switch in the footer",
            "isThird": false
          },
          {
            "src": "/media/story/ipg-interact/story/3/value/items/1/src.webp",
            "alt": "Main menu open over Home — search on ⌘K and every console grouped as Mine, Make, Manage and Other",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Main menu open over Home — search on ⌘K and every console grouped as Mine, Make, Manage and Other",
            "isThird": false
          }
        ]
      },
      {
        "type": "statement",
        "text": "One navigation model, one component library, two complete themes."
      },
      {
        "type": "figure",
        "src": "/media/story/ipg-interact/story/5/value/src.webp",
        "alt": "Design Console, dark theme — Get Started, the Market Brief path, Activity and Tasks",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Design Console, dark theme — Get Started, the Market Brief path, Activity and Tasks",
        "isThird": false
      },
      {
        "type": "split",
        "flip": false,
        "label": {
          "number": "03",
          "text": "Approach"
        },
        "title": "A grid you can see and feel",
        "paragraphs": [
          {
            "lede": true,
            "text": "I called the direction Gridline. It rests on three principles: a monolithic structure inspired by cubes and grids, navigation that is always present but never intrusive, and high information density, so key data reads at a glance. The grid shows in the brand moments — the login is framed by a lattice of rounded tiles — and stays invisible everywhere else, in how cards, tables and menus line up."
          }
        ],
        "figure": {
          "src": "/media/story/ipg-interact/story/6/value/img/src.webp",
          "alt": "Login, dark theme — the tile lattice frames the brand moment",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Login, dark theme — the tile lattice frames the brand moment",
          "isThird": false
        }
      },
      {
        "type": "trio",
        "items": [
          {
            "src": "/media/story/ipg-interact/story/7/value/items/0/src.webp",
            "alt": "Detail — task statuses: Final, Completed, In Progress, Not Started",
            "width": 860,
            "height": 1075,
            "aspectRatio": "860 / 1075",
            "caption": "Detail — task statuses: Final, Completed, In Progress, Not Started",
            "isThird": true
          },
          {
            "src": "/media/story/ipg-interact/story/7/value/items/1/src.webp",
            "alt": "Detail — the AI assistant panel on Home",
            "width": 860,
            "height": 1075,
            "aspectRatio": "860 / 1075",
            "caption": "Detail — the AI assistant panel on Home",
            "isThird": true
          },
          {
            "src": "/media/story/ipg-interact/story/7/value/items/2/src.webp",
            "alt": "Detail — the breadcrumb back to the Design Console and the plan header",
            "width": 860,
            "height": 1075,
            "aspectRatio": "860 / 1075",
            "caption": "Detail — the breadcrumb back to the Design Console and the plan header",
            "isThird": true
          }
        ]
      },
      {
        "type": "list",
        "label": {
          "number": "04",
          "text": "Deliverables"
        },
        "title": "What I designed",
        "items": [
          {
            "term": "Screens",
            "detail": "Login, Home, Design Console, Budget Optimizer"
          },
          {
            "term": "Navigation",
            "detail": "Main menu with search, breadcrumbs, client and market selectors"
          },
          {
            "term": "Themes",
            "detail": "Dark and light, switched from the profile menu"
          },
          {
            "term": "Type",
            "detail": "Geist"
          },
          {
            "term": "Prototype",
            "detail": "Clickable flows: menus, breadcrumbs, theme switch"
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/ipg-interact/story/9/value/src.webp",
        "alt": "Budget Optimizer before and after — the existing blue interface (left) and the concept in the light theme (right)",
        "width": 2640,
        "height": 1760,
        "aspectRatio": "2640 / 1760",
        "caption": "Budget Optimizer before and after — the existing blue interface (left) and the concept in the light theme (right)",
        "isThird": false
      },
      {
        "type": "split",
        "flip": true,
        "label": {
          "number": "05",
          "text": "Design system"
        },
        "title": "Dark and light from one source",
        "paragraphs": [
          {
            "lede": true,
            "text": "Every screen is built from shared components set in Geist, with colours defined as variables that switch mode from the theme control in the profile menu. I also sketched a phased path for introducing it — the new navigation first, then the core components, then aligning everything else — so the Budget Optimizer would share the same tables, badges and buttons as the Design Console."
          }
        ],
        "figure": {
          "src": "/media/story/ipg-interact/story/10/value/img/src.webp",
          "alt": "Profile menu — the theme control: system, light or dark",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Profile menu — the theme control: system, light or dark",
          "isThird": false
        }
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "/media/story/ipg-interact/story/11/value/items/0/src.webp",
            "alt": "Budget Optimizer, dark theme — Scenario 3 expanded into its channel table",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Budget Optimizer, dark theme — Scenario 3 expanded into its channel table",
            "isThird": false
          },
          {
            "src": "/media/story/ipg-interact/story/11/value/items/1/src.webp",
            "alt": "Budget Optimizer, light theme — the same structure in the other mode",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Budget Optimizer, light theme — the same structure in the other mode",
            "isThird": false
          }
        ]
      },
      {
        "type": "statement",
        "text": "The menu groups every console by what you do with it: Mine, Make, Manage."
      },
      {
        "type": "figure",
        "src": "/media/story/ipg-interact/story/13/value/src.webp",
        "alt": "Login, Home and Design Console in both themes — dark above, light below",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Login, Home and Design Console in both themes — dark above, light below",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "06",
          "text": "Outcome"
        },
        "title": "A concept for one product",
        "paragraphs": [
          {
            "lede": true,
            "text": "The concept shows how separate modules could work as one product, with a single navigation model, a shared component library and two complete themes. A clickable prototype walks through the main journeys, from the login to an expanded budget scenario, to make the direction easy to review and discuss."
          }
        ]
      }
    ],
    "end": {
      "title": "Need a website, app or SaaS designed?",
      "links": [
        {
          "href": "/contact",
          "label": "Start a project"
        },
        {
          "href": "/services/saas-product-design",
          "label": "SaaS Product Design"
        },
        {
          "href": "/work",
          "label": "All work"
        }
      ]
    }
  },
  {
    "slug": "hipromine",
    "seo": {
      "title": "HiProMine: B2B home page & mega menu design — melon studio",
      "description": "Home page and mega menu for HiProMine, an insect protein producer, on Brandma’s identity: buyers find products by the animal being fed.",
      "canonical": "https://melon.studio/work/hipromine"
    },
    "theme": {
      "a": {
        "bg": "oklch(86.2% 0.1511 94.92)",
        "fg": "oklch(15.5% 0.0071 135.08)"
      },
      "b": {
        "bg": "oklch(97.5% 0.0053 106.5)",
        "fg": "oklch(15.5% 0.0071 135.08)"
      }
    },
    "description": "HiProMine produces insect-based feed ingredients and fertilisers from black soldier fly larvae. I designed the home page of its website, built on the brand identity by Brandma, with a mega menu that guides farm, pet-food, aquaculture and crop buyers to the right product by the animal being fed.",
    "meta": [
      {
        "label": "Role",
        "values": [
          "Web design"
        ]
      },
      {
        "label": "Client",
        "values": [
          "HiProMine"
        ],
        "href": "https://hipromine.com"
      },
      {
        "label": "Agency",
        "values": [
          "Brandma"
        ],
        "href": "https://brandma.pl"
      },
      {
        "label": "Year",
        "values": [
          "2025"
        ]
      },
      {
        "label": "Services",
        "values": [
          "Web design",
          "Information architecture",
          "UI design",
          "Component library"
        ]
      }
    ],
    "heroLink": {
      "href": "https://hipromine.com",
      "label": "Visit the live site"
    },
    "story": [
      {
        "type": "text",
        "label": {
          "number": "01",
          "text": "Context"
        },
        "title": "Insect protein for feed and pet food",
        "paragraphs": [
          {
            "lede": true,
            "text": "HiProMine, based in Robakowo near Poznań, turns larvae of the black soldier fly, Hermetia illucens, into functional feed ingredients: HiProMeal, HiProOil, HiProMeat, HiProLarvae, the HiProDried Larvae range and Umami Boost, as well as the organic fertilisers HiProSoil and HiProFrass. Its customers are producers of feed for farm animals, birds and fish, pet-food brands and crop growers."
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/hipromine/story/1/value/src.webp",
        "alt": "Home hero — “The future of nutrition, built on natural processes”, with an offer request and the products one click away",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Home hero — “The future of nutrition, built on natural processes”, with an offer request and the products one click away",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "02",
          "text": "Challenge"
        },
        "title": "One raw material, many markets",
        "paragraphs": [
          {
            "lede": true,
            "text": "The same insect-based ingredients are sold to very different buyers. A pig farmer, a fish-feed producer and a pet-food brand ask different questions and use different words, but a product-first navigation would force all of them through the same list of HiPro names. The site needed to start from the buyer’s animal and only then introduce the products that fit it."
          }
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "/media/story/hipromine/story/3/value/items/0/src.webp",
            "alt": "Products mega menu — component categories by animal, with the products alongside",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Products mega menu — component categories by animal, with the products alongside",
            "isThird": false
          },
          {
            "src": "/media/story/hipromine/story/3/value/items/1/src.webp",
            "alt": "About us mega menu — the same panel for the company, patents, careers, shareholders and media",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "About us mega menu — the same panel for the company, patents, careers, shareholders and media",
            "isThird": false
          }
        ]
      },
      {
        "type": "statement",
        "text": "Start from the animal being fed, then introduce the product that fits it."
      },
      {
        "type": "figure",
        "src": "/media/story/hipromine/story/5/value/src.webp",
        "alt": "Home — Livestock Feed, PetFood, Aqua Feed and Fertilizers as the first choice under the intro",
        "width": 2640,
        "height": 1760,
        "aspectRatio": "2640 / 1760",
        "caption": "Home — Livestock Feed, PetFood, Aqua Feed and Fertilizers as the first choice under the intro",
        "isThird": false
      },
      {
        "type": "split",
        "flip": false,
        "label": {
          "number": "03",
          "text": "Approach"
        },
        "title": "A mega menu organised by animal",
        "paragraphs": [
          {
            "lede": true,
            "text": "I organised the Products mega menu by who is being fed: farm animals, pets, aquaculture and fertilisers for crops. The panel lists the products next to the categories and adds the newest articles from the knowledge base, each tagged with its market. It drops as a white sheet over a dimmed page, so the lists stay readable over the hero, and the home page repeats the same four markets as photo tiles. A mobile adaptation folds the same groups into an accordion."
          }
        ],
        "figure": {
          "src": "/media/story/hipromine/story/6/value/img/src.webp",
          "alt": "Mobile adaptation — the menu groups as an accordion, with the contact buttons in reach",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Mobile adaptation — the menu groups as an accordion, with the contact buttons in reach",
          "isThird": false
        }
      },
      {
        "type": "trio",
        "items": [
          {
            "src": "/media/story/hipromine/story/7/value/items/0/src.webp",
            "alt": "Mobile adaptation — home hero",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile adaptation — home hero",
            "isThird": true
          },
          {
            "src": "/media/story/hipromine/story/7/value/items/1/src.webp",
            "alt": "Mobile adaptation — case studies, one tab per market",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile adaptation — case studies, one tab per market",
            "isThird": true
          },
          {
            "src": "/media/story/hipromine/story/7/value/items/2/src.webp",
            "alt": "Mobile adaptation — most-ordered products as a carousel",
            "width": 860,
            "height": 1720,
            "aspectRatio": "860 / 1720",
            "caption": "Mobile adaptation — most-ordered products as a carousel",
            "isThird": true
          }
        ]
      },
      {
        "type": "list",
        "label": {
          "number": "04",
          "text": "Deliverables"
        },
        "title": "What the design covers",
        "items": [
          {
            "term": "Navigation",
            "detail": "Products and About us mega menus"
          },
          {
            "term": "Home page",
            "detail": "Hero, markets, benefits, case studies, products, articles, FAQ and contact"
          },
          {
            "term": "Components",
            "detail": "Buttons, navigation, menu items, product and article tiles"
          },
          {
            "term": "Mobile",
            "detail": "An adaptation of the home page for phones"
          },
          {
            "term": "Platform",
            "detail": "The site runs on WordPress, in Polish and English"
          }
        ]
      },
      {
        "type": "figure",
        "src": "/media/story/hipromine/story/9/value/src.webp",
        "alt": "Case studies — a tab per market, with the results in an accordion next to the photo",
        "width": 2640,
        "height": 1650,
        "aspectRatio": "2640 / 1650",
        "caption": "Case studies — a tab per market, with the results in an accordion next to the photo",
        "isThird": false
      },
      {
        "type": "split",
        "flip": true,
        "label": {
          "number": "05",
          "text": "Details"
        },
        "title": "Science, made approachable",
        "paragraphs": [
          {
            "lede": true,
            "text": "The subject is technical and the product looks unusual, so the home page leans on animals, fields and the product itself. Warm off-white sections, large light headlines and thin line icons keep a long page calm, while soft hourglass and circle shapes from the brand identity sit behind the benefits. Articles and case studies carry a coloured tag for their market, so a buyer scanning the page spots their own animal first."
          }
        ],
        "figure": {
          "src": "/media/story/hipromine/story/10/value/img/src.webp",
          "alt": "Mobile adaptation — why insects, with line icons over the brand’s hourglass shapes",
          "width": 1300,
          "height": 1625,
          "aspectRatio": "1300 / 1625",
          "caption": "Mobile adaptation — why insects, with line icons over the brand’s hourglass shapes",
          "isThird": false
        }
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "/media/story/hipromine/story/11/value/items/0/src.webp",
            "alt": "Most ordered products — HiProMeal and HiProMeat, each with a short description",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "Most ordered products — HiProMeal and HiProMeat, each with a short description",
            "isThird": false
          },
          {
            "src": "/media/story/hipromine/story/11/value/items/1/src.webp",
            "alt": "News and industry tips — articles tagged with their market",
            "width": 1300,
            "height": 1625,
            "aspectRatio": "1300 / 1625",
            "caption": "News and industry tips — articles tagged with their market",
            "isThird": false
          }
        ]
      },
      {
        "type": "statement",
        "text": "Products, articles and contact sit one hover away from the buyer’s first choice."
      },
      {
        "type": "figure",
        "src": "/media/story/hipromine/story/13/value/src.webp",
        "alt": "Footer — newsletter, company details and the full index of products and markets",
        "width": 2640,
        "height": 1485,
        "aspectRatio": "2640 / 1485",
        "caption": "Footer — newsletter, company details and the full index of products and markets",
        "isThird": false
      },
      {
        "type": "text",
        "label": {
          "number": "06",
          "text": "Outcome"
        },
        "title": "Every buyer finds their animal first",
        "paragraphs": [
          {
            "lede": true,
            "text": "The structure starts from the buyer’s world instead of the product catalogue: farm, pet, fish or field. Products and articles sit one hover away from that choice, and the same groups carry through the hero tiles, the footer index and the mobile adaptation, so new ingredients and markets can be added without reworking the navigation."
          }
        ]
      }
    ],
    "end": {
      "title": "Need a website, app or SaaS designed?",
      "links": [
        {
          "href": "/contact",
          "label": "Start a project"
        },
        {
          "href": "/services/design-for-agencies",
          "label": "Design Partner for Agencies"
        },
        {
          "href": "/work",
          "label": "All work"
        }
      ]
    }
  }
] as const;

export const WORK_SEQUENCE_SLUGS: readonly string[] = WORK_DETAIL_RECORDS.map(
  (record) => record.slug
);

export function getWorkDetailBySlug(slug: string): ResolvedWorkDetail | null {
  const index = WORK_DETAIL_RECORDS.findIndex((item) => item.slug === slug);
  if (index === -1) return null;

  const record = WORK_DETAIL_RECORDS[index];
  const project = LATEST_WORK_PROJECTS.find((p) => p.slug === slug);
  if (!project) return null;

  const prevSlug = index > 0 ? WORK_DETAIL_RECORDS[index - 1].slug : null;
  const nextSlug =
    index < WORK_DETAIL_RECORDS.length - 1
      ? WORK_DETAIL_RECORDS[index + 1].slug
      : null;

  return {
    ...record,
    project,
    index,
    total: WORK_DETAIL_RECORDS.length,
    prev: prevSlug
      ? (LATEST_WORK_PROJECTS.find((p) => p.slug === prevSlug) ?? null)
      : null,
    next: nextSlug
      ? (LATEST_WORK_PROJECTS.find((p) => p.slug === nextSlug) ?? null)
      : null,
    isLast: index === WORK_DETAIL_RECORDS.length - 1,
  };
}

export function getAllStripProjects(): readonly WorkProject[] {
  return WORK_SEQUENCE_SLUGS.map((slug) =>
    LATEST_WORK_PROJECTS.find((p) => p.slug === slug)
  ).filter((p): p is WorkProject => Boolean(p));
}
