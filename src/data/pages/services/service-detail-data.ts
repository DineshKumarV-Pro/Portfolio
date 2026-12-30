export type ServiceDetailSlug =
  | "saas-product-design"
  | "web-design"
  | "design-for-agencies"
  | "audit"
  | "product-design-sprint"
  | "fractional-product-designer"
  | "design-systems";

export type InlineSegment =
  | { readonly type: "text"; readonly value: string }
  | { readonly type: "link"; readonly href: string; readonly text: string }
  | { readonly type: "usd"; readonly amount: string; readonly display: string }
  | { readonly type: "cur"; readonly text: string };

export interface ServiceDetailIncludedItem {
  readonly title: string;
  readonly body: readonly InlineSegment[];
}

export interface ServiceDetailQaRow {
  readonly q: string;
  readonly a: readonly InlineSegment[];
}

export interface ServiceDetailCase {
  readonly href: string;
  readonly image: string;
  readonly title: string;
  readonly kind: string;
}

export interface ServiceDetailStep {
  readonly n: string;
  readonly name: string;
  readonly text: string;
}

export interface ServiceDetailMoreLink {
  readonly href: string;
  readonly label: string;
}

export interface ServiceDetailData {
  readonly slug: ServiceDetailSlug;
  readonly meta: {
    readonly title: string;
    readonly description: string;
    readonly canonical: string;
  };
  readonly hero: {
    readonly title: string;
    readonly lead: readonly InlineSegment[];
    readonly price: readonly InlineSegment[];
    readonly ctaHref: string;
    readonly ctaLabel: string;
  };
  readonly included: {
    readonly heading: string;
    readonly items: readonly ServiceDetailIncludedItem[];
  };
  readonly fit: {
    readonly heading: string;
    readonly rows: readonly ServiceDetailQaRow[];
  } | null;
  readonly work: {
    readonly heading: string;
    readonly ctaHref: string;
    readonly ctaLabel: string;
    readonly cases: readonly ServiceDetailCase[];
  };
  readonly process: {
    readonly heading: string;
    readonly steps: readonly ServiceDetailStep[];
  };
  readonly faq: {
    readonly heading: string;
    readonly items: readonly ServiceDetailQaRow[];
  };
  readonly more: {
    readonly heading: string;
    readonly links: readonly ServiceDetailMoreLink[];
  };
  readonly cta: {
    readonly title: string;
    readonly text: string;
    readonly href: string;
    readonly label: string;
  };
}

export const SERVICE_DETAIL_SLUGS: readonly ServiceDetailSlug[] = [
  "saas-product-design",
  "web-design",
  "design-for-agencies",
  "audit",
  "product-design-sprint",
  "fractional-product-designer",
  "design-systems",
] as const;

export function segmentsToPlainText(segments: readonly InlineSegment[]): string {
  return segments
    .map((seg) => {
      switch (seg.type) {
        case "text":
          return seg.value;
        case "link":
          return seg.text;
        case "usd":
          return seg.display;
        case "cur":
          return seg.text;
      }
    })
    .join("");
}

/**
 * Exact content extracted from reference-evidence/03-DOM/raw/services-*-rendered.html.
 * Excluded /pricing anchor tags have been stripped to plain text per project scope.
 */
export const SERVICE_DETAILS: Record<ServiceDetailSlug, ServiceDetailData> = {
  "saas-product-design": {
    "slug": "saas-product-design",
    "meta": {
      "title": "SaaS product design for funded startups — melon studio",
      "description": "Onboarding, dashboards and core workflows for B2B SaaS, designed and prototyped in code with your engineers. From $8,000 for a 2–4 week sprint.",
      "canonical": "https://melon.studio/services/saas-product-design"
    },
    "hero": {
      "title": "SaaS Product Design",
      "lead": [
        {
          "type": "text",
          "value": "I design SaaS products and apps from the first flow to the last edge case: research, UX, the interface and a prototype that proves it. Often in code, always with the people who will build it."
        }
      ],
      "price": [
        {
          "type": "text",
          "value": "From "
        },
        {
          "type": "usd",
          "amount": "8000",
          "display": "$8,000"
        },
        {
          "type": "text",
          "value": " · 2–4 weeks"
        }
      ],
      "ctaHref": "/contact",
      "ctaLabel": "Start a project"
    },
    "included": {
      "heading": "What's included",
      "items": [
        {
          "title": "Research and flows",
          "body": [
            {
              "type": "text",
              "value": "Who uses the product, what they need to get done and where they get stuck. The flows are mapped before the first screen."
            }
          ]
        },
        {
          "title": "Apps and dashboards",
          "body": [
            {
              "type": "text",
              "value": "Web and mobile interfaces, from the login to the dense screens where the real work happens."
            }
          ]
        },
        {
          "title": "Design systems",
          "body": [
            {
              "type": "text",
              "value": "Tokens, components and documentation a team actually uses, in Figma and in code, kept in step."
            }
          ]
        },
        {
          "title": "Prototypes",
          "body": [
            {
              "type": "text",
              "value": "Clickable prototypes, often in code, so we judge the real thing, not a picture of it."
            }
          ]
        }
      ]
    },
    "fit": null,
    "work": {
      "heading": "Selected work",
      "ctaHref": "/work",
      "ctaLabel": "All work",
      "cases": [
        {
          "href": "/work/ipg-interact",
          "image": "/media/projects/ipg-interact/thumbnail.webp",
          "title": "Interact",
          "kind": "Redesign concept, 2025"
        },
        {
          "href": "/work/mastercard-music",
          "image": "/media/projects/mastercard-music/thumbnail.webp",
          "title": "Mastercard Music",
          "kind": "Product design, 2025"
        }
      ]
    },
    "process": {
      "heading": "How I work",
      "steps": [
        {
          "n": "01",
          "name": "Listen",
          "text": "A short call and a written brief: who the product is for, what done looks like, what must not break."
        },
        {
          "n": "02",
          "name": "Prototype",
          "text": "The key flows go into a clickable prototype early, often in code, so decisions rest on something you can use."
        },
        {
          "n": "03",
          "name": "Build together",
          "text": "I work with your developers from day one: reviews, handover and the details checked in the browser."
        },
        {
          "n": "04",
          "name": "Hand over",
          "text": "Documentation, components and a team that can carry the product on without me."
        }
      ]
    },
    "faq": {
      "heading": "Questions",
      "items": [
        {
          "q": "How much does SaaS product design cost?",
          "a": [
            {
              "type": "text",
              "value": "A product sprint starts at "
            },
            {
              "type": "usd",
              "amount": "8000",
              "display": "$8,000"
            },
            {
              "type": "text",
              "value": " for one flow over 2–4 weeks. After a 20-minute call I send a fixed fee for your scope in writing; it changes only if the scope does. Monthly plans start at "
            },
            {
              "type": "usd",
              "amount": "3200",
              "display": "$3,200"
            },
            {
              "type": "text",
              "value": ". More on "
            },
            {
              "type": "link",
              "href": "/services/product-design-sprint",
              "text": "the product sprint"
            },
            {
              "type": "text",
              "value": " and "
            },
            {
              "type": "link",
              "href": "/services/fractional-product-designer",
              "text": "the monthly plans"
            },
            {
              "type": "text",
              "value": "."
            }
          ]
        },
        {
          "q": "How long does a project take?",
          "a": [
            {
              "type": "text",
              "value": "A product sprint takes 2–4 weeks and starts at "
            },
            {
              "type": "usd",
              "amount": "8000",
              "display": "$8,000"
            },
            {
              "type": "text",
              "value": ". For a bigger scope I propose stages and dates after the brief, and we agree on them before the work starts. I reply to every brief within one working day."
            }
          ]
        },
        {
          "q": "Can you work with our in-house developers?",
          "a": [
            {
              "type": "text",
              "value": "Yes, that is how I work best. I join reviews, hand over components and check the build in the browser. I prototype and build in React, Next.js or HTML myself, so the handover speaks your team's language."
            }
          ]
        },
        {
          "q": "Which tools do you use?",
          "a": [
            {
              "type": "text",
              "value": "Figma for the design and the design system. React, Next.js and GSAP for prototypes in code. Cursor to work faster."
            }
          ]
        },
        {
          "q": "Do you design and rebuild design systems?",
          "a": [
            {
              "type": "text",
              "value": "Yes, in Figma and in code, kept in step: see "
            },
            {
              "type": "link",
              "href": "/services/design-systems",
              "text": "design systems"
            },
            {
              "type": "text",
              "value": ". Two write-ups show how: "
            },
            {
              "type": "link",
              "href": "/insights/rebuilding-a-design-system",
              "text": "a design system rebuilt from 55,922 Figma layers to 4,105"
            },
            {
              "type": "text",
              "value": ", and "
            },
            {
              "type": "link",
              "href": "/insights/design-system-for-ai-agents",
              "text": "how to prepare a design system for AI agents"
            },
            {
              "type": "text",
              "value": "."
            }
          ]
        },
        {
          "q": "Do you work remotely, with teams in the US?",
          "a": [
            {
              "type": "text",
              "value": "Yes. I'm based in Poznań, Poland, on Central European Time, and work remotely with teams in the US and Europe: calls booked in your time zone, shared Figma files and your channels. Calls run Monday to Friday until about 6 pm New York time (3 pm in San Francisco). Prices are in US dollars. More on "
            },
            {
              "type": "link",
              "href": "/for/us-companies",
              "text": "working with US teams"
            },
            {
              "type": "text",
              "value": "."
            }
          ]
        }
      ]
    },
    "more": {
      "heading": "More services",
      "links": [
        {
          "href": "/services/web-design",
          "label": "Web design"
        },
        {
          "href": "/services/design-for-agencies",
          "label": "Design for agencies"
        },
        {
          "href": "/services/audit",
          "label": "Website & product audit"
        },
        {
          "href": "/services/product-design-sprint",
          "label": "Product design sprint"
        },
        {
          "href": "/services/fractional-product-designer",
          "label": "Fractional product designer"
        },
        {
          "href": "/services/design-systems",
          "label": "Design systems"
        }
      ]
    },
    "cta": {
      "title": "Have a product to design?",
      "text": "Tell me two things about it and a rough budget. I reply within one working day.",
      "href": "/contact",
      "label": "Start a project"
    }
  },
  "web-design": {
    "slug": "web-design",
    "meta": {
      "title": "Startup website design & Next.js build — melon studio",
      "description": "A marketing site that shows your product, designed and built in Next.js by one person, with a CMS your team can run. From $10,000, 4–8 weeks.",
      "canonical": "https://melon.studio/services/web-design"
    },
    "hero": {
      "title": "Website Design",
      "lead": [
        {
          "type": "text",
          "value": "I design websites with a point of view: art direction, motion and a build that holds up on every screen. Games publishers, a law firm, a Microsoft partner: each site starts from what its visitors came for."
        }
      ],
      "price": [
        {
          "type": "text",
          "value": "From "
        },
        {
          "type": "usd",
          "amount": "10000",
          "display": "$10,000"
        },
        {
          "type": "text",
          "value": " · 4–8 weeks"
        }
      ],
      "ctaHref": "/contact",
      "ctaLabel": "Start a project"
    },
    "included": {
      "heading": "What's included",
      "items": [
        {
          "title": "Art direction",
          "body": [
            {
              "type": "text",
              "value": "A look that belongs to the brand, from the type and the colour to the way the page moves."
            }
          ]
        },
        {
          "title": "Structure",
          "body": [
            {
              "type": "text",
              "value": "Information architecture that gets each visitor to the right page: by product, by situation, by the animal being fed."
            }
          ]
        },
        {
          "title": "Interface and motion",
          "body": [
            {
              "type": "text",
              "value": "Desktop and mobile layouts, the components and the motion between them, designed together."
            }
          ]
        },
        {
          "title": "Build and QA",
          "body": [
            {
              "type": "text",
              "value": "Built by me in Next.js, WordPress or plain HTML, or, for a small site or a landing page, in Framer by partner developers I work with. Then checked against the design."
            }
          ]
        }
      ]
    },
    "fit": null,
    "work": {
      "heading": "Selected work",
      "ctaHref": "/work",
      "ctaLabel": "All work",
      "cases": [
        {
          "href": "/work/huuuge-games",
          "image": "/media/projects/huuuge-games/thumbnail.webp",
          "title": "Huuuge Games",
          "kind": "Games website, 2024"
        },
        {
          "href": "/work/sawicki-legal",
          "image": "/media/projects/sawicki-legal/thumbnail.webp",
          "title": "Sawicki Legal",
          "kind": "Law firm website, 2025"
        },
        {
          "href": "/work/allaces-games",
          "image": "/media/projects/allaces-games/thumbnail.webp",
          "title": "All Aces Games",
          "kind": "Brand and website, 2026"
        }
      ]
    },
    "process": {
      "heading": "How I work",
      "steps": [
        {
          "n": "01",
          "name": "Listen",
          "text": "A short call and a written brief: who visits, what they should do next, what must not break."
        },
        {
          "n": "02",
          "name": "Prototype",
          "text": "The key pages go into a clickable prototype early, motion included, so we judge the real thing, not a picture of it."
        },
        {
          "n": "03",
          "name": "Build together",
          "text": "I work with the developers from day one: reviews, handover and the details checked in the browser."
        },
        {
          "n": "04",
          "name": "Hand over",
          "text": "A site your team can edit, with the components and notes on how they fit together."
        }
      ]
    },
    "faq": {
      "heading": "Questions",
      "items": [
        {
          "q": "How much does a startup website cost?",
          "a": [
            {
              "type": "text",
              "value": "A website designed and built in Next.js starts at "
            },
            {
              "type": "usd",
              "amount": "10000",
              "display": "$10,000"
            },
            {
              "type": "text",
              "value": " and takes 4–8 weeks. After a 20-minute call I send a fixed fee for your scope in writing; it changes only if the scope does. For what other designers and agencies charge, see "
            },
            {
              "type": "link",
              "href": "/insights/how-much-does-a-website-cost",
              "text": "website prices in 2027, with sources"
            },
            {
              "type": "text",
              "value": "."
            }
          ]
        },
        {
          "q": "How long does a website take?",
          "a": [
            {
              "type": "text",
              "value": "4–8 weeks for a website designed and built in Next.js, from "
            },
            {
              "type": "usd",
              "amount": "10000",
              "display": "$10,000"
            },
            {
              "type": "text",
              "value": ". Where in that range depends on the number of pages and how much motion they carry. After the brief I propose stages and dates, and we agree on them before the work starts. I reply to every brief within one working day."
            }
          ]
        },
        {
          "q": "Can you work with our developers?",
          "a": [
            {
              "type": "text",
              "value": "Yes. I design with the build in mind, hand over components and review the site in the browser, checking the build against the design before launch."
            }
          ]
        },
        {
          "q": "Which tools do you use?",
          "a": [
            {
              "type": "text",
              "value": "Figma to design; React, Next.js and GSAP for prototypes in code. I build in Next.js, WordPress or HTML myself; small sites and landing pages in Framer are built by partner developers I work with. Cursor to work faster."
            }
          ]
        },
        {
          "q": "Do you work remotely, with teams in the US?",
          "a": [
            {
              "type": "text",
              "value": "Yes. I'm based in Poznań, Poland, on Central European Time, and work remotely with teams in the US and Europe: calls booked in your time zone, shared Figma files and your channels. Calls run Monday to Friday until about 6 pm New York time (3 pm in San Francisco). Prices are in US dollars."
            }
          ]
        }
      ]
    },
    "more": {
      "heading": "More services",
      "links": [
        {
          "href": "/services/saas-product-design",
          "label": "SaaS & product design"
        },
        {
          "href": "/services/design-for-agencies",
          "label": "Design for agencies"
        },
        {
          "href": "/services/audit",
          "label": "Website & product audit"
        },
        {
          "href": "/services/product-design-sprint",
          "label": "Product design sprint"
        },
        {
          "href": "/services/fractional-product-designer",
          "label": "Fractional product designer"
        },
        {
          "href": "/services/design-systems",
          "label": "Design systems"
        }
      ]
    },
    "cta": {
      "title": "Need a website?",
      "text": "Tell me two things about it and a rough budget. I reply within one working day.",
      "href": "/contact",
      "label": "Start a project"
    }
  },
  "design-for-agencies": {
    "slug": "design-for-agencies",
    "meta": {
      "title": "White-label UX/UI design for agencies — melon studio",
      "description": "UX/UI and web design for agencies, white-label or inside your team. Projects with Assembly, WMC, zu.agency and Brandma.",
      "canonical": "https://melon.studio/services/design-for-agencies"
    },
    "hero": {
      "title": "Design Partner for Agencies",
      "lead": [
        {
          "type": "text",
          "value": "I design for agencies, under your name or inside your team. You keep the client; I bring the product and web design your developers can build. So far with Assembly, WMC, zu.agency and Brandma."
        }
      ],
      "price": [
        {
          "type": "text",
          "value": "At "
        },
        {
          "type": "usd",
          "amount": "650",
          "display": "$650"
        },
        {
          "type": "text",
          "value": " a day · white label"
        }
      ],
      "ctaHref": "/contact",
      "ctaLabel": "Start a project"
    },
    "included": {
      "heading": "What's included",
      "items": [
        {
          "title": "White-label design",
          "body": [
            {
              "type": "text",
              "value": "Work delivered under your agency's name, in your process and in your files."
            }
          ]
        },
        {
          "title": "A seat in your team",
          "body": [
            {
              "type": "text",
              "value": "Your calls, your channels and your deadlines, for as long as the project needs."
            }
          ]
        },
        {
          "title": "Products and websites",
          "body": [
            {
              "type": "text",
              "value": "From a campaign web app to a company site: UX, the interface, motion and design QA."
            }
          ]
        },
        {
          "title": "Your client's brand",
          "body": [
            {
              "type": "text",
              "value": "Design on the identity your client already has, as HiProMine's home page was built on Brandma's."
            }
          ]
        }
      ]
    },
    "fit": null,
    "work": {
      "heading": "Selected work",
      "ctaHref": "/work",
      "ctaLabel": "All work",
      "cases": [
        {
          "href": "/work/mastercard-music",
          "image": "/media/projects/mastercard-music/thumbnail.webp",
          "title": "Mastercard Music",
          "kind": "Product design, 2025"
        },
        {
          "href": "/work/hipromine",
          "image": "/media/projects/hipromine/thumbnail.webp",
          "title": "HiProMine",
          "kind": "Home page design, 2025"
        },
        {
          "href": "/work/onedynamics",
          "image": "/media/projects/onedynamics/thumbnail.webp",
          "title": "oneDynamics",
          "kind": "Company website, 2026"
        }
      ]
    },
    "process": {
      "heading": "How I work",
      "steps": [
        {
          "n": "01",
          "name": "Listen",
          "text": "A short call with your team and a written brief: the client, the scope, what must not break."
        },
        {
          "n": "02",
          "name": "Prototype",
          "text": "Ideas go into a clickable prototype early, ready for you to show the client."
        },
        {
          "n": "03",
          "name": "Build together",
          "text": "I work with your developers from day one: reviews, handover and the details checked in the browser."
        },
        {
          "n": "04",
          "name": "Hand over",
          "text": "Files, components and documentation that let your team take the next phase on without me."
        }
      ]
    },
    "faq": {
      "heading": "Questions",
      "items": [
        {
          "q": "How long does a project take?",
          "a": [
            {
              "type": "text",
              "value": "It follows your plan, at "
            },
            {
              "type": "usd",
              "amount": "650",
              "display": "$650"
            },
            {
              "type": "text",
              "value": " a day. Tell me the dates you have agreed with the client and I will say plainly whether they fit. I reply to every brief within one working day."
            }
          ]
        },
        {
          "q": "How do you price agency work?",
          "a": [
            {
              "type": "text",
              "value": "By the day: "
            },
            {
              "type": "usd",
              "amount": "650",
              "display": "$650"
            },
            {
              "type": "text",
              "value": " a day, white label, under your agency's name. Each project is quoted in days after a short call and the brief, so you can build it into your own estimate."
            }
          ]
        },
        {
          "q": "Can you work with our developers, or the client's?",
          "a": [
            {
              "type": "text",
              "value": "Yes, either. I join reviews, hand over components and check the build against the design before launch."
            }
          ]
        },
        {
          "q": "Which tools do you use?",
          "a": [
            {
              "type": "text",
              "value": "Figma, in your files and your libraries. React, Next.js and GSAP for prototypes in code. I build in Next.js, WordPress or HTML myself, and small sites and landing pages in Framer with partner developers I work with. Cursor to work faster."
            }
          ]
        },
        {
          "q": "Do you work remotely, with teams in the US?",
          "a": [
            {
              "type": "text",
              "value": "Yes. I'm based in Poznań, Poland, on Central European Time, and work remotely with teams in the US and Europe: calls booked in your time zone, shared Figma files and your channels. Calls run Monday to Friday until about 6 pm New York time (3 pm in San Francisco). Prices are in US dollars."
            }
          ]
        }
      ]
    },
    "more": {
      "heading": "More services",
      "links": [
        {
          "href": "/services/saas-product-design",
          "label": "SaaS & product design"
        },
        {
          "href": "/services/web-design",
          "label": "Web design"
        },
        {
          "href": "/services/audit",
          "label": "Website & product audit"
        },
        {
          "href": "/services/product-design-sprint",
          "label": "Product design sprint"
        },
        {
          "href": "/services/fractional-product-designer",
          "label": "Fractional product designer"
        },
        {
          "href": "/services/design-systems",
          "label": "Design systems"
        }
      ]
    },
    "cta": {
      "title": "Need a design partner?",
      "text": "Tell me about the project, the client and a rough budget. I reply within one working day.",
      "href": "/contact",
      "label": "Start a project"
    }
  },
  "audit": {
    "slug": "audit",
    "meta": {
      "title": "UX and website audit, fixed price $3,000 — melon studio",
      "description": "A one-week audit of your SaaS product or website: UX and conversion, WCAG 2.2 AA accessibility, performance. Prioritized report and a call. Fixed $3,000.",
      "canonical": "https://melon.studio/services/audit"
    },
    "hero": {
      "title": "Website & Product Audit",
      "lead": [
        {
          "type": "text",
          "value": "A week-long audit of a site or a product you already have: how fast it is, who it shuts out and where visitors give up. You get the fixes in order of what they are worth, and a call to go through them."
        }
      ],
      "price": [
        {
          "type": "text",
          "value": "Fixed price "
        },
        {
          "type": "usd",
          "amount": "3000",
          "display": "$3,000"
        },
        {
          "type": "text",
          "value": " · About a week · credited to a build"
        }
      ],
      "ctaHref": "/contact",
      "ctaLabel": "Ask for an audit"
    },
    "included": {
      "heading": "What's checked",
      "items": [
        {
          "title": "Performance",
          "body": [
            {
              "type": "text",
              "value": "Load times and Core Web Vitals on a phone and a desktop: what makes the pages slow, and what it takes to fix it."
            }
          ]
        },
        {
          "title": "Accessibility",
          "body": [
            {
              "type": "text",
              "value": "The key pages checked against WCAG 2.2 AA, with tools and by hand: contrast, the keyboard, screen readers and forms."
            }
          ]
        },
        {
          "title": "UX and conversion",
          "body": [
            {
              "type": "text",
              "value": "The paths that matter, from the first visit to the enquiry or the sign-up: where people hesitate and what they cannot find."
            }
          ]
        },
        {
          "title": "Report and call",
          "body": [
            {
              "type": "text",
              "value": "Every finding with its evidence, its impact and a fix, in priority order, then a call to go through it with your team."
            }
          ]
        }
      ]
    },
    "fit": null,
    "work": {
      "heading": "Websites I've designed",
      "ctaHref": "/work",
      "ctaLabel": "All work",
      "cases": [
        {
          "href": "/work/onedynamics",
          "image": "/media/projects/onedynamics/thumbnail.webp",
          "title": "oneDynamics",
          "kind": "Company website, 2026"
        },
        {
          "href": "/work/sawicki-legal",
          "image": "/media/projects/sawicki-legal/thumbnail.webp",
          "title": "Sawicki Legal",
          "kind": "Law firm website, 2025"
        },
        {
          "href": "/work/huuuge-games",
          "image": "/media/projects/huuuge-games/thumbnail.webp",
          "title": "Huuuge Games",
          "kind": "Games website, 2024"
        }
      ]
    },
    "process": {
      "heading": "How it works",
      "steps": [
        {
          "n": "01",
          "name": "Scope",
          "text": "A short call: which site or product, which pages and flows matter most, and what they should do for you."
        },
        {
          "n": "02",
          "name": "Measure",
          "text": "Performance measured, accessibility tested with tools and by hand, the key paths walked through as a visitor would."
        },
        {
          "n": "03",
          "name": "Report",
          "text": "The findings written up with screenshots, each with its impact and a fix, ordered so the quick wins come first."
        },
        {
          "n": "04",
          "name": "Walk through",
          "text": "A call to go through the report with you and your developers, and to agree on what to do first."
        }
      ]
    },
    "faq": {
      "heading": "Questions",
      "items": [
        {
          "q": "How long does an audit take?",
          "a": [
            {
              "type": "text",
              "value": "About a week, at a fixed "
            },
            {
              "type": "usd",
              "amount": "3000",
              "display": "$3,000"
            },
            {
              "type": "text",
              "value": ", from the scope call to the report, for a site of usual size or a product's key flows. If yours needs longer, I say so before we start."
            }
          ]
        },
        {
          "q": "What do I get at the end?",
          "a": [
            {
              "type": "text",
              "value": "A written report: every finding with its evidence, its impact and a suggested fix, in priority order. Then a call to go through it, with your developers if you like."
            }
          ]
        },
        {
          "q": "How is an audit priced?",
          "a": [
            {
              "type": "text",
              "value": "At a fixed price of "
            },
            {
              "type": "usd",
              "amount": "3000",
              "display": "$3,000"
            },
            {
              "type": "text",
              "value": ", agreed before the work starts, and it takes about a week. If you then have me design or build the fixes, the whole fee is credited toward that project."
            }
          ]
        },
        {
          "q": "Which sites and products can you audit?",
          "a": [
            {
              "type": "text",
              "value": "Public websites and web apps, whatever they are built in: WordPress, Webflow, Framer, Next.js or your own stack. For a product behind a login, a test account is enough."
            }
          ]
        },
        {
          "q": "Is it a formal accessibility certification?",
          "a": [
            {
              "type": "text",
              "value": "No. It is an expert review against WCAG 2.2 AA that shows where the pages fall short and how to fix them, not a certificate of conformity."
            }
          ]
        },
        {
          "q": "Can you make the fixes as well?",
          "a": [
            {
              "type": "text",
              "value": "If you want me to. The report is written so your own team can act on it. If you would rather I design or build the fixes, I quote for that after the call, with the audit fee counted towards it."
            }
          ]
        }
      ]
    },
    "more": {
      "heading": "More services",
      "links": [
        {
          "href": "/services/saas-product-design",
          "label": "SaaS & product design"
        },
        {
          "href": "/services/web-design",
          "label": "Web design"
        },
        {
          "href": "/services/design-for-agencies",
          "label": "Design for agencies"
        },
        {
          "href": "/services/product-design-sprint",
          "label": "Product design sprint"
        },
        {
          "href": "/services/fractional-product-designer",
          "label": "Fractional product designer"
        },
        {
          "href": "/services/design-systems",
          "label": "Design systems"
        }
      ]
    },
    "cta": {
      "title": "Want a second look at your site?",
      "text": "Send me the address and what worries you about it. I reply within one working day.",
      "href": "/contact",
      "label": "Ask for an audit"
    }
  },
  "product-design-sprint": {
    "slug": "product-design-sprint",
    "meta": {
      "title": "Product design sprint: fixed price, 2–4 weeks — melon studio",
      "description": "One flow of your SaaS product, from the problem to a tested prototype ready for your developers. A fixed fee in writing, from $8,000 for 2–4 weeks.",
      "canonical": "https://melon.studio/services/product-design-sprint"
    },
    "hero": {
      "title": "Product Design Sprint",
      "lead": [
        {
          "type": "text",
          "value": "One flow of your product, from the problem to a tested prototype your developers can build: the onboarding people drop out of, the dashboard in every demo, the workflow customers complain about. A fixed fee, agreed in writing before the work starts."
        }
      ],
      "price": [
        {
          "type": "text",
          "value": "From "
        },
        {
          "type": "usd",
          "amount": "8000",
          "display": "$8,000"
        },
        {
          "type": "text",
          "value": " · 2–4 weeks"
        }
      ],
      "ctaHref": "/contact",
      "ctaLabel": "Start a sprint"
    },
    "included": {
      "heading": "What you get",
      "items": [
        {
          "title": "Flows",
          "body": [
            {
              "type": "text",
              "value": "Who uses the flow, what they need to get done and where they get stuck, mapped as flows and wireframes before the first screen is drawn, so we agree on the path before we argue about pixels."
            }
          ]
        },
        {
          "title": "Every state",
          "body": [
            {
              "type": "text",
              "value": "The interface for desktop and mobile with every state a real user will meet: empty, loading, error, the first run and the hundredth, the long name that breaks the table."
            }
          ]
        },
        {
          "title": "A prototype",
          "body": [
            {
              "type": "text",
              "value": "A clickable prototype in Figma, or in code when that settles a question faster. I prototype in React, Next.js or HTML myself, so we judge the real thing, not a picture of it."
            }
          ]
        },
        {
          "title": "Handoff",
          "body": [
            {
              "type": "text",
              "value": "A session with your developers, the components and their states documented, and my review of the build in the browser, so what ships is what we agreed on."
            }
          ]
        }
      ]
    },
    "fit": {
      "heading": "Who it is for",
      "rows": [
        {
          "q": "A good fit",
          "a": [
            {
              "type": "text",
              "value": "A product team with developers ready to build and one flow that matters more than the rest right now: for example, a startup with no designer yet, or a SaaS team whose designer is busy elsewhere."
            }
          ]
        },
        {
          "q": "Not a fit",
          "a": [
            {
              "type": "text",
              "value": "A whole product designed in one go, an ideas workshop with no build behind it, or work bought by the hour. A bigger product runs in stages, each with its own fixed fee, or on a "
            },
            {
              "type": "link",
              "href": "/services/fractional-product-designer",
              "text": "monthly plan"
            },
            {
              "type": "text",
              "value": "."
            }
          ]
        }
      ]
    },
    "work": {
      "heading": "Product work",
      "ctaHref": "/work",
      "ctaLabel": "All work",
      "cases": [
        {
          "href": "/work/mastercard-music",
          "image": "/media/projects/mastercard-music/thumbnail.webp",
          "title": "Mastercard Music",
          "kind": "Product design, 2025"
        },
        {
          "href": "/work/ipg-interact",
          "image": "/media/projects/ipg-interact/thumbnail.webp",
          "title": "Interact",
          "kind": "Redesign concept, 2025"
        }
      ]
    },
    "process": {
      "heading": "How a sprint runs",
      "steps": [
        {
          "n": "01",
          "name": "Scope and fee",
          "text": "A 20-minute call and a written brief: the flow, who it is for, what done looks like. Then a fixed fee in writing, paid half at the start and half at launch."
        },
        {
          "n": "02",
          "name": "Flows first",
          "text": "The path through the flow, step by step, agreed with you and a developer before any screen is polished. Most wrong turns are cheaper here, as in this SaaS navigation redesign."
        },
        {
          "n": "03",
          "name": "Prototype early",
          "text": "The key screens go into a clickable prototype early, often in code, so every decision after that rests on something you can use."
        },
        {
          "n": "04",
          "name": "Hand over",
          "text": "Every state designed, the prototype, the handoff with your developers. If you want to keep going, the work moves into a monthly plan without a new brief."
        }
      ]
    },
    "faq": {
      "heading": "Questions",
      "items": [
        {
          "q": "How much does a product design sprint cost?",
          "a": [
            {
              "type": "text",
              "value": "A product sprint starts at "
            },
            {
              "type": "usd",
              "amount": "8000",
              "display": "$8,000"
            },
            {
              "type": "text",
              "value": " for one flow over 2–4 weeks. After a 20-minute call I send a fixed fee for your scope in writing; it changes only if the scope does. If you started with an "
            },
            {
              "type": "link",
              "href": "/services/audit",
              "text": "audit"
            },
            {
              "type": "text",
              "value": ", its whole "
            },
            {
              "type": "usd",
              "amount": "3000",
              "display": "$3,000"
            },
            {
              "type": "text",
              "value": " fee comes off the sprint's invoice when the sprint follows within two months. All prices are on "
            },
            {
              "type": "text",
              "value": "the pricing page"
            },
            {
              "type": "text",
              "value": "."
            }
          ]
        },
        {
          "q": "Is this a Google Ventures-style design sprint?",
          "a": [
            {
              "type": "text",
              "value": "No. That kind of sprint is a five-day workshop that ends in a tested idea. Mine is design delivery: over 2–4 weeks one flow goes from the problem to a finished interface and a prototype your developers can build from. It suits a team that already knows what it is building and needs it designed well."
            }
          ]
        },
        {
          "q": "How long does a sprint take?",
          "a": [
            {
              "type": "text",
              "value": "A sprint takes 2–4 weeks and starts at "
            },
            {
              "type": "usd",
              "amount": "8000",
              "display": "$8,000"
            },
            {
              "type": "text",
              "value": ", depending on the size of the flow. For a bigger scope I propose stages and dates after the brief, and we agree on them before the work starts."
            }
          ]
        },
        {
          "q": "What do you need from us?",
          "a": [
            {
              "type": "text",
              "value": "Someone who can decide, access to the product (a test account is enough), and what you already know about your users: support tickets, analytics, notes from sales calls. A developer at the reviews saves a lot of back and forth at the handoff."
            }
          ]
        },
        {
          "q": "Can the prototype be built in our stack?",
          "a": [
            {
              "type": "text",
              "value": "Often, yes. I prototype in React, Next.js or HTML, so the handover speaks your team's language. If you want me to ship production pages and components in your repository after the sprint, that is what the Design & build "
            },
            {
              "type": "link",
              "href": "/services/fractional-product-designer",
              "text": "monthly plan"
            },
            {
              "type": "text",
              "value": " is for. How far building with AI agents goes, and where it stops, is in "
            },
            {
              "type": "link",
              "href": "/insights/can-you-vibe-code-a-real-app",
              "text": "this write-up"
            },
            {
              "type": "text",
              "value": "."
            }
          ]
        },
        {
          "q": "What if the scope grows during the sprint?",
          "a": [
            {
              "type": "text",
              "value": "The scope is agreed in writing first. If something new comes up on the way, I tell you what it adds in time and money before doing it, and you decide: add it, swap it for something else, or leave it for later or a monthly plan."
            }
          ]
        }
      ]
    },
    "more": {
      "heading": "More services",
      "links": [
        {
          "href": "/services/saas-product-design",
          "label": "SaaS & product design"
        },
        {
          "href": "/services/web-design",
          "label": "Web design"
        },
        {
          "href": "/services/design-for-agencies",
          "label": "Design for agencies"
        },
        {
          "href": "/services/audit",
          "label": "Website & product audit"
        },
        {
          "href": "/services/fractional-product-designer",
          "label": "Fractional product designer"
        },
        {
          "href": "/services/design-systems",
          "label": "Design systems"
        }
      ]
    },
    "cta": {
      "title": "Have a flow that needs work?",
      "text": "Tell me which flow, what goes wrong in it and a rough budget. I reply within one working day.",
      "href": "/contact",
      "label": "Start a sprint"
    }
  },
  "fractional-product-designer": {
    "slug": "fractional-product-designer",
    "meta": {
      "title": "Fractional product designer who codes — melon studio",
      "description": "A senior product designer and design engineer on reserved days: 6, 10 or 14 a month, from $3,200. Figma and Next.js code. Stop with a month",
      "canonical": "https://melon.studio/services/fractional-product-designer"
    },
    "hero": {
      "title": "Fractional Product Designer",
      "lead": [
        {
          "type": "text",
          "value": "A senior product designer who also codes, on your team for a set number of days every month, before you hire a full-time designer or instead of one. Product flows, the design system, new pages and prototypes in code, from "
        },
        {
          "type": "usd",
          "amount": "3200",
          "display": "$3,200"
        },
        {
          "type": "text",
          "value": " a month."
        }
      ],
      "price": [
        {
          "type": "text",
          "value": "From "
        },
        {
          "type": "usd",
          "amount": "3200",
          "display": "$3,200"
        },
        {
          "type": "text",
          "value": " a month · 6, 10 or 14 days a month"
        }
      ],
      "ctaHref": "/contact",
      "ctaLabel": "Book a plan"
    },
    "included": {
      "heading": "The plans",
      "items": [
        {
          "title": "Care",
          "body": [
            {
              "type": "text",
              "value": "6 days a month, about a day and a half a week, for "
            },
            {
              "type": "usd",
              "amount": "3200",
              "display": "$3,200"
            },
            {
              "type": "text",
              "value": " a month. For the months after a launch, when the product or the site has to keep moving and a hire is not yet worth it. One request at a time and a weekly call."
            }
          ]
        },
        {
          "title": "Partner",
          "body": [
            {
              "type": "text",
              "value": "10 days a month, a little over two days a week, for "
            },
            {
              "type": "usd",
              "amount": "4900",
              "display": "$4,900"
            },
            {
              "type": "text",
              "value": " a month. For a product team with a steady flow of design work. One request at a time, a weekly call and a demo after each sprint, and up to two unused days roll over."
            }
          ]
        },
        {
          "title": "Design & build",
          "body": [
            {
              "type": "text",
              "value": "14 days a month, a little over three days a week, for "
            },
            {
              "type": "usd",
              "amount": "6500",
              "display": "$6,500"
            },
            {
              "type": "text",
              "value": " a month. Design that also ships: Next.js pages and components in your repository. Two requests at a time, two calls a week, and up to two unused days roll over."
            }
          ]
        },
        {
          "title": "In every plan",
          "body": [
            {
              "type": "text",
              "value": "Sprints of one or two weeks, your choice, with a report or a demo at the end of each. The work runs in Figma, Jira, Slack and Google Meet, with my time tracked in Toggl. Billing at the start of each month, and a month's notice to stop."
            }
          ]
        }
      ]
    },
    "fit": {
      "heading": "Who it is for",
      "rows": [
        {
          "q": "A good fit",
          "a": [
            {
              "type": "text",
              "value": "A startup after a round with a product that changes every week and no designer yet, or one designer with too much on the plate. Also a team between hires that needs the design work to keep moving meanwhile."
            }
          ]
        },
        {
          "q": "Not a fit",
          "a": [
            {
              "type": "text",
              "value": "Unlimited requests for a flat fee, or a designer at every meeting of every day. If you need someone full time from the start, hire one; a plan can carry the work until that person is in."
            }
          ]
        }
      ]
    },
    "work": {
      "heading": "Selected work",
      "ctaHref": "/work",
      "ctaLabel": "All work",
      "cases": [
        {
          "href": "/work/mastercard-music",
          "image": "/media/projects/mastercard-music/thumbnail.webp",
          "title": "Mastercard Music",
          "kind": "Product design, 2025"
        },
        {
          "href": "/work/ipg-interact",
          "image": "/media/projects/ipg-interact/thumbnail.webp",
          "title": "Interact",
          "kind": "Redesign concept, 2025"
        },
        {
          "href": "/work/allaces-games",
          "image": "/media/projects/allaces-games/thumbnail.webp",
          "title": "All Aces Games",
          "kind": "Brand and website, 2026"
        }
      ]
    },
    "process": {
      "heading": "How a month works",
      "steps": [
        {
          "n": "01",
          "name": "Pick the plan",
          "text": "A 20-minute call about what is on your list and how fast it has to move. I tell you which plan fits, and you can start with the smallest."
        },
        {
          "n": "02",
          "name": "Days, not hours",
          "text": "Your days are reserved in my calendar. You always know what a month buys: 6, 10 or 14 days, never an open-ended \"as much as you ask\"."
        },
        {
          "n": "03",
          "name": "One request at a time",
          "text": "Two on Design & build. You set the order of the requests; I take the next one when the last is done, and you get a report or a demo at the end of each sprint."
        },
        {
          "n": "04",
          "name": "Calls and reviews",
          "text": "A weekly call on Care and Partner, two a week on Design & build, booked in your time zone, with reviews in Figma or the browser between them. Sprints run one or two weeks, as you prefer."
        }
      ]
    },
    "faq": {
      "heading": "Questions",
      "items": [
        {
          "q": "What is a fractional product designer?",
          "a": [
            {
              "type": "text",
              "value": "A senior product designer you have for part of each month instead of full time. With me that means reserved days, 6, 10 or 14 a month, spent on your product, in your tools and your channels, without a hire. If you need the front end built too, that role is often called a fractional design engineer. My Design & build plan covers it, with Next.js pages and components in your repository. "
            },
            {
              "type": "link",
              "href": "/insights/fractional-product-designer",
              "text": "The guide to fractional design"
            },
            {
              "type": "text",
              "value": " compares the roles."
            }
          ]
        },
        {
          "q": "How much does a fractional product designer cost?",
          "a": [
            {
              "type": "usd",
              "amount": "3200",
              "display": "$3,200"
            },
            {
              "type": "text",
              "value": " a month for 6 days, "
            },
            {
              "type": "usd",
              "amount": "4900",
              "display": "$4,900"
            },
            {
              "type": "text",
              "value": " for 10 days and "
            },
            {
              "type": "usd",
              "amount": "6500",
              "display": "$6,500"
            },
            {
              "type": "text",
              "value": " for 14 days, paid at the start of each month. The prices are net, in "
            },
            {
              "type": "cur",
              "text": "US dollars"
            },
            {
              "type": "text",
              "value": ", and you can stop with a month's notice. All plans are on "
            },
            {
              "type": "text",
              "value": "the pricing page"
            },
            {
              "type": "text",
              "value": "."
            }
          ]
        },
        {
          "q": "How is this different from a design subscription?",
          "a": [
            {
              "type": "text",
              "value": "Many design subscriptions promise unlimited requests for a flat fee. I reserve days instead, so you know what a month buys, and you work with the designer who does the work, not a queue. The days go where you need them: product flows, the "
            },
            {
              "type": "link",
              "href": "/services/design-systems",
              "text": "design system"
            },
            {
              "type": "text",
              "value": " (see "
            },
            {
              "type": "link",
              "href": "/insights/rebuilding-a-design-system",
              "text": "how I rebuilt one"
            },
            {
              "type": "text",
              "value": "), new pages, a prototype in code."
            }
          ]
        },
        {
          "q": "Can you work in our Slack and our Figma?",
          "a": [
            {
              "type": "text",
              "value": "Yes. The work runs through shared Figma files and your channels, and calls are booked in your time zone, Monday to Friday until about 6 pm New York time (3 pm in San Francisco)."
            }
          ]
        },
        {
          "q": "What happens to days we don't use?",
          "a": [
            {
              "type": "text",
              "value": "On Care they do not roll over. On Partner and Design & build, up to two unused days move to the next month. That keeps the days reserved for you without a backlog of owed time building up."
            }
          ]
        },
        {
          "q": "Can we start with a project and then switch to a plan?",
          "a": [
            {
              "type": "text",
              "value": "Yes. A "
            },
            {
              "type": "link",
              "href": "/services/product-design-sprint",
              "text": "product design sprint"
            },
            {
              "type": "text",
              "value": " or a website moves into a plan without a new brief, so the work keeps going after the launch."
            }
          ]
        }
      ]
    },
    "more": {
      "heading": "More services",
      "links": [
        {
          "href": "/services/saas-product-design",
          "label": "SaaS & product design"
        },
        {
          "href": "/services/web-design",
          "label": "Web design"
        },
        {
          "href": "/services/design-for-agencies",
          "label": "Design for agencies"
        },
        {
          "href": "/services/audit",
          "label": "Website & product audit"
        },
        {
          "href": "/services/product-design-sprint",
          "label": "Product design sprint"
        },
        {
          "href": "/services/design-systems",
          "label": "Design systems"
        }
      ]
    },
    "cta": {
      "title": "Need a designer, but not a hire?",
      "text": "Tell me what is on your list and roughly how fast it has to move. I reply within one working day.",
      "href": "/contact",
      "label": "Book a plan"
    }
  },
  "design-systems": {
    "slug": "design-systems",
    "meta": {
      "title": "Design systems for SaaS: Figma, tokens, code — melon studio",
      "description": "Design systems in Figma and code, ready for AI agents. Audit $3,000, rebuild from $8,000, new system from $14,000. Proof: 55,922 Figma layers to 4,105.",
      "canonical": "https://melon.studio/services/design-systems"
    },
    "hero": {
      "title": "Design Systems",
      "lead": [
        {
          "type": "text",
          "value": "I build and rebuild design systems for SaaS products: tokens, components and documentation in Figma and in code, kept in step, with rules your designers, developers and AI coding agents can follow. An audit of the system you have, a rebuild of it, or a new one."
        }
      ],
      "price": [],
      "ctaHref": "/contact",
      "ctaLabel": "Talk about your system"
    },
    "included": {
      "heading": "What I build",
      "items": [
        {
          "title": "Measure",
          "body": [
            {
              "type": "text",
              "value": "The system you have, counted with one script: layers, variants, nesting, how much of it is bound to tokens. Without a baseline, \"simpler\" is only an opinion."
            }
          ]
        },
        {
          "title": "Tokens",
          "body": [
            {
              "type": "text",
              "value": "Every color, spacing, radius and size bound to a token, a small set of text styles, and no token for a one-off: a value used once is a question for that screen."
            }
          ]
        },
        {
          "title": "Components",
          "body": [
            {
              "type": "text",
              "value": "Components in Figma and in code built to the same rules: at most three variant properties, everything else a switch, a text or a swap, and an audit script that fails any component that breaks them."
            }
          ]
        },
        {
          "title": "Agent-ready",
          "body": [
            {
              "type": "text",
              "value": "A schema for each component, a short rules file and a validator, so an AI coding agent builds screens from the system instead of guessing. What that takes is in "
            },
            {
              "type": "link",
              "href": "/insights/design-system-for-ai-agents",
              "text": "this write-up"
            },
            {
              "type": "text",
              "value": "."
            }
          ]
        }
      ]
    },
    "fit": {
      "heading": "Who it is for",
      "rows": [
        {
          "q": "A good fit",
          "a": [
            {
              "type": "text",
              "value": "A product with a few years of screens behind it and a library that grew one reasonable request at a time. Or a younger product about to add designers, developers or coding agents who all need the same parts."
            }
          ]
        },
        {
          "q": "Not a fit",
          "a": [
            {
              "type": "text",
              "value": "A single marketing site, or a team that wants a downloaded kit renamed. A system pays back when several people, or agents, build with it every week."
            }
          ]
        }
      ]
    },
    "work": {
      "heading": "Product work",
      "ctaHref": "/work",
      "ctaLabel": "All work",
      "cases": [
        {
          "href": "/work/ipg-interact",
          "image": "/media/projects/ipg-interact/thumbnail.webp",
          "title": "Interact",
          "kind": "Redesign concept, 2025"
        },
        {
          "href": "/work/mastercard-music",
          "image": "/media/projects/mastercard-music/thumbnail.webp",
          "title": "Mastercard Music",
          "kind": "Product design, 2025"
        }
      ]
    },
    "process": {
      "heading": "How a rebuild runs",
      "steps": [
        {
          "n": "01",
          "name": "Baseline",
          "text": "One measuring script, written before the build starts and run on the old file and the new, so the result is a number, not a feeling."
        },
        {
          "n": "02",
          "name": "Rules",
          "text": "The rules every component has to meet, agreed up front, and checked by a script rather than by a reviewer's patience."
        },
        {
          "n": "03",
          "name": "Build and test",
          "text": "The components built to those rules, then real screens rebuilt from the library alone. Every gap they expose goes back into the system."
        },
        {
          "n": "04",
          "name": "Hand over",
          "text": "Documentation, the rules file and the audit your team keeps running. Keeping the system going afterwards fits a monthly plan."
        }
      ]
    },
    "faq": {
      "heading": "Questions",
      "items": [
        {
          "q": "How much does a design system cost?",
          "a": [
            {
              "type": "text",
              "value": "A design system audit is a fixed "
            },
            {
              "type": "usd",
              "amount": "3000",
              "display": "$3,000"
            },
            {
              "type": "text",
              "value": " and takes about a week. A rebuild of the Figma library and tokens you have starts at "
            },
            {
              "type": "usd",
              "amount": "8000",
              "display": "$8,000"
            },
            {
              "type": "text",
              "value": " for 2–4 weeks, and a new system from scratch at "
            },
            {
              "type": "usd",
              "amount": "14000",
              "display": "$14,000"
            },
            {
              "type": "text",
              "value": " for 4–6 weeks. After a 20-minute call I send a fixed fee for your scope in writing; keeping the system going afterwards fits a monthly plan, from "
            },
            {
              "type": "usd",
              "amount": "3200",
              "display": "$3,200"
            },
            {
              "type": "text",
              "value": " a month."
            }
          ]
        },
        {
          "q": "What did your last rebuild change?",
          "a": [
            {
              "type": "text",
              "value": "In autumn 2026 I replaced a product's Figma library, Splash, with a new one, Omni 2.0. Across the 38 components both have, 55,922 layers became 4,105, 93% fewer, and the date pickers went from 17,417 layers to 360. Six components got bigger, on purpose. The numbers, how I measured them and what they don't say are in "
            },
            {
              "type": "link",
              "href": "/insights/rebuilding-a-design-system",
              "text": "the write-up"
            },
            {
              "type": "text",
              "value": "."
            }
          ]
        },
        {
          "q": "Figma only, or code too?",
          "a": [
            {
              "type": "text",
              "value": "Both, kept in step. In that rebuild every component also existed in code as a web component, with React and Angular wrappers generated from the same source. I benchmarked the structure against the shadcn/ui Figma kit, and I build in React, Next.js and Tailwind CSS myself."
            }
          ]
        },
        {
          "q": "How do AI coding agents use a design system?",
          "a": [
            {
              "type": "text",
              "value": "They read what you give them and guess the rest. So each component gets a schema with its allowed values and its job, the tokens an agent may use come with their roles, and a validator tells the agent what it got wrong. What worked and what didn't is in "
            },
            {
              "type": "link",
              "href": "/insights/design-system-for-ai-agents",
              "text": "this post"
            },
            {
              "type": "text",
              "value": "."
            }
          ]
        },
        {
          "q": "Do we need a design system at seed stage?",
          "a": [
            {
              "type": "text",
              "value": "Not a big one. Early on, a small set of tokens and the components you actually use, built to clear rules, saves more than a full library nobody keeps up. It is easier to grow a simple system than to untangle a heavy one later."
            }
          ]
        },
        {
          "q": "What does a design system audit cover?",
          "a": [
            {
              "type": "text",
              "value": "For a fixed "
            },
            {
              "type": "usd",
              "amount": "3000",
              "display": "$3,000"
            },
            {
              "type": "text",
              "value": " and about a week, I measure the system you have: which components carry most of the weight, how deep they nest and how much is bound to tokens. You get the findings in order of what they are worth, and a call to go through them."
            }
          ]
        }
      ]
    },
    "more": {
      "heading": "More services",
      "links": [
        {
          "href": "/services/saas-product-design",
          "label": "SaaS & product design"
        },
        {
          "href": "/services/web-design",
          "label": "Web design"
        },
        {
          "href": "/services/design-for-agencies",
          "label": "Design for agencies"
        },
        {
          "href": "/services/audit",
          "label": "Website & product audit"
        },
        {
          "href": "/services/product-design-sprint",
          "label": "Product design sprint"
        },
        {
          "href": "/services/fractional-product-designer",
          "label": "Fractional product designer"
        }
      ]
    },
    "cta": {
      "title": "Has your library grown its own 17,000-layer date picker?",
      "text": "Tell me what the system covers and what hurts. I reply within one working day.",
      "href": "/contact",
      "label": "Talk about your system"
    }
  }
};

export function getServiceDetail(slug: ServiceDetailSlug): ServiceDetailData {
  return SERVICE_DETAILS[slug];
}
