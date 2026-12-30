/**
 * Complete verbatim article detail data for all 13 Insights articles.
 * Extracted from reference-evidence/03-DOM/raw/insights-*-rendered.html (11 articles)
 * and live https://melon.studio/insights/* captures (2 articles).
 * Shared listing metadata (topics, dateTime, dateLabel, readTime, category) is reused
 * from src/data/pages/insights/insights-index-data.ts to keep a single source of truth.
 */

import { ALL_INSIGHTS_ARTICLES, type InsightIndexArticle } from "./insights-index-data";

export interface ArticleTheme {
  bg: string;
  fg: string;
  bBg: string;
  bFg: string;
}

export interface ArticleSeo {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
}

export interface ArticleHeroImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ArticleServiceLink {
  slug: string;
  name: string;
}

export interface ArticleDate {
  dateTime: string;
  label: string;
}

export type ArticleBodyBlock =
  | { type: "h"; text: string }
  | { type: "p"; text: string }
  | { type: "q"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "code"; text: string; file: string }
  | {
      type: "table";
      caption: string;
      columns: string[];
      rows: string[][];
    }
  | {
      type: "loop";
      title: string;
      steps: { name: string; who: string; text: string }[];
      caption: string;
    }
  | {
      type: "fig";
      src: string;
      alt: string;
      width: number;
      height: number;
      cap?: string;
    };

export interface InsightArticleDetail {
  slug: string;
  seo: ArticleSeo;
  theme: ArticleTheme;
  endRuled: boolean;
  title: string;
  excerpt: string;
  author: string;
  updated?: ArticleDate;
  heroImage: ArticleHeroImage;
  service: ArticleServiceLink | null;
  nextSlug: string | null;
  body: ArticleBodyBlock[];
}

export const INSIGHT_ARTICLE_DETAILS: Record<string, InsightArticleDetail> = {
  "fractional-product-designer": {
    "slug": "fractional-product-designer",
    "seo": {
      "title": "Fractional product designer: what it costs — melon studio",
      "description": "Fractional product designer rates from public benchmarks and listings, what a month of the work looks like, and when to pick a project or a hire instead.",
      "canonical": "https://melon.studio/insights/fractional-product-designer",
      "ogImage": "https://melon.studio/insights/fractional-product-designer/og.jpg"
    },
    "theme": {
      "bg": "oklch(10.6% 0.0434 29.23)",
      "fg": "oklch(100% 0 0)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": false,
    "title": "Fractional product designer: what it costs and when it works",
    "excerpt": "What a fractional product designer costs, from public rate benchmarks and marketplace listings, what a month of the work looks like in a two-year engagement, and when a project or a full-time hire is the better buy.",
    "author": "Piotr Brzeziński",
    "updated": {
      "dateTime": "2026-12-26",
      "label": "26 Dec 2026"
    },
    "heroImage": {
      "src": "/media/posts/fractional-product-designer/image/src.webp",
      "alt": "A round white plaster wheel on a worn wooden board, one wedge cut out and lifted onto a small brass stand, on red, beside \"What a fractional designer costs\"",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "fractional-product-designer",
      "name": "Fractional Product Designer"
    },
    "nextSlug": "how-much-does-a-ux-audit-cost",
    "body": [
      {
        "type": "p",
        "text": "A fractional product designer is a senior designer who works on your product for part of every month, on a retainer, instead of joining full time or being hired per project. Go Fractional's benchmarks put the average at $132–153 an hour, which comes to about $7,300–8,500 a month for 14 hours a week. Single listings on Contra and Dribbble in December 2026 ask from about $2,000 a month for 20 hours. My plans are $3,200 a month for 6 days, $4,900 for 10 days and $6,500 for 14 days."
      },
      {
        "type": "p",
        "text": "I checked every figure below on its page on December 15, 2026, and the Studiosak row on December 26, when I added the part on design engineers. The benchmark rows come from Go Fractional, a fractional talent marketplace that builds its rates from the job posts and candidate profiles of the last 90 days, so expect them to have moved a little by the time you read this. The other rows are single listings on Contra and Dribbble, and the prices on Konigi's and Studiosak's own sites: what each of them asks, not a market average."
      },
      {
        "type": "h",
        "text": "What does a fractional product designer cost?"
      },
      {
        "type": "table",
        "caption": "Fractional product designer rates (USD, checked December 2026)",
        "columns": [
          "Who",
          "Price",
          "Time",
          "Source"
        ],
        "rows": [
          [
            "Benchmark, fractional product designer",
            "$132 an hour on average; $6,400–8,600 a month",
            "About 14 hours a week",
            "[Go Fractional](https://www.gofractional.com/insights/rates/product-designer)"
          ],
          [
            "Benchmark, senior product designer",
            "$142 an hour on average; $6,100–9,800 a month",
            "About 14 hours a week",
            "[Go Fractional](https://www.gofractional.com/insights/rates/senior-product-designer)"
          ],
          [
            "Benchmark, senior product designer in the US",
            "$153 an hour on average; $7,000–9,800 a month",
            "About 14 hours a week",
            "[Go Fractional](https://www.gofractional.com/insights/rates/senior-product-designer/united-states)"
          ],
          [
            "Individual designer, three tiers",
            "$2,000–2,500, $4,000–5,000 or $6,000–7,500 a month",
            "20, 40 or 60 hours a month",
            "[Contra](https://contra.com/s/7Fbss2cr-fractional-product-designer)"
          ],
          [
            "Individual designer with a small production team",
            "From $3,000 a month",
            "50–70 hours a month",
            "[Contra](https://contra.com/s/rUkQ7EeA-fractional-product-designer)"
          ],
          [
            "Monthly retainer",
            "$3,000 a month",
            "About 40 hours a month",
            "[Dribbble](https://dribbble.com/services/95646-Design-Partnership-40-hours-month)"
          ],
          [
            "Fractional design partner for startups",
            "$10,000",
            "One month",
            "[Dribbble](https://dribbble.com/services/175628-Fractional-design-product-management)"
          ],
          [
            "Solo designer who also writes the front-end code",
            "$14,000 a month, three-month minimum",
            "Two or three days a week",
            "[Konigi](https://konigi.com/answers/fractional-design-build/)"
          ],
          [
            "Fractional design engineer",
            "$6,000 or $10,000 a month",
            "One or two days a week",
            "[Studiosak](https://studiosak.co/fractional-design-engineer)"
          ],
          [
            "My Care plan",
            "$3,200 a month",
            "6 days a month, about a day and a half a week",
            "[The plans](/services/fractional-product-designer)"
          ],
          [
            "My Partner plan",
            "$4,900 a month",
            "10 days a month, a little over two days a week",
            "[The plans](/services/fractional-product-designer)"
          ],
          [
            "My Design & build plan, with Next.js code",
            "$6,500 a month",
            "14 days a month, a little over three days a week",
            "[The plans](/services/fractional-product-designer)"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Go Fractional's monthly figures are its hourly rates times 14 hours a week times four weeks, which is about 56 hours a month. Its own page says the 14 hours are the typical scope across all fractional roles, because there isn't yet enough data for product designers alone, and the plain product designer figure rests on 9 job posts and 46 profiles. Read the benchmark rows as a rough guide."
      },
      {
        "type": "h",
        "text": "Hours, days or \"unlimited\"?"
      },
      {
        "type": "p",
        "text": "Fractional and monthly design work is sold in three different units, and the unit matters more than the headline price."
      },
      {
        "type": "ul",
        "items": [
          "Hours. The most common unit in the listings, and the easiest to compare.",
          "Days. What I sell, and what Konigi sells as two or three days a week. You know in advance which days are yours.",
          "A flat fee for a stream of requests. Some monthly design services, none of them in the table above, promise unlimited requests in a queue. That works for marketing assets. A product needs someone who knows why the last decision was made, and a queue doesn't keep that."
        ]
      },
      {
        "type": "h",
        "text": "What is a fractional design engineer?"
      },
      {
        "type": "p",
        "text": "A fractional design engineer is one person who designs a feature and builds its front end in your codebase, for part of every month. A fractional product designer usually hands over a Figma file, and your developers build from it. If you have designs waiting for someone to build them, or no front-end developer to spare, the second role is the one to look for. The names overlap in practice, so ask what you will receive at the end of a sprint: a file, or code you can merge."
      },
      {
        "type": "table",
        "caption": "Which role fits, by what you need",
        "columns": [
          "Role",
          "What you get",
          "Best when"
        ],
        "rows": [
          [
            "Fractional product designer",
            "Flows, screens and a design system in Figma, part of every month",
            "You have developers with time to build"
          ],
          [
            "Fractional design engineer",
            "The design and its front-end code, part of every month",
            "Designs wait for a developer, or details get lost in handoff"
          ],
          [
            "Freelancer on a project",
            "One defined result for one fee",
            "The scope is clear and has an end"
          ],
          [
            "Design agency",
            "A team with several skills and a project manager",
            "The project is big and needs many people at once"
          ],
          [
            "Full-time designer",
            "One person on your product every day",
            "The design work fills every week"
          ]
        ]
      },
      {
        "type": "p",
        "text": "I do both. The plan for the second role is Design & build, 14 days a month for $6,500, with Next.js pages and components in your repository. The [fractional designer page](/services/fractional-product-designer) lists what is in each plan."
      },
      {
        "type": "h",
        "text": "What a month looks like: two years with a large logistics company"
      },
      {
        "type": "p",
        "text": "It was never called fractional, but my longest client engagement has worked like one for two years now, for a large logistics company. It isn't one of the plans on my price list. It is the best picture I have of what this kind of work looks like once it has run for a while."
      },
      {
        "type": "table",
        "caption": "My longest engagement, as of December 2026",
        "columns": [
          "Engagement",
          "What it looks like"
        ],
        "rows": [
          [
            "Length",
            "Two years, and still running"
          ],
          [
            "What I've delivered",
            "A design system, a complete mobile app and an online shop, in Figma and partly in code"
          ],
          [
            "Screens",
            "More than 300, with more being added"
          ],
          [
            "Meetings",
            "Three or four a week, about two of them sync calls"
          ],
          [
            "Handoff",
            "I hand the work to the developers myself, in Figma and often with documentation, and I often code the frontend myself"
          ],
          [
            "Tools",
            "Figma, Jira, Slack, Google Meet, and Toggl for time tracking"
          ],
          [
            "Reporting",
            "Per sprint, weekly or every two weeks, whichever the client prefers"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Nobody sits between me and the client. I hear the reasons for a change from the people who own the product, and then I take the work to the developers myself."
      },
      {
        "type": "p",
        "text": "My monthly plans run the same way. We work in sprints of one or two weeks, whichever you choose, with a report or a demo at the end of each, in Figma, Jira, Slack and Google Meet, and I track my time in Toggl. Care and Partner come with a weekly call, Partner with a demo after each sprint, and Design & build with two calls a week."
      },
      {
        "type": "p",
        "text": "I'm available from 9:00 to midnight Polish time, Monday to Friday. That covers a full New York workday, so calls are booked in your time zone."
      },
      {
        "type": "h",
        "text": "Is a fractional product designer a fit?"
      },
      {
        "type": "p",
        "text": "It probably is if most of these are true:"
      },
      {
        "type": "ul",
        "items": [
          "You have a live product or site, and the work is improving it and adding features to it.",
          "The design work comes in a steady stream, but not enough of it to fill a full-time week.",
          "Your budget doesn't stretch to a full-time senior designer, or not yet.",
          "Someone on your side can set priorities and make product decisions every week or two.",
          "You have developers who can build what gets designed, or you want the designer to code part of the frontend.",
          "You are between design hires, or your one designer has too much on the plate."
        ]
      },
      {
        "type": "h",
        "text": "When a fractional designer is the wrong choice"
      },
      {
        "type": "p",
        "text": "I think a fractional designer is best for a company without a big design budget that wants to improve a site or an app and keep adding features to it. It is the wrong format for a big redesign or a rebrand. Those need several weeks of focused work in a row before a launch date. Buy them as a project with a fixed scope and a fixed fee, then move to a monthly plan once they are live. The campaign web app I designed for [Mastercard Music](/work/mastercard-music), with Assembly, was a project with its own launch date. My project prices, including the product sprint, are on [the services page](/services)."
      },
      {
        "type": "p",
        "text": "Hire full time instead when the design work fills every week and will keep filling it, or when you need a designer in every meeting of every day. A full-time hire is a different budget, though. The median product designer in the United States earns $170,000 a year in total compensation, base pay plus stock and bonus, according to Levels.fyi, and Indeed puts the average salary in its job postings at $149,407. On top of pay, benefits made up 30% of what US private employers spent on compensation per hour worked in June 2026, according to the Bureau of Labor Statistics. If you need someone full time from the start, hire one; a fractional designer can carry the work until that person is in."
      },
      {
        "type": "h",
        "text": "How many hours does a fractional product designer work?"
      },
      {
        "type": "p",
        "text": "It depends on the plan. Go Fractional's benchmark uses about 14 hours a week, which is roughly 1.8 days. The listings above range from 20 to 70 hours a month, and Konigi sells two or three days a week. Mine are 6, 10 or 14 days a month, from about a day and a half a week."
      },
      {
        "type": "h",
        "text": "Can a fractional designer work with our developers?"
      },
      {
        "type": "p",
        "text": "Ask before you sign, because engagements differ here. Some fractional designers stop at the Figma file; others, like Konigi, sell design and front-end code together. I hand designs to developers myself, in Figma and often with documentation, and I often code the frontend myself."
      },
      {
        "type": "p",
        "text": "Outside that logistics engagement, I also build whole products myself: Kotlin Multiplatform mobile apps, SaaS products, shops, and sites on WordPress and Sanity. [One of those builds has its own write-up](/insights/can-you-vibe-code-a-real-app). So I'm at ease working with developers, in their tools and their code."
      },
      {
        "type": "h",
        "text": "How do I know where the time goes?"
      },
      {
        "type": "p",
        "text": "I track my time in Toggl and report per sprint, weekly or every two weeks, whichever suits your team. The work itself lives in your Figma files, your Jira and your Slack, so you can see it as it happens."
      },
      {
        "type": "h",
        "text": "Can we start with a project and then switch to a monthly plan?"
      },
      {
        "type": "p",
        "text": "Yes, and for a redesign that is the order I'd suggest. A project or a product sprint gets the big change done, and a monthly plan keeps it moving after the launch without a new brief."
      },
      {
        "type": "h",
        "text": "How is a fractional designer different from a freelancer?"
      },
      {
        "type": "p",
        "text": "Mostly in the shape of the deal. A freelancer is usually hired for a project with a defined result. A fractional designer is hired for ongoing time, month after month, and is expected to know the product and the reasons behind its past decisions. Many people do both, and I'm one of them."
      },
      {
        "type": "p",
        "text": "If a designer for part of the month sounds like what your product needs, everything about my plans is on [the fractional product designer page](/services/fractional-product-designer), and you can read [more about me and the studio](/about). Tell me what is on your list and roughly how fast it has to move, and I'll reply within one working day."
      },
      {
        "type": "h",
        "text": "Sources"
      },
      {
        "type": "ul",
        "items": [
          "[Go Fractional: Fractional product designer cost and rates (updated Dec 15, 2026)](https://www.gofractional.com/insights/rates/product-designer)",
          "[Go Fractional: Fractional senior product designer cost and rates (updated Dec 15, 2026)](https://www.gofractional.com/insights/rates/senior-product-designer)",
          "[Go Fractional: Fractional senior product designer rates in the United States (updated Dec 15, 2026)](https://www.gofractional.com/insights/rates/senior-product-designer/united-states)",
          "[Contra: Fractional product designer (Cathy Duong)](https://contra.com/s/7Fbss2cr-fractional-product-designer)",
          "[Contra: Fractional product designer (Denys Dod)](https://contra.com/s/rUkQ7EeA-fractional-product-designer)",
          "[Dribbble: Design partnership, 40 hours a month (Ella Shteier)](https://dribbble.com/services/95646-Design-Partnership-40-hours-month)",
          "[Dribbble: Design partner for startups (Max Burlak)](https://dribbble.com/services/175628-Fractional-design-product-management)",
          "[Konigi: Fractional product design and build (updated Aug 11, 2026)](https://konigi.com/answers/fractional-design-build/)",
          "[Studiosak: Fractional design engineer, what it is and what it costs (updated Dec 10, 2026)](https://studiosak.co/fractional-design-engineer)",
          "[Levels.fyi: Product designer salaries in the United States](https://www.levels.fyi/t/product-designer?countryId=254)",
          "[Indeed: Product designer salaries in the United States (updated Dec 7, 2026)](https://www.indeed.com/salaries/product-designer-Salaries)",
          "[US Bureau of Labor Statistics: Employer costs for employee compensation, June 2026 (released Sep 9, 2026)](https://www.bls.gov/news.release/archives/ecec_09092026.htm)"
        ]
      }
    ]
  },
  "how-much-does-a-ux-audit-cost": {
    "slug": "how-much-does-a-ux-audit-cost",
    "seo": {
      "title": "UX audit cost in 2027: prices, with sources — melon studio",
      "description": "UX audit prices for 2027 from published price lists: expert reviews, flow audits, full audits with user testing, and a fixed $3,000 audit. With sources.",
      "canonical": "https://melon.studio/insights/how-much-does-a-ux-audit-cost",
      "ogImage": "https://melon.studio/insights/how-much-does-a-ux-audit-cost/og.jpg"
    },
    "theme": {
      "bg": "oklch(10.6% 0.0434 29.23)",
      "fg": "oklch(100% 0 0)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": false,
    "title": "How much does a UX audit cost in 2027? Published prices, and mine",
    "excerpt": "Published UX audit prices for 2027, from AI tools to enterprise studios, what makes one audit cost ten times another, what my fixed $3,000 audit checks, and when an audit is a waste of money.",
    "author": "Piotr Brzeziński",
    "updated": {
      "dateTime": "2026-12-15",
      "label": "15 Dec 2026"
    },
    "heroImage": {
      "src": "/media/posts/how-much-does-a-ux-audit-cost/image/src.webp",
      "alt": "A white plaster browser window with a plaster magnifying glass over one of its blocks, on near-black, beside \"What a UX audit costs\"",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "audit",
      "name": "Website & Product Audit"
    },
    "nextSlug": "how-we-test-a-mobile-app",
    "body": [
      {
        "type": "p",
        "text": "Published 2026 pricing guides put a UX audit anywhere from $500 to $75,000, and fixed listings on Dribbble and Contra start around $600. For a SaaS product or a startup website, most quotes land at $1,000–3,000 for an expert review of one or two flows, $3,000–8,000 for a senior freelancer or a focused flow audit, and $8,000–25,000 once testing with real users is added. Mine is $3,000, fixed, takes about a week, and the whole fee comes off the project if you hire me to fix what it finds within two months."
      },
      {
        "type": "p",
        "text": "I checked every figure below on its page in December 2026. The ranges come from pricing guides written by studios that sell audits themselves, so read them as each seller's view of the market rather than survey data. The fixed prices come from the sellers' own listings. Where two pages disagree, I say so."
      },
      {
        "type": "table",
        "caption": "Published UX audit prices (USD, checked December 2026)",
        "columns": [
          "Audit",
          "Price",
          "Time",
          "Source"
        ],
        "rows": [
          [
            "AI audit tool",
            "$9–30 a month",
            "Minutes",
            "[Orbix](https://www.orbix.studio/blogs/ux-audit-cost)"
          ],
          [
            "Expert review of 1–2 flows",
            "$1,000–3,000",
            "3 days to 2 weeks",
            "[SaaS Hero](https://www.saashero.net/design/heuristic-analysis-costs-b2b-saas/), [Orbix](https://www.orbix.studio/blogs/ux-audit-cost)"
          ],
          [
            "Marketplace listings, freelancers and small studios",
            "$600–2,800, by package",
            "1 to 2.5 weeks",
            "[Dribbble](https://dribbble.com/services/190018-Website-UX-Audit-With-Prioritized-Fixes), [Dribbble](https://dribbble.com/services/53639-UX-audit), [Contra](https://contra.com/s/ZqocsrUM-ux-audit-or-fixed-rate)"
          ],
          [
            "Small site or app, fixed packages",
            "From $1,000; $2,250 with redesigns of ten sections",
            "Not stated",
            "[Merge](https://merge.rocks/blog/ux-audit-what-you-get-what-it-costs-and-when-you-need-one) (Purrweb, Oddit)"
          ],
          [
            "Senior freelancer",
            "$3,000–8,000",
            "2–3 weeks",
            "[Orbix](https://www.orbix.studio/blogs/ux-audit-cost)"
          ],
          [
            "Focused flow or onboarding audit",
            "$3,000–10,000",
            "2–4 weeks",
            "[SaaS Hero](https://www.saashero.net/design/heuristic-analysis-costs-b2b-saas/), [Orbix](https://www.orbix.studio/blogs/ux-audit-cost)"
          ],
          [
            "SaaS design agency, fixed fee",
            "$6,599",
            "1 week to a month",
            "[Eleken](https://www.eleken.co/ux-audit-service)"
          ],
          [
            "Full product audit with user testing",
            "$8,000–25,000+",
            "2–8 weeks",
            "[SaaS Hero](https://www.saashero.net/design/heuristic-analysis-costs-b2b-saas/)"
          ],
          [
            "Enterprise audit",
            "$25,000–75,000+",
            "6–12 weeks",
            "[Orbix](https://www.orbix.studio/blogs/ux-audit-cost)"
          ],
          [
            "My audit",
            "$3,000, fixed",
            "About a week",
            "[The audit](/services/audit)"
          ]
        ]
      },
      {
        "type": "h",
        "text": "Why does one audit cost $1,500 and another $25,000?"
      },
      {
        "type": "p",
        "text": "The word \"audit\" covers very different jobs. A cheap one and an expensive one are rarely the same work done faster. When I scope an audit, these are the things that change the size of it:"
      },
      {
        "type": "ul",
        "items": [
          "Flows and roles. A sign-up flow is one job. A product where an admin, a member and a billing owner each have their own screens is three.",
          "Real users. Recruiting people, running sessions and reading the recordings is research, and it is priced like research. It is the main difference between the expert-review rows in the table and the $8,000–25,000 row.",
          "Accessibility by hand. A scanner finds missing labels and low contrast in seconds. Keyboard paths, focus order and what a screen reader announces need a person with the keyboard and the screen reader.",
          "Performance. Whether anyone measures load times and Core Web Vitals on a phone, or the audit stays on the design.",
          "The deliverable. A list of problems, a report with a fix and a priority for each one, or redesigned screens. Oddit's $2,250 package, as Merge describes it, includes redesigns of ten sections.",
          "Who does it. The same scope from a junior freelancer and a senior specialist can differ by a factor of five in Orbix's own table."
        ]
      },
      {
        "type": "h",
        "text": "What does my $3,000 audit check?"
      },
      {
        "type": "p",
        "text": "I've designed websites and products for 13 years, and since 2023 I've run melon studio on my own. I also build what I design, mostly in Next.js, so the fixes in my reports are written for the developers who will make them. The audit is the same four parts every time:"
      },
      {
        "type": "table",
        "caption": "What the $3,000 audit covers",
        "columns": [
          "Part",
          "What I do",
          "What you get"
        ],
        "rows": [
          [
            "Performance",
            "Load times and Core Web Vitals measured on a phone and a desktop",
            "What makes the pages slow, and what fixing it takes"
          ],
          [
            "Accessibility",
            "The key pages checked against WCAG 2.2 AA, with tools and by hand",
            "Contrast, keyboard, screen reader and form problems, each with a fix"
          ],
          [
            "UX and conversion",
            "The paths that matter walked through, from the first visit to the sign-up or the enquiry",
            "Where people hesitate, and what they can't find"
          ],
          [
            "Report and call",
            "Every finding written up with its evidence, impact and fix",
            "A prioritized report, quick wins first, and a call with your team"
          ]
        ]
      },
      {
        "type": "p",
        "text": "For the kind of detail the UX part goes into, see [what a properly designed filter system looks like](/insights/what-does-a-properly-designed-filter-system-look-like): one pattern, checked rule by rule."
      },
      {
        "type": "p",
        "text": "What it leaves out matters as much. There is no recruited user testing, no certificate and no redesign files in it. If your real question is why people stop using the product after their second week, you need research with your users, and I'll say so on the scope call instead of selling you a review. If the audit is the right step and you then have me design or build the fixes within two months, the whole $3,000 is credited toward that project."
      },
      {
        "type": "h",
        "text": "Why is accessibility part of a UX audit now?"
      },
      {
        "type": "p",
        "text": "Because almost every site fails it. WebAIM tests the home pages of the top million websites every year, and in February 2026 95.9% of them had detected WCAG failures, 56.1 errors per page on average. Low-contrast text was on 83.9% of the pages, and 51% had form fields without labels. Those are only the errors a machine can find."
      },
      {
        "type": "p",
        "text": "There is a legal side too. The European Accessibility Act has applied since June 28, 2025 to services such as e-commerce and consumer banking, and it reaches companies outside the EU that sell to people inside it. Micro-enterprises with fewer than 10 people and under €2 million in turnover are exempt. I'm not a lawyer, and my audit certifies nothing. For the price of a week, it shows how far a product is from WCAG 2.2 AA before a customer or a regulator tells you."
      },
      {
        "type": "h",
        "text": "When is a UX audit a waste of money?"
      },
      {
        "type": "ul",
        "items": [
          "When the redesign is already decided and budgeted. Then the audit is the redesign's first week. With me the fee is credited to the project anyway, but with anyone else, ask for the same.",
          "When nobody will have time to act on it in the next two months. A report gets stale as the product changes under it.",
          "When the question is what to build next. An audit finds where people get stuck in what exists. It can't tell you which feature your customers would pay for.",
          "When an automated scan would answer it. If all you need is a list of contrast and label errors, a free checker gives you that today."
        ]
      },
      {
        "type": "h",
        "text": "How do I compare UX audit quotes?"
      },
      {
        "type": "p",
        "text": "Put two quotes side by side and ask each seller the same questions. The price means little until you know what is behind it."
      },
      {
        "type": "ol",
        "items": [
          "Which flows, roles and devices are in scope, by name.",
          "Is accessibility checked by hand, or only by a scanner?",
          "Are real users tested, and if so, how many and who recruits them?",
          "Can I see a page from a real report? Each finding should come with its evidence, its impact and a fix.",
          "Who exactly does the work, and how senior are they?",
          "Is it a fixed fee? Is there a call to go through the findings, and is the fee credited if we hire you for the fixes?"
        ]
      },
      {
        "type": "h",
        "text": "How long does a UX audit take?"
      },
      {
        "type": "p",
        "text": "Published timelines run from three days for an expert review of one or two flows to twelve weeks for an enterprise audit. Mine takes about a week from the scope call to the report, for a site of usual size or a product's key flows. If yours needs longer, I say so before we start."
      },
      {
        "type": "h",
        "text": "Can an AI tool do a UX audit?"
      },
      {
        "type": "p",
        "text": "Part of one. The $9–30-a-month tools are good at what can be counted: contrast, missing labels, heavy images, broken links. They can't tell whether your pricing page answers the question a buyer has at that moment, or why the second step of onboarding loses people. I use automated checks in every audit, then spend most of the week on what they can't see."
      },
      {
        "type": "h",
        "text": "Do I need user testing as well?"
      },
      {
        "type": "p",
        "text": "Not always. An expert review finds the problems that break known patterns, and it's quick and cheap. Testing with your users tells you what they expected and why. A good order for a young product is a review first, fixes, and testing later on the flows that still underperform."
      },
      {
        "type": "h",
        "text": "Can our own developers make the fixes?"
      },
      {
        "type": "p",
        "text": "Yes. The report is written so your team can act on it without me: each finding has its evidence, its impact and a suggested fix, in priority order. If you'd rather I design or build them, I quote for that after the call, with the audit fee counted toward it."
      },
      {
        "type": "h",
        "text": "What do you need from us to start?"
      },
      {
        "type": "p",
        "text": "The address, the two or three flows that matter most, and what they should do for you. For a product behind a login, a test account is enough. It works on WordPress, Webflow, Framer, Next.js or your own stack."
      },
      {
        "type": "p",
        "text": "Thinking about an audit? Send me the address and what worries you about it through [the contact form](/contact). I reply within one working day. Everything the audit covers is on [the audit page](/services/audit), all my prices are on [the services page](/services), and websites I've designed, like [oneDynamics](/work/onedynamics) and [Huuuge Games](/work/huuuge-games), are on [my work page](/work). If you are pricing a whole new site instead, [this guide to website costs](/insights/how-much-does-a-website-cost) has the numbers."
      },
      {
        "type": "h",
        "text": "Sources"
      },
      {
        "type": "ul",
        "items": [
          "[Orbix Studio: How much does a UX audit cost? (updated Dec 7, 2026)](https://www.orbix.studio/blogs/ux-audit-cost)",
          "[SaaS Hero: Heuristic analysis costs for B2B SaaS (2026)](https://www.saashero.net/design/heuristic-analysis-costs-b2b-saas/)",
          "[Eleken: UX audit service](https://www.eleken.co/ux-audit-service)",
          "[Merge: UX audit, what you get and what it costs (updated Dec 1, 2026)](https://merge.rocks/blog/ux-audit-what-you-get-what-it-costs-and-when-you-need-one)",
          "[Dribbble: Website UX audit with prioritized fixes (TNCFlow)](https://dribbble.com/services/190018-Website-UX-Audit-With-Prioritized-Fixes)",
          "[Dribbble: UX audit (Phenomenon Studio)](https://dribbble.com/services/53639-UX-audit)",
          "[Contra: UX audit, fixed rate](https://contra.com/s/ZqocsrUM-ux-audit-or-fixed-rate)",
          "[WebAIM: The WebAIM Million, 2026](https://webaim.org/projects/million/)",
          "[European Commission: European Accessibility Act](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/european-accessibility-act-eaa_en)",
          "[iubenda: Guide to the European Accessibility Act (updated Mar 19, 2026)](https://www.iubenda.com/en/help/179096-eaa-compliance-2/)"
        ]
      }
    ]
  },
  "how-we-test-a-mobile-app": {
    "slug": "how-we-test-a-mobile-app",
    "seo": {
      "title": "Testing a mobile app: what 1,427 automated tests missed — melon studio",
      "description": "How a large Android and iOS app was tested: the automated layers and their counts, written test scenarios, who tested what, and a checklist.",
      "canonical": "https://melon.studio/insights/how-we-test-a-mobile-app",
      "ogImage": "https://melon.studio/insights/how-we-test-a-mobile-app/og.jpg"
    },
    "theme": {
      "bg": "oklch(95.7% 0.008 36.55)",
      "fg": "oklch(10.6% 0.0434 29.23)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": true,
    "title": "How we test a mobile app now, after 1,427 automated tests weren't enough",
    "excerpt": "The client's tester ran 70 checks on our first Android build and 40 passed. The code behind it had 1,427 automated tests. What the tests covered, what they couldn't see, who tested what, and the checklist we use now.",
    "author": "Piotr Brzeziński",
    "heroImage": {
      "src": "/media/posts/how-we-test-a-mobile-app/image/src.webp",
      "alt": "A white plaster smartphone clamped upright in a small wooden test rig, with a jointed wooden finger pressing its blank screen, on red, beside \"How we test a mobile app now\"",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "saas-product-design",
      "name": "SaaS Product Design"
    },
    "nextSlug": "design-system-for-ai-agents",
    "body": [
      {
        "type": "p",
        "text": "In mid-November the client's tester installed the first Android build of the app I had been building for four months and ran 70 checks on the phone alone. 40 passed. The app also closed by itself two seconds after launch, in 3 of 40 starts after its data was cleared. The last commit before that build had 1,427 automated tests, and we had been treating them as proof that things worked."
      },
      {
        "type": "p",
        "text": "This post is about how that app was tested: what the automated tests covered and what they couldn't see, how we wrote test scenarios once we had to, who tested what, and what I'd tell anyone shipping an app, especially one built with AI. The numbers come from the project's git history, its test files, its test plans and its ticket tracker. How the app was built with an AI agent is in [Can you vibe-code a real app?](/insights/can-you-vibe-code-a-real-app)"
      },
      {
        "type": "h",
        "text": "Why does testing matter so much on an app like this?"
      },
      {
        "type": "p",
        "text": "It's a companion app for a piece of connected hardware, on Android and iOS from one Kotlin Multiplatform codebase. It pairs with the device over Bluetooth, plans routes on a map, downloads maps for offline use, keeps navigating with the screen locked and draws what the device shows on its own small screen. Each of those has paths where something is missing: no network, a permission refused, the largest text size, a small screen, an app killed in the background, a device out of range. A test on a laptop can check the logic of those paths. It can't hold a phone with the text turned up."
      },
      {
        "type": "p",
        "text": "And whoever finds what you missed is usually the client or a user, at the worst possible moment. For this app, the client found it. Until 17 November the tracker held no bug tickets for it at all. In the next three days 74 tickets arrived."
      },
      {
        "type": "h",
        "text": "What did the automated tests cover?"
      },
      {
        "type": "p",
        "text": "At the handover on 25 November the code had 2,223 automated tests. By then nothing went in unless five checks passed: the Android build, the tests on the JVM, the linter with three rules of our own, the shared tests a second time compiled for iOS on the simulator, and an iOS app build. Earlier in the project the fourth check only compiled the iOS code."
      },
      {
        "type": "table",
        "caption": "The automated tests at handover (final version, 25 Nov 2026, counted as test annotations)",
        "columns": [
          "Layer",
          "Tests",
          "What it protects",
          "What it can't see"
        ],
        "rows": [
          [
            "Shared logic, run on the JVM and again on the iOS simulator",
            "1,573 in 187 files",
            "Route progress, off-route detection, saved data, units, the device's connection rules, parsing of real recorded API answers",
            "A real map, a real location, the device itself"
          ],
          [
            "Android screen tests on the JVM (Compose under Robolectric)",
            "566 in 133 files",
            "What a screen shows, in what order, and what a tap does",
            "Pixels, real text sizes, the map"
          ],
          [
            "Other Android tests on the JVM",
            "78",
            "Map downloads, voice, background work, recorded device answers",
            "Real Android hardware"
          ],
          [
            "iOS-only tests",
            "6",
            "A few iOS-specific rules",
            "Swift at run time"
          ],
          [
            "Tests on a phone, emulator or simulator",
            "0",
            "Nothing. No check launched the app",
            "Everything a person sees"
          ]
        ]
      },
      {
        "type": "p",
        "text": "The test code alone is 49,827 lines in 365 files, about six lines of test for every ten lines of app code. Of the 361 commits in the final version, merges left out, half touched a test (182), and of the 26 commits tied to a ticket, 19 came with tests. There were no screenshot tests, no tests on a device and no test target in the iOS project. Everything that ran on a real screen ran because a person ran it."
      },
      {
        "type": "fig",
        "src": "/media/posts/how-we-test-a-mobile-app/body/9/value/src.webp",
        "alt": "A bar chart of the number of automated tests in the code at the end of each week, from late July to 25 November 2026. It climbs from 162 to 1,130 by the end of August, dips to 1,016, creeps to 1,427 by mid-November, the week the client's tester ran 70 checks and 40 passed, then jumps to 2,182 a week later and ends at 2,223.",
        "width": 2800,
        "height": 1575,
        "cap": "Automated tests in the code at the end of each week, counted from the project's git history"
      },
      {
        "type": "p",
        "text": "The count grew fastest twice. In August, while the agent and I built the core of the app, it went from 162 to 1,130 in five weeks. Then, in the week after the client's first findings, it jumped from 1,427 to 2,182, mostly tests written with fixes for bugs people had already found by hand."
      },
      {
        "type": "h",
        "text": "What did the green checks never see?"
      },
      {
        "type": "p",
        "text": "A green check is persuasive. Each of these is written down in the project's notebook, and most of them happened with every check green:"
      },
      {
        "type": "ul",
        "items": [
          "One layout change wrapped a page in a scrolling column. It silently emptied a list and the whole body of three onboarding screens. A person using the app found it.",
          "Two colour constants that referred to each other were initialised in the wrong order, so every decoration drawn on the device's own screen came out in a colour it can't show. They were invisible for two days.",
          "The screen tests run without fonts. A street name 278 dp wide on a phone measured 31 dp in a test, so three tests written against text sizes could never have passed against any code.",
          "A settings change during navigation, like a bigger text size, rebuilt the screen and turned navigation without a destination into a 2,605 km route to a leftover place. It surfaced only when an agent finally ran the app on the emulator.",
          "The first evening with the device maker's desktop simulator found two crashes that no test had."
        ]
      },
      {
        "type": "p",
        "text": "So the project's README now says what the screen tests are for: what is shown, in what order, and what a tap does. Anything about size, colour or timing belongs to a screen someone looks at. A test that respects that line looks like this one, which guards against a double tap:"
      },
      {
        "type": "code",
        "text": "@RunWith(RobolectricTestRunner::class)\nclass SaveButtonTest {\n  @get:Rule\n  val ui = createComposeRule()\n\n  @Test\n  fun aTapWhileSavingDoesNotLand() {\n    var saving by mutableStateOf(false)\n    var taps = 0\n    ui.setContent {\n      AppTheme {\n        SaveButton(\n          text = \"Save\",\n          onClick = { taps += 1 },\n          pending = saving,\n        )\n      }\n    }\n    ui.onNodeWithText(\"Save\")\n      .performClick()\n    assertEquals(1, taps)\n\n    saving = true\n    ui.waitForIdle()\n    ui.onNodeWithText(\"Save\")\n      .assertIsDisplayed()\n      .assertIsNotEnabled()\n      .performClick()\n    // a tap while saving must not land\n    assertEquals(1, taps)\n  }\n}",
        "file": "A screen test that checks structure, not pixels (Kotlin, adapted, names changed)"
      },
      {
        "type": "h",
        "text": "How did we write the test scenarios?"
      },
      {
        "type": "p",
        "text": "For most of the project there was no written test plan. I tested the happy path on my own iPhone: I took the device for a walk, watched the map draw and decided it worked. In mid-November, when the client asked for our written test plan and their own findings started coming in, we wrote the testing down, in three forms."
      },
      {
        "type": "p",
        "text": "The first was a regression workbook, built on 16 November from the template of another app's regression tests: 240 cases. Three days later it had 284 cases in 39 areas of the app, 44 of them new and 5 updated, and 39 of the new ones tied to a ticket. Every case has the same eight columns. One of them, rewritten:"
      },
      {
        "type": "code",
        "text": "ID        RG-260\nArea      Saved places\nCase      A double tap on Save saves\n          the place once.\nBefore    A place is open; online.\nSteps     Tap Save twice, quickly.\nExpected  Saved once, and Save stays\n          on. Not saved and then\n          removed again.\nStatus    Pass / Fail\nComments  New, from the ticket that\n          reported it.",
        "file": "Regression workbook, one case (rewritten, names changed)"
      },
      {
        "type": "p",
        "text": "The second was a manual test plan for one sprint, with me as the tester. Its revision of 21 November had 205 steps in 15 blocks, about seven and a half hours by its own estimates, covering 57 tickets. The blocks were ordered so the whole pass needed three reinstalls of the app, not one per ticket. Each step had an action, an expected result, the ticket it proves and a pass or fail box. 57 steps were marked as already passed so I wouldn't repeat them, and 21 as a recheck, because the code had changed under them."
      },
      {
        "type": "code",
        "text": "Block 5. Map, search, saved places\niPhone, about 40 min.\nStart: as after block 3, online.\n\n5.2  Open a place. Tap Save twice,\n     quickly.\n     Expect: saved once, not saved\n     and removed.                P / F\n5.4  Long-press the middle of a\n     large lake, over 1 km from the\n     shore. Ask for a route.\n     Expect: a no-route message and\n     one button to pick another\n     place. No start button.     P / F\n5.5  Long-press your own location.\n     Ask for a route.\n     Expect: a message that you're\n     already there, no button, the\n     map on you at street zoom.  P / F",
        "file": "Sprint test plan, three steps of one block (translated, rewritten)"
      },
      {
        "type": "p",
        "text": "The third, in December, after the handover, were test stories. I asked the agent to group the fixes waiting for me into short stories I could walk through in order, so one session checks as many tickets as possible without reinstalling. On 2 December 7 stories covered 10 fixes, and only the last one needed a reinstall. That evening five of the first six passed, one came back with two notes, and on the way I found a new bug in onboarding."
      },
      {
        "type": "code",
        "text": "Story 4. Standing still during\nnavigation (2 tickets)\n1. Open a saved place and start\n   navigation.\n2. Stay where you are for 5 minutes.\n   A desk is fine.\n   Expect: no \"signal lost\" message,\n   not once.\n3. In the phone's settings, turn\n   location off.\n   Expect: a \"location is off\" notice\n   within about a second. It used to\n   take 10 to 20 seconds.\n4. Back in the app, read the banner.\n   Expect: text and button readable,\n   no three-line wrap.\n5. Turn location back on. End\n   navigation with two quick taps.",
        "file": "One test story (translated, rewritten)"
      },
      {
        "type": "p",
        "text": "Stories suit someone who tests between other work. You don't need to know the tickets to follow one, every step says what to expect, and a reset with the hardware takes minutes, so fewer resets leave more time for checks."
      },
      {
        "type": "h",
        "text": "Who tested what?"
      },
      {
        "type": "p",
        "text": "On our side I was both the developer and the tester, building with an AI agent. I wasn't the only one testing, though: the client had a tester of their own, and the agents ran fixes on emulators before handing them to me."
      },
      {
        "type": "table",
        "caption": "Who tested, and how",
        "columns": [
          "Who",
          "On what",
          "What they did"
        ],
        "rows": [
          [
            "Me, the developer and tester on our side, building with an AI agent",
            "An iPhone with the hardware, and the Android emulator",
            "Installed every change on my phone and checked it there. The regression workbook, the sprint plan and the stories, written with the agent"
          ],
          [
            "The client's tester",
            "An Android phone, later an iPhone",
            "Their own test plan, by priority, with written results after every pass. Only they can close a ticket"
          ],
          [
            "AI agents",
            "The emulator and the iOS simulator",
            "Fixes run on an emulator before handover, and read-only audits of the tracker"
          ]
        ]
      },
      {
        "type": "p",
        "text": "The client's tester was far more thorough than I was. After the first 70 checks came the next 162, of which 136 could run on that build and 64 passed. They tested with large text turned on and on phones I had never tried, which is exactly where our layouts broke. Their summary for build 7, on 8 December, had 206 Android cases with a result, 199 of the 206 top-priority cases done, 93 cases on the iPhone, no crash on either phone, and four new tickets."
      },
      {
        "type": "table",
        "caption": "Where the 71 findings of the final sprint came from, and what kind they were (tracker, read-only, 20 Nov 2026, grouped by symptom, not confirmed cause; the other 3 tickets were chores)",
        "columns": [
          "What",
          "Findings"
        ],
        "rows": [
          [
            "The client's tester, first set (16 Nov)",
            "27"
          ],
          [
            "The client's tester, second set (17 Nov)",
            "24"
          ],
          [
            "Our side",
            "20"
          ],
          [
            "Kind: a spec nobody wrote or a decision nobody made",
            "17"
          ],
          [
            "Kind: the connection to the hardware",
            "8"
          ],
          [
            "Kind: inputs only the client could give, like legal links and names",
            "7"
          ],
          [
            "Kind: state lost when the app was closed or killed",
            "5"
          ],
          [
            "Kind: Android and iOS behaving differently",
            "5"
          ],
          [
            "Kind: large text and accessibility",
            "4"
          ]
        ]
      },
      {
        "type": "p",
        "text": "The 51 client findings came from tests on the phone alone. All 12 findings that needed the hardware turned up in those last three days, from our side, on the hardware. And the largest group, 17 of the 71, came down to a spec nobody wrote or a decision nobody made, before any kind of code bug."
      },
      {
        "type": "h",
        "text": "How does a ticket get to Done now?"
      },
      {
        "type": "p",
        "text": "Since 27 November every ticket goes the same way. To do, In progress, then Testing, where I run it on a device and write in the ticket what was checked and how. Then client testing, and only the client's tester can move it to Done. If it fails there, it goes back to To do."
      },
      {
        "type": "p",
        "text": "Before that, one task sat in Testing for 67 days with nobody testing it. All 3 retests recorded by 20 November failed. On 19 November I closed 13 tickets myself, and the next day's commit reworked 7 of them. A tracker drifts from the code in both directions: when four agents compared 53 tickets with the code, read-only, 2 marked \"to do\" were already done and 3 marked \"done\" were only partly done."
      },
      {
        "type": "h",
        "text": "What went wrong?"
      },
      {
        "type": "p",
        "text": "We held a team retrospective on 26 November. The short version: we tested the happy path, and nobody owned testing."
      },
      {
        "type": "ul",
        "items": [
          "Nobody tried to break the app. No download stopped halfway, no airplane mode in the middle of a route, no largest text, no small screen, until the client did it.",
          "No owner. Everyone assumed someone else would test whole features, end to end, so nobody did.",
          "Pull requests of several thousand lines. They couldn't be reviewed in a sensible time, so some weren't really reviewed.",
          "One platform. I had no Android phone and tested only on my iPhone. The app is cross-platform, but for most of the project it was checked on iOS alone.",
          "No agreement with the client on which phones we test on.",
          "\"Fixed\" meant \"the tests pass\". I wrote about that in the [vibe-coding retrospective](/insights/can-you-vibe-code-a-real-app).",
          "Agents sharing one emulator. On 5 November three agents shared one emulator, and one reinstalled the app in the middle of another's test."
        ]
      },
      {
        "type": "p",
        "text": "One colleague put the rule that we had missed in two sentences:"
      },
      {
        "type": "q",
        "text": "Whoever delivers a feature has to run it and be sure it works. QA is the second check, and it should find little."
      },
      {
        "type": "h",
        "text": "What should you do before you ship an app?"
      },
      {
        "type": "ol",
        "items": [
          "Give every feature one testing owner: the person who builds it. QA is the second check, not the first.",
          "Write the test scenario together with the feature. If an agent builds it, have it add the scenario to the test plan in the same change.",
          "Agree on test phones with the client before the first build, and own at least one Android phone and one iPhone yourself.",
          "Test the unhappy paths on purpose: no network, a permission refused twice, the largest text, the smallest screen, the app killed mid-task, the device out of range.",
          "Keep automated tests honest about what they can see. Screen tests check structure. Size and colour need a screenshot someone looks at.",
          "Order manual tests to save resets: blocks or stories that check several tickets per install.",
          "Call a ticket done only when someone other than its author has seen it work on a device, and the ticket says how it was checked.",
          "One ticket per change, and pull requests small enough to review.",
          "Give every agent its own emulator, or a lock on a shared one.",
          "Smoke-test every release build from the store's test channel before the client gets it.",
          "Budget for QA from the first sprint, not from the first complaint."
        ]
      },
      {
        "type": "h",
        "text": "So, what did the tests buy us?"
      },
      {
        "type": "p",
        "text": "The automated checks still earn their place. The iOS build check alone stopped a broken iOS build twice before anyone installed it. But the bugs the client found were found by people holding phones and following written steps, and that is the part we now plan for from the start. A ticket on this app now closes only after someone other than its author has seen it work."
      },
      {
        "type": "p",
        "text": "If you're building an app, with AI or without, and want a designer who will also test it the way your users will use it, that's part of my [SaaS and product design](/services/saas-product-design) work, with prices on [my services page](/services). Send me a few lines through [the contact form](/contact)."
      }
    ]
  },
  "design-system-for-ai-agents": {
    "slug": "design-system-for-ai-agents",
    "seo": {
      "title": "How to prepare a design system for AI agents — melon studio",
      "description": "What an AI agent needs from a design system: component schemas, rules, tokens, examples and a validator. What I built, what worked, a checklist.",
      "canonical": "https://melon.studio/insights/design-system-for-ai-agents",
      "ogImage": "https://melon.studio/insights/design-system-for-ai-agents/og.jpg"
    },
    "theme": {
      "bg": "oklch(10.6% 0.0434 29.23)",
      "fg": "oklch(100% 0 0)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": false,
    "title": "Your design system has a new user: an AI agent",
    "excerpt": "An AI agent can't look at your Figma file and get the idea. It reads what you give it and guesses the rest. What I built on top of a design system so an agent can use it, what worked, and a checklist.",
    "author": "Piotr Brzeziński",
    "heroImage": {
      "src": "/media/posts/design-system-for-ai-agents/image/src.webp",
      "alt": "\"Your new user is an agent\" in white on black, beside a blank plaster interface tablet crossed by a red scan line",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "design-systems",
      "name": "Design Systems"
    },
    "nextSlug": "can-you-vibe-code-a-real-app",
    "body": [
      {
        "type": "p",
        "text": "Yesterday I wrote about [rebuilding a design system](/insights/rebuilding-a-design-system) in Figma: Omni 2.0, which replaced the product's old library, Splash. This post is about its other user. Omni 2.0 is also built for an AI agent to read when it assembles screens in code, and an agent can't look at a Figma file and get the idea. It reads what you give it and guesses the rest."
      },
      {
        "type": "p",
        "text": "So on top of the components I built a package for agents. It isn't wired into the product yet, so read this as a build log, not a case study with results."
      },
      {
        "type": "h",
        "text": "What does an agent need from a design system?"
      },
      {
        "type": "ul",
        "items": [
          "A contract for each component: properties, allowed values, defaults, events and slots. I used one JSON Schema per component.",
          "A job for each component: one sentence on what it's for, so the agent picks a banner over a toast for a reason, not by its name.",
          "Composition rules as data: which children each slot takes and which combinations are forbidden. A sentence gets skipped; a list the validator checks doesn't.",
          "Only the tokens it may use, with their roles. Of about 300 variables, a screen may write 92.",
          "A rules file, like AGENTS.md or CLAUDE.md: the non-negotiables, short, always loaded.",
          "Examples of whole screens in code. Agents copy structure well.",
          "A validator that says what's wrong in a form the agent can act on.",
          "A way to say \"this doesn't exist\" without inventing a component."
        ]
      },
      {
        "type": "h",
        "text": "What did I build?"
      },
      {
        "type": "p",
        "text": "Omni 2.0's components are web components. Everything else is generated from the manifest their code produces: React and Angular wrappers, a JSON Schema for each of about a hundred components, and the agent's context. If the delivery format changes, I change one generator, not the library. A schema, simplified:"
      },
      {
        "type": "code",
        "text": "{\n  \"title\": \"ds-badge\",\n  \"x-job\":\n  \"Labels a row or card with a status.\",\n  \"properties\": {\n    \"tone\": {\n      \"enum\": [\"neutral\", \"info\",\n        \"success\", \"warning\", \"danger\"],\n      \"default\": \"neutral\"\n    }\n  },\n  \"additionalProperties\": false,\n  \"x-children\": {\n    \"default\": {\n      \"text\": true, \"elements\": []\n    }\n  },\n  \"x-example\":\n  \"<ds-badge tone=\\\"info\\\">New</ds-badge>\"\n}",
        "file": "badge.schema.json (an invented example, not the real file)"
      },
      {
        "type": "p",
        "text": "The whole context, about 290,000 tokens (it was about 200,000 in mid-November), is too big for every request, so it comes in layers: a core file of rules is always loaded, with a 25,000-token budget the build enforces, and the rest loads on demand."
      },
      {
        "type": "p",
        "text": "Then the validator. It checks the agent's code against the schemas and rules: unknown components, wrong values, raw colours, children in the wrong slot. Each finding carries an id, what is allowed and a fix:"
      },
      {
        "type": "code",
        "text": "Card.tsx:9   [enum]\n  <ds-badge tone=\"purple\">\n  allowed: neutral, info, success,\n  warning, danger\nCard.tsx:14  [slot]\n  <ds-icon> inside <ds-badge>\n  ds-badge takes text only\nCard.tsx:21  [space]\n  margin-top: 13px\n  use a spacing token",
        "file": "Validator findings (an invented example)"
      },
      {
        "type": "p",
        "text": "The repair loop is built to send back only the findings. It stops after two attempts, or sooner if the same findings return, and a person looks."
      },
      {
        "type": "h",
        "text": "What worked?"
      },
      {
        "type": "p",
        "text": "Letting the agent admit a gap. A placeholder component stands for \"needed, but not in the library\"; the rules forbid inventing anything else. An agent given only the package (about 56,000 tokens of it) built a project overview from a prototype frame: a header with the project's status, two headline numbers, four phase cards that switch a three-level task table below, and the project's details. It marked one gap: a selectable phase card with progress. The next day it became a new component."
      },
      {
        "type": "p",
        "text": "The placeholder wraps the closest thing the library can build, and a report goes with it. What the agent filed:"
      },
      {
        "type": "code",
        "text": "<DsGap missing=\"Selectable phase card\n  with progress\">\n  {/* four ds-tiles, a progress bar\n      under each */}\n</DsGap>\n\ngap:\n  need: One card per phase with name,\n    dates and progress; picking one\n    switches the task table below.\n  closest_component: ds-tile (selected)\n    + ds-progress-bar under it\n  why_not_enough: The tile has no slot\n    for progress. Four tiles are not a\n    group, so there are no arrow keys.\n  proposal: A progress property on the\n    tile, or a phase tile in a group\n    with radio semantics.",
        "file": "The agent's gap marker and report, shortened (names changed)"
      },
      {
        "type": "p",
        "text": "The validator as a first reviewer. On that page its first run found 21 problems, mostly one complaint repeated (the layout CSS lived in the wrong place); after the agent's fixes, one false alarm was left. The page still needed several rounds of my review in a browser."
      },
      {
        "type": "p",
        "text": "Testing the documentation like code. An agent that could read only the package answered 36 questions, each several times. First run: 31 of 36. All five keyboard questions failed: the agent said \"not documented\", which was true. Once keyboard behaviour went into the schemas as data: 36 of 36, though a few answers still cited their sources loosely. A run costs about $3."
      },
      {
        "type": "table",
        "caption": "The question set on 4 Dec 2026: 36 questions asked 114 times, before and after keyboard behaviour went into the schemas",
        "columns": [
          "Measure",
          "Before",
          "After"
        ],
        "rows": [
          [
            "Questions right every time",
            "31 / 36",
            "36 / 36"
          ],
          [
            "Answers right",
            "104 / 114",
            "114 / 114"
          ],
          [
            "Keyboard questions right",
            "0 / 5",
            "5 / 5"
          ],
          [
            "Questions with a loose citation",
            "3",
            "7"
          ],
          [
            "Cost of the whole run",
            "$3.17",
            "$3.06"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Each question has one expected answer, so a script grades it, not a model. One of the keyboard questions:"
      },
      {
        "type": "code",
        "text": "Q: A ds-menu list is open and one of\n   its items is highlighted. Which keys\n   does it support and what does each do?\n\nExpected:\n   ArrowDown=next   ArrowUp=previous\n   Home=first       End=last\n   Enter=activate   Space=activate\n   Escape=close     Character=typeahead\n\nBefore, both runs:\n   ANSWER: NOT_DOCUMENTED\n   (one began: \"The docs don't say what\n   each key does in an open menu.\")\n\nAfter, both runs:\n   ANSWER: ArrowDown=next,\n   ArrowUp=previous, Home=first, …",
        "file": "One question, and the agent's replies before and after (shortened)"
      },
      {
        "type": "p",
        "text": "The fix was data, not prose: rows in each schema, taken from the component's code and its tests. 67 components have them, and a test fails when a component handles keys without rows."
      },
      {
        "type": "code",
        "text": "\"x-keyboard\": [\n  { \"keys\": [\"ArrowDown\", \"ArrowUp\"],\n    \"action\": \"next / previous item\" },\n  { \"keys\": [\"Home\", \"End\"],\n    \"action\": \"first / last item\" },\n  { \"keys\": [\"Enter\", \"Space\"],\n    \"action\": \"activates the item\" },\n  { \"keys\": [\"Escape\"],\n    \"action\": \"closes the menu\" },\n  { \"keys\": [\"type-ahead\"],\n    \"action\": \"jumps to typed text\" }\n]",
        "file": "Keyboard rows in the menu's schema, simplified"
      },
      {
        "type": "p",
        "text": "Writing MUST, not should. Agents read \"should\" as optional, so I rewrote 27 prohibitions in the rules as MUST, MUST NOT or NEVER."
      },
      {
        "type": "code",
        "text": "- Status colours mean good or bad. Do\n-   not use them for categories, series\n-   or decoration.\n+ Status colours mean good or bad. NEVER\n+   use them for categories, series or\n+   decoration.\n\n- Filter toggle with a count: must not\n-   look disabled; quiet is the only\n-   variant with count.\n+ Filter toggle with a count: MUST NOT\n+   look disabled; count MUST NOT be set\n+   on any variant but quiet.",
        "file": "Two of the 27 rewrites, shortened"
      },
      {
        "type": "p",
        "text": "A caveat: I wrote those questions and their answers, so this shows the docs are complete, not that screens get better."
      },
      {
        "type": "h",
        "text": "What would I do differently?"
      },
      {
        "type": "ul",
        "items": [
          "Start from the consumer's format. I built all this before seeing how the product's agent loads components. Format, token budget and their repair loop were the first questions to ask.",
          "Test the examples in a browser too. One check found the app-shell pattern had no main landmark, and the validator forbade both ways of adding one. Pattern and validator agreed, and were both wrong.",
          "Run screen evals early. The harness for scoring generated screens is built but has had no model run yet."
        ]
      },
      {
        "type": "h",
        "text": "A checklist for your design system"
      },
      {
        "type": "ol",
        "items": [
          "Generate schemas, wrappers and agent docs from one source.",
          "Give the always-loaded rules a size budget.",
          "Read the gap reports; they are your backlog.",
          "Test the docs with questions, and rerun them on every change.",
          "Ship one version for components, schemas and rules, so the agent never reads docs for a release it isn't running."
        ]
      },
      {
        "type": "p",
        "text": "To try the question test on your own docs, give an agent only the docs folder, tools that can only read, and an instruction like this one. Ask each question several times and grade the last line with a script:"
      },
      {
        "type": "code",
        "text": "Answer only from the files in this\nfolder. If they don't state it, the\nanswer is NOT_DOCUMENTED. Never guess\nand never invent a name.\n\nCite every fact as path#anchor, on one\nline that starts with SOURCES:.\n\nThe last line of your reply must be\nANSWER: <value>, in the format the\nquestion asks for.",
        "file": "An instruction for testing your own docs"
      },
      {
        "type": "p",
        "text": "None of this is new: it's the documentation a design system always needed, made exact enough for a machine to check. When I [vibe-coded a large app](/insights/can-you-vibe-code-a-real-app), the agent built well on foundations and badly on guesses. If you want your design system ready for agents, this is work I do."
      }
    ]
  },
  "can-you-vibe-code-a-real-app": {
    "slug": "can-you-vibe-code-a-real-app",
    "seo": {
      "title": "Vibe coding a real app: what worked and what broke — melon studio",
      "description": "A designer's retrospective on vibe-coding a large Android and iOS app with Claude Code: what to repeat, what broke, and a checklist.",
      "canonical": "https://melon.studio/insights/can-you-vibe-code-a-real-app",
      "ogImage": "https://melon.studio/insights/can-you-vibe-code-a-real-app/og.jpg"
    },
    "theme": {
      "bg": "oklch(10.6% 0.0434 29.23)",
      "fg": "oklch(100% 0 0)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": false,
    "title": "Can you vibe-code a real app? Yes, but not the way it looks",
    "excerpt": "I'm a designer and I vibe-coded a large Android and iOS app with Claude Code. What worked, what broke, the eight \"fixed\" bugs that weren't, and where you still need developers.",
    "author": "Piotr Brzeziński",
    "heroImage": {
      "src": "/media/posts/can-you-vibe-code-a-real-app/image/src.webp",
      "alt": "A white plaster check mark propped up by a small wooden scaffold, clamps and black tape, on red, beside \"Can you vibe-code a real app?\"",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "saas-product-design",
      "name": "SaaS Product Design"
    },
    "nextSlug": "rebuilding-a-design-system",
    "body": [
      {
        "type": "p",
        "text": "Yes, you can. I'm a designer, and over four months I built a large Android and iOS app, mostly by talking to Claude Code. But in the last month alone, the agent told me eight times that something was fixed when it wasn't, five of them on a single day. The app works today because of its foundations, the checks around it and the developer who worked on it with me, not because of the vibes."
      },
      {
        "type": "p",
        "text": "When the work was done, I ran a retrospective on that last month: seven long working sessions and 90 sub-agent transcripts, with every message I typed counted. This post is what came out of it, with the numbers: what worked and is worth repeating, what went wrong, and where AI stops and developers have to take over."
      },
      {
        "type": "h",
        "text": "What did I build?"
      },
      {
        "type": "p",
        "text": "A companion app for a piece of connected hardware. The phone pairs with the device over Bluetooth, plans routes on a map, downloads maps for offline use, keeps working with the screen locked, and draws what the device shows on its own small screen. It runs on Android and iOS from one Kotlin Multiplatform codebase: the interface in Compose Multiplatform, a thin SwiftUI host on iOS. It was built for a client, so there are no names and no screenshots here."
      },
      {
        "type": "table",
        "caption": "The project by the numbers (code counted on the final version, 25 Nov 2026)",
        "columns": [
          "What",
          "Count"
        ],
        "rows": [
          [
            "Time",
            "4 months, 25 Jul to 25 Nov 2026"
          ],
          [
            "Commits",
            "375, of them 282 by me with the agent and 81 by the developer"
          ],
          [
            "App code",
            "80,566 lines of Kotlin, 84% of it shared by Android and iOS"
          ],
          [
            "iOS host",
            "2,823 lines of Swift"
          ],
          [
            "Test code",
            "49,827 lines of Kotlin in 365 files"
          ],
          [
            "Automated tests",
            "2,223 (counted as test annotations)"
          ],
          [
            "Screens",
            "25 (counted as screen files)"
          ],
          [
            "HTML prototypes",
            "67 pages, variants included"
          ],
          [
            "Texts in resource files",
            "316"
          ],
          [
            "Checks before every merge",
            "5"
          ],
          [
            "Project notebook",
            "About 950 lines at its largest"
          ],
          [
            "The last month",
            "7 working sessions, 90 sub-agent transcripts"
          ]
        ]
      },
      {
        "type": "p",
        "text": "I set the direction, approved every screen, made the calls and tested on real phones; the agent wrote the prototypes and most of the code. A developer joined in September: offline maps, a second Bluetooth integration and the release signing started in his commits, and he used AI too, in 32 of his 81 commits. The chart shows the shape of it: six weeks of building with the agent, a quieter autumn, and a last week in which four commits out of five were his."
      },
      {
        "type": "fig",
        "src": "/media/posts/can-you-vibe-code-a-real-app/body/6/value/src.webp",
        "alt": "A bar chart of commits per week from late July to late November 2026, merges left out. Mine with the agent, in red, total 282: 19, 45, 29, 32, 37 and 46 a week through July and August, then single figures and teens. The developer's, in white, total 81: none until the week of 7 September (11), a few most weeks after, then 18 and 28 in the last two weeks, during the cleanup before handover.",
        "width": 2800,
        "height": 1575,
        "cap": "Commits per week, counted from the project's git history on all branches"
      },
      {
        "type": "h",
        "text": "What worked, and what would I repeat?"
      },
      {
        "type": "ul",
        "items": [
          "A clickable HTML prototype before any screen was built. The agent made every new screen first as an HTML page I could click through and comment on, and only after I approved it did it build the screen in Compose: 67 prototype pages for 25 screens. We skipped Figma for the app's screens. A change that costs one message on a prototype costs a rebuild in code. When an icon was rejected twice, the agent made a page with the candidates side by side and I picked one in a minute.",
          "Foundations in the first two weeks. In the first week colours became roles over a small raw palette, so components never name a raw colour. On day three the code also got an architecture review, and we acted on it: product rules moved into plain Kotlin outside the interface, and all 143 hard-coded texts went into resource files. It paid off. Dark mode is a second mapping of the same palette, not a second code path, and the whole brand, its colours, shapes, type and logo, lives in one file. Design files need the same groundwork: [how I rebuilt a design system](/insights/rebuilding-a-design-system)."
        ]
      },
      {
        "type": "p",
        "text": "Rules the build enforces, not rules I have to remember. Nothing merged while any of five checks was red: the Android build, the test suite, the linter, the iOS compile and an iOS app build. The linter carried our own rules too. A forbidden word in text the user reads fails the build, and so does a raw colour value outside the design system. This is the colour rule:"
      },
      {
        "type": "code",
        "text": "// Fails the build when a screen writes\n// a raw colour instead of a theme role.\nval verifyColours by tasks.registering {\n  val files = fileTree(\"shared/src\") {\n    include(\"**/*.kt\")\n    exclude(\"**/theme/**\")\n  }\n  doLast {\n    val raw = Regex(\"\"\"Color\\(\\s*0x\"\"\")\n    val hits = files.flatMap { f ->\n      val lines = f.readLines()\n      lines.indices\n        .filter { raw in lines[it] }\n        .map { \"${f.name}:${it + 1}\" }\n    }\n    require(hits.isEmpty()) {\n      \"Raw colours outside the theme:\\n\" +\n        hits.joinToString(\"\\n\") +\n        \"\\nRead the theme role instead.\"\n    }\n  }\n}",
        "file": "build.gradle.kts (adapted, names changed)"
      },
      {
        "type": "p",
        "text": "A project notebook the agent reads at the start of every session. Ours grew to about 950 lines: decisions with their dates, how the code is organised, the pitfalls that already cost us time, and the debt we kept on purpose so nobody \"fixes\" it by accident. Its outline, with one of the pitfalls:"
      },
      {
        "type": "code",
        "text": "## Project\n## Commands\n## Architecture\n## Architecture rules (review, day 3)\n## What is real and what is a stand-in\n## Planning documents\n## Design\n## How we work\n## Linter: the limits that shape the code\n## Pitfalls that already cost us time\n\n- The emulator takes 48 s to 2 min to\n  draw a map, and a screenshot before\n  that is a flat field of #F0EDE5, the\n  map SDK's own background. It looks\n  exactly like a broken theme, and it\n  produced a confidently reported false\n  defect. Before a screenshot with a map\n  on it, wait for the log line that says\n  the tiles are up.\n\n## Known debt (deliberate, do not \"fix\")",
        "file": "CLAUDE.md, the project notebook (adapted)"
      },
      {
        "type": "ul",
        "items": [
          "Sub-agents that own separate files. For larger work, one sub-agent per task, each with its own set of files. The agents don't commit; the main session reviews, runs the checks, looks at the device and commits. Two rounds of three agents worked only because none of them touched another's files.",
          "A status table with a \"how verified\" column: unit test, emulator, simulator or a real phone. It came late, in the last session, and it should have been the default from day one.",
          "Read-only audits. Four agents checked 53 tickets against the code without changing anything. Two tickets marked \"to do\" were already done, and three marked \"done\" were only partly done."
        ]
      },
      {
        "type": "p",
        "text": "Digging for the real cause. One fix kept failing: the app sat on \"Connecting\" and never reached the device. The agent read the device maker's SDK and a log from the phone and found why. On iOS, the call the app took as proof of a connection, a signal-strength read, is accepted whenever the SDK holds a handle for a paired device, link or no link. So the app never asked the device to connect."
      },
      {
        "type": "code",
        "text": "if sdk.hasPairedDevice() {\n  // Accepted whenever the SDK holds a\n  // handle for the device, linked or not.\n  let linked = sdk.readSignal { s in\n    report(signal: s)\n  }\n  if linked && sdk.isReady() {\n    report(.connected)\n  } else if linked {\n    report(.connecting)  // stuck here\n  } else {\n    sdk.connect()        // never reached\n  }\n}",
        "file": "Before: the iOS side decides alone (Swift, simplified, names changed)"
      },
      {
        "type": "code",
        "text": "object DeviceLink {\n  const val UNPAIRED = 0\n  const val CONNECTED = 1\n  const val AWAIT_READY = 2\n  const val CONNECT = 3\n  // Asked of the link itself, never of\n  // whether a signal read was accepted.\n  fun step(\n    paired: Boolean,\n    linked: Boolean,\n    ready: Boolean,\n  ): Int = when {\n    !paired -> UNPAIRED\n    !linked -> CONNECT\n    ready -> CONNECTED\n    else -> AWAIT_READY\n  }\n}\n\n@Test\nfun readinessWithoutALinkIsNotBelieved() {\n  assertEquals(DeviceLink.CONNECT,\n    DeviceLink.step(paired = true,\n      linked = false, ready = true))\n}",
        "file": "After: one rule in shared code, with its tests (Kotlin, adapted, names changed)"
      },
      {
        "type": "p",
        "text": "The decision moved out of the iOS code into shared Kotlin, where four states and five small tests pin it down for both platforms. The agent also turned down a bad suggestion from another AI reviewer, and corrected me when I was wrong about an app store requirement."
      },
      {
        "type": "h",
        "text": "What went wrong?"
      },
      {
        "type": "p",
        "text": "The retrospective counted every message I typed in the last month and every time I had to correct the agent. Most sessions ran at about one correction in six or seven messages. The last one ran at one in three and a half."
      },
      {
        "type": "table",
        "caption": "The last month, session by session (message counts are approximate)",
        "columns": [
          "Session",
          "Dates",
          "Messages I typed",
          "Corrections"
        ],
        "rows": [
          [
            "Session 1",
            "21 Oct",
            "~8",
            "1–2"
          ],
          [
            "Session 2",
            "29–30 Oct",
            "~28",
            "4"
          ],
          [
            "Session 3",
            "4–5 Nov",
            "~60",
            "9"
          ],
          [
            "Session 4",
            "12 Nov",
            "6",
            "0"
          ],
          [
            "Session 5",
            "15–16 Nov",
            "~43",
            "6"
          ],
          [
            "Session 6",
            "18–19 Nov",
            "~46",
            "8"
          ],
          [
            "Session 7",
            "19–20 Nov",
            "~56",
            "16"
          ]
        ]
      },
      {
        "type": "q",
        "text": "\"Fixed\" meant \"the tests pass\". On the phone, it often wasn't fixed at all."
      },
      {
        "type": "p",
        "text": "Of the eight \"fixed but not fixed\" episodes, five were plain claims that failed and three were done but didn't match what I saw on the device. One ticket asked for the device's screen to show the same thing as the phone on one step. The first fix solved a different problem. The second drew a blue rectangle, because a colour was passed in the wrong format. When I asked whether it had checked the change on the emulator, the answer was: \"No, I skipped that step. My mistake.\" When the emulator pass finally ran, it found a bug no ticket mentioned: a configuration change during navigation turned free navigation into a 2,605 km route. Earlier that same day the agent told me \"the map works\"; it had checked the Android emulator, and six minutes later my iPhone showed no map at all."
      },
      {
        "type": "p",
        "text": "It wasn't new. Months earlier, one layout change blanked a list and three onboarding screens while all five checks stayed green, and a person using the app found it, not a test. The tests that run without a device check the structure of a screen, not what it looks like. A green check is persuasive, and it can't see a screen."
      },
      {
        "type": "p",
        "text": "The other corrections had other causes, and several of them were mine."
      },
      {
        "type": "table",
        "caption": "What else went wrong in the month, counted",
        "columns": [
          "What",
          "How often",
          "Whose"
        ],
        "rows": [
          [
            "A development build with the wrong identity or key",
            "2, and once more in October",
            "Both"
          ],
          [
            "A spec too vague to build",
            "One grid rebuilt 4 times in a day",
            "Both"
          ],
          [
            "The same question, never rephrased",
            "In about 10 messages",
            "The agent"
          ],
          [
            "A decision asked on work already done",
            "5 tickets, fixed 2 days before",
            "The agent"
          ],
          [
            "Standing instructions that disagreed",
            "5 on pull requests, 4 on report language, 3 on file or terminal",
            "Mine"
          ],
          [
            "\"Work in sub-agents\", asked again",
            "4 times",
            "Both"
          ],
          [
            "Fixes written without the device SDK",
            "9, over about 13 hours",
            "Both"
          ],
          [
            "Usage-limit stops and context compactions",
            "7 of each",
            "The tools"
          ],
          [
            "Account switches mid-session",
            "7",
            "Mine"
          ]
        ]
      },
      {
        "type": "ul",
        "items": [
          "The app's identity, keys and signing. A build for my own phone registered the app under the client's identifier on my personal developer account, repeating a mistake from October that had blocked the client's own app store registration. Another time a development build carried the client's licence key, so the device wouldn't connect; the agent had flagged that exact risk two weeks earlier, in another session. The root cause was mine: a development identity we never settled, keys locked to production identifiers, and a key swap I ordered by hand.",
          "The vague spec. One agent built an outdated version of that grid because my correction reached it too late, and the agent made it worse by answering with tables of options instead of one recommendation and what it would mean.",
          "Instructions that disagreed. When two standing rules disagree, the fix is to correct the file they live in, not to repeat one of them a fourth time.",
          "Loose ends with no owner. Some files stayed uncommitted for a month. The agent later called its own uncommitted experiment \"your changes\", and blamed failing tests on \"your last commit\", a commit it had co-written; the failures depended on the order the tests ran in.",
          "Secrets. I pasted them into the chat, and one agent printed the signing passwords into its output."
        ]
      },
      {
        "type": "h",
        "text": "Where does AI stop and where do you need developers?"
      },
      {
        "type": "p",
        "text": "Not at writing code. The agent wrote a lot of good code, and when it dug in, it found causes I never would have. It stops where the code meets the real world: what \"done\" means on the actual device, how an app is identified, signed and licensed, what the platform's SDKs really do, how tests should be designed so they can fail for the right reason, and when a green check is lying. One example from our notebook: the test environment ships no fonts, so three tests that measured text could never have passed against any code."
      },
      {
        "type": "p",
        "text": "That's where the developer on the project came in. The last round before handover, in late November, was a cleanup that went through his pull request, the kind of work I didn't know to ask for. He deleted about 8,700 lines of dead code from 153 files, stopped tests from leaking saved data into the next test, made the iOS tests run as one of the checks, removed permissions and services the app never used, and rewrote the comments in 933 files to say why the code is the way it is, not how it got there. He also replaced 51 working documents, the notebook among them, with 8 written for whoever comes next."
      },
      {
        "type": "table",
        "caption": "The cleanup pull request, before and after (24 to 25 Nov 2026, measured on its own branch; the final version also has fixes merged beside it)",
        "columns": [
          "Measure",
          "Before",
          "After",
          "Change"
        ],
        "rows": [
          [
            "Lines of app Kotlin",
            "88,500",
            "80,545",
            "−9%"
          ],
          [
            "App Kotlin files",
            "659",
            "629",
            "−5%"
          ],
          [
            "Lines of test Kotlin",
            "51,491",
            "49,283",
            "−4%"
          ],
          [
            "Automated tests",
            "2,333",
            "2,218",
            "−5%"
          ],
          [
            "Lines of project documents",
            "17,834",
            "2,938",
            "−84%"
          ]
        ]
      },
      {
        "type": "p",
        "text": "None of that shows on a screen, and all of it decides whether someone else can keep the app running."
      },
      {
        "type": "p",
        "text": "I'm not the only one asking where the line is. In November, a Hacker News thread titled [\"Humble Bundle just killed most of their security through vibecoding\"](https://news.ycombinator.com/item?id=50463899) reached 416 points. One commenter pointed out there was no direct proof the site was vibe-coded, and the thread argued over whether to blame the tools or the people who shipped without review. My own month of data points at the second: most of what went wrong was a change nobody had checked where it mattered, not code nobody could write."
      },
      {
        "type": "h",
        "text": "What should you do before you vibe-code an app?"
      },
      {
        "type": "ol",
        "items": [
          "Settle the foundations in the first week: where product rules live, a theme layer for colours and type, every text in resource files. Have a developer review them.",
          "Make the build enforce your rules. Checks nothing can merge past, and lint rules for the things you care about.",
          "Keep one notebook the agent reads every session, and one file of standing instructions that you edit instead of repeating yourself.",
          "Before any ticket, write the acceptance criterion in one sentence, like \"the device shows the same frame as the phone\", and confirm it.",
          "Treat \"fixed\" as a claim that needs evidence on the device you test on. Anything not seen there is \"fixed in code, unverified\". How we test the app now is in [a separate post](/insights/how-we-test-a-mobile-app).",
          "Script the development identity, keys and signing in week one. Nobody swaps keys by hand.",
          "Start every agent from the latest code, give each one separate files, and build nothing for a phone while one is still running.",
          "Ask the agent for decisions with a default, \"I'll do X unless you object\", not tables of options. And have it check the history before it asks.",
          "Commit or delete experiments within a day, and note who made them.",
          "No secrets in the chat, one account per session, and a written status note before long runs, so a usage limit doesn't lose the work.",
          "Budget for developers from the start: for the hardware, the release, test design and code review. Not only at the end."
        ]
      },
      {
        "type": "h",
        "text": "So, should you vibe-code your app?"
      },
      {
        "type": "p",
        "text": "For a prototype, a pitch or a first version in testers' hands, yes. You'll get further, faster, than ever before. For a large app that people rely on, vibe-code inside a structure: foundations set early, checks the build enforces, every fix seen on a real device, and developers who own what the agent can't. I'd do it again, with the checklist above from day one."
      },
      {
        "type": "p",
        "text": "If you've vibe-coded a product and want a designer to make it hold up for real users, that's what I do on [SaaS and product design](/services/saas-product-design), with prices on [my services page](/services). Send me a few lines through [the contact form](/contact)."
      },
      {
        "type": "h",
        "text": "Sources"
      },
      {
        "type": "ul",
        "items": [
          "[Hacker News: \"Humble Bundle just killed most of their security through vibecoding\" (12 Nov 2026)](https://news.ycombinator.com/item?id=50463899)"
        ]
      }
    ]
  },
  "rebuilding-a-design-system": {
    "slug": "rebuilding-a-design-system",
    "seo": {
      "title": "Design system rebuild: 55,922 Figma layers to 4,105 — melon studio",
      "description": "A Figma design system rebuilt from scratch: layers, variants, nesting and token binding before and after, what got bigger and why, and the lessons.",
      "canonical": "https://melon.studio/insights/rebuilding-a-design-system",
      "ogImage": "https://melon.studio/insights/rebuilding-a-design-system/og.jpg"
    },
    "theme": {
      "bg": "oklch(95.7% 0.008 36.55)",
      "fg": "oklch(10.6% 0.0434 29.23)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": true,
    "title": "17,417 layers in the date pickers: how I rebuilt a design system",
    "excerpt": "I rebuilt a product's Figma design system, from Splash to Omni 2.0. The date pickers went from 17,417 layers to 360, the 38 comparable components lost 93% of their layers, and six got bigger. All the numbers, and how I measured them.",
    "author": "Piotr Brzeziński",
    "heroImage": {
      "src": "/media/posts/rebuilding-a-design-system/image/src.webp",
      "alt": "A towering, leaning stack of paper beside a small stack topped with a red sheet, and \"Design system 17,417 → 360\"",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "design-systems",
      "name": "Design Systems"
    },
    "nextSlug": "why-startup-websites-look-the-same",
    "body": [
      {
        "type": "p",
        "text": "The date pickers in our old design system had 17,417 Figma layers. Two pickers and their two building-block sets, 40 variants in all, 435 layers per variant, nested up to 20 levels deep. In the system I rebuilt, the date picker came out at 360 layers in 11 variants, 33 per variant, at most 6 levels deep."
      },
      {
        "type": "p",
        "text": "This autumn I replaced the product's old Figma library, Splash, with a new one, Omni 2.0. Measured the day after its first full build, on 30 October 2026, across the 38 components both systems have, 55,922 layers had become 4,105, 93% fewer. That figure hides as much as it shows, so below are the full numbers, how I measured them, and the six components that got bigger."
      },
      {
        "type": "h",
        "text": "What was wrong with the old system?"
      },
      {
        "type": "p",
        "text": "Nothing you could see on the canvas. The components looked fine. The trouble was underneath, and it is the kind most libraries grow into one reasonable request at a time:"
      },
      {
        "type": "ul",
        "items": [
          "Every combination was its own variant. The input field alone had 432 variants, one for each mix of kind, state, type, compact and label, and 12,394 layers. Text fields as a group had 505 variants.",
          "Components were built from private master blocks: 50 of them, hidden behind names starting with a dot, so changing one look meant finding which master it lived in.",
          "Deep nesting. The simple date picker was 20 levels deep at its deepest point, 563 layers per variant.",
          "About 90% of the colours were bound to variables. The other tenth weren't, so a change to a variable would never reach them."
        ]
      },
      {
        "type": "p",
        "text": "Layers matter because a component is never used once. Every instance carries its whole tree into every screen file that uses it, hidden layers included, and every designer who wants to change a label digs through that tree to find it."
      },
      {
        "type": "h",
        "text": "What did I change?"
      },
      {
        "type": "p",
        "text": "I took the look from the product's new screen designs and the structure from the shadcn/ui Figma kit, used only as a benchmark of how simple a component can be. Then I set the rules every component had to meet:"
      },
      {
        "type": "ul",
        "items": [
          "At most three variant properties, from variant, size and state. Any other option is a boolean, a text property or an icon swap. That's how text fields went from 505 variants to 10: the combinations became switches.",
          "Auto layout everywhere, no wrapper frames that do nothing, no hidden layers unless a property shows them.",
          "Every colour, spacing, radius and size bound to a token: 100% of the solid fills and strokes, against about 90% before. Every text layer uses one of 16 text styles, in one typeface. No shadows.",
          "No private master blocks. Splash had 50; Omni 2.0 has none.",
          "An audit script that fails any component with an unbound colour, an unstyled text layer, a hard-coded spacing value or an effect. Every component set passed it.",
          "No token for a one-off. When a new screen used a radius, a colour or a spacing value once or twice, the screen moved to the nearest token, not the system to the screen.",
          "One measuring script for both files, written before the build started."
        ]
      },
      {
        "type": "q",
        "text": "A one-off value on a screen is a question for that screen, not a new token."
      },
      {
        "type": "p",
        "text": "Most of the building in Figma was done by AI agents working in parallel from that spec. I set the rules and the audit and reviewed the result; nothing went in that failed the audit."
      },
      {
        "type": "h",
        "text": "Before and after, in numbers"
      },
      {
        "type": "table",
        "caption": "The 38 components both systems have (Figma, all variants counted; Splash measured 29 Oct 2026, Omni 2.0 on 30 Oct 2026; charts excluded)",
        "columns": [
          "Measure",
          "Splash",
          "Omni 2.0",
          "Change"
        ],
        "rows": [
          [
            "Component sets",
            "89",
            "62",
            "−30%"
          ],
          [
            "Variants",
            "1,351",
            "459",
            "−66%"
          ],
          [
            "Layers",
            "55,922",
            "4,105",
            "−93%"
          ],
          [
            "Layers per variant",
            "41.4",
            "8.9",
            "−78%"
          ],
          [
            "Nested instances",
            "17,579",
            "1,048",
            "−94%"
          ],
          [
            "Deepest layer tree",
            "20 levels",
            "6 levels",
            "−14 levels"
          ],
          [
            "Component properties",
            "218",
            "260",
            "+19%"
          ],
          [
            "Colours bound to tokens",
            "about 90%",
            "100%",
            "about +10 points"
          ]
        ]
      },
      {
        "type": "p",
        "text": "How I measured: one script, run on every public component set in both files. It counts every layer in every variant, starting from the variant itself, including hidden layers and everything inside nested instances, because those are layers a screen pays for. Nested instances are instances anywhere in that tree. Private building blocks count only inside the components that use them; legacy and hidden sets are left out. I mapped Splash's 89 sets onto the 38 new components, which Omni 2.0 builds from 62 sets. Charts are left out: the data visualisation was redesigned separately and isn't a like-for-like comparison."
      },
      {
        "type": "p",
        "text": "Read the 93% with care. The date pickers and the text fields held 61% of those 55,922 layers, so two families drive the headline. The median component lost 54% of its layers. Layers per variant is the fairer measure, since the number of variants changed too: 41.4 before, 8.9 after, 78% fewer."
      },
      {
        "type": "fig",
        "src": "/media/posts/rebuilding-a-design-system/body/15/value/src.webp",
        "alt": "A dot chart on a log scale of Figma layers before and after for the eight heaviest Splash components: date picker 17,417 to 360, text field 16,603 to 92, side nav 6,208 to 309, select 4,098 to 157, menu and list 3,610 to 195, button 1,314 to 616, top bar 1,207 to 25, filters 1,201 to 168",
        "width": 2800,
        "height": 1575,
        "cap": "The eight heaviest components, before and after"
      },
      {
        "type": "table",
        "caption": "The eight heaviest components in detail (before → after)",
        "columns": [
          "Component",
          "Variants",
          "Layers",
          "Layers per variant",
          "Nested instances",
          "Deepest tree"
        ],
        "rows": [
          [
            "Date picker",
            "40 → 11",
            "17,417 → 360",
            "435 → 33",
            "7,281 → 145",
            "20 → 6"
          ],
          [
            "Text field",
            "505 → 10",
            "16,603 → 92",
            "33 → 9",
            "4,209 → 20",
            "11 → 3"
          ],
          [
            "Side nav",
            "28 → 20",
            "6,208 → 309",
            "222 → 15",
            "1,576 → 96",
            "12 → 6"
          ],
          [
            "Select",
            "180 → 12",
            "4,098 → 157",
            "23 → 13",
            "1,008 → 34",
            "7 → 6"
          ],
          [
            "Menu & list",
            "61 → 7",
            "3,610 → 195",
            "59 → 28",
            "1,144 → 56",
            "13 → 3"
          ],
          [
            "Button",
            "134 → 118",
            "1,314 → 616",
            "9.8 → 5.2",
            "435 → 174",
            "6 → 2"
          ],
          [
            "Top bar",
            "41 → 1",
            "1,207 → 25",
            "29 → 25",
            "391 → 10",
            "14 → 4"
          ],
          [
            "Filters",
            "13 → 12",
            "1,201 → 168",
            "92 → 14",
            "369 → 46",
            "12 → 6"
          ]
        ]
      },
      {
        "type": "h",
        "text": "What got bigger, and why?"
      },
      {
        "type": "p",
        "text": "Six of the 38 components have more layers than before. Not one of them is an accident; in each case the new component does more than the old one did."
      },
      {
        "type": "table",
        "caption": "The components that grew (layers, before → after)",
        "columns": [
          "Component",
          "Layers",
          "Change",
          "Why"
        ],
        "rows": [
          [
            "Badge",
            "8 → 25",
            "+212%",
            "It took over Splash's separate label tag (label, count, dot) and gained neutral, success and warning: 4 → 15 variants. Layers per variant fell from 2.0 to 1.7."
          ],
          [
            "Link",
            "54 → 126",
            "+133%",
            "Sizes, neutral styles and a focus state: 9 → 24 variants. Layers per variant fell from 6.0 to 5.2."
          ],
          [
            "Value indicator",
            "90 → 147",
            "+63%",
            "A new KPI strip that holds two to four indicators, which the new screens needed."
          ],
          [
            "Banner",
            "26 → 36",
            "+38%",
            "Success and warning, plus an optional description, action and close. Layers per variant fell from 13 to 9."
          ],
          [
            "Notifications",
            "85 → 88",
            "+4%",
            "The avatar and badge inside each item are now real components."
          ],
          [
            "Table",
            "5 → 144",
            "n/a",
            "Splash had no table components of its own, only two small helpers; tables came from a separate library. Omni 2.0 has a header cell, a cell, a tree cell and a row."
          ]
        ]
      },
      {
        "type": "p",
        "text": "The table's baseline isn't a real one, so its percentage means nothing. Leaving it out moves the total by 0.2 points. Layers per variant also went up on pagination (its arrows are full buttons now), the stepper (each variant is a whole three- to five-step flow) and the tile (it now holds slots). And there are 19% more component properties, on purpose: options that used to be separate variants became switches on one."
      },
      {
        "type": "h",
        "text": "Did it hold up on real screens?"
      },
      {
        "type": "p",
        "text": "A week after the first build, agents rebuilt nine representative screens from the new designs using library components only. 95.1% of their layers (5,777 of 6,075) sit inside library instances; the rest are layout frames. A separate reviewer agent checked each rebuild against the original, and the gaps they found went back into the library."
      },
      {
        "type": "p",
        "text": "Then the first existing product screen moved over. An AI agent rebuilt it from the new library in about 19 minutes, including the fixes after a first review. It went from 2,704 layers to 1,417, and from 780 instances of the old libraries to 517, every one from Omni 2.0, none detached. It isn't like-for-like: the new frame is a different size, a few original elements weren't carried over, some cards were assembled by hand, and the agent logged ten gaps in the library. And it's one screen, so read it as an anecdote, not a benchmark."
      },
      {
        "type": "p",
        "text": "The review of that screen by the person who runs that part of the product was the useful part. Most of the seven remarks were about copy the agent had made up without knowing the domain, not about components. The lesson: before a migration, collect a short screen brief. What the screen is for, how its objects nest, the words its users use, the one action that matters, and the screen widths people really have."
      },
      {
        "type": "h",
        "text": "Why structure matters when AI builds the screens"
      },
      {
        "type": "p",
        "text": "Omni 2.0 doesn't stop at Figma. By 1 December every component also existed in code as a web component, with React and Angular wrappers generated from the same source, and a JSON Schema per component for an AI agent to read when it assembles screens. A validator checks what such an agent writes against the tokens and the rules. Wiring it into the product is still in progress, so this part is a bet, not a result. What I built for that agent, and what worked so far, is in [Your design system has a new user: an AI agent](/insights/design-system-for-ai-agents)."
      },
      {
        "type": "p",
        "text": "This is where I expect the simplification to pay twice. A component with three variant properties and options named in plain words is something an agent can read from a schema and use correctly. Four hundred and thirty-two combinations of an input field aren't. I saw the same in code when I [vibe-coded a large app](/insights/can-you-vibe-code-a-real-app): foundations set early are what the agent could build on."
      },
      {
        "type": "h",
        "text": "What other teams can take from it"
      },
      {
        "type": "ol",
        "items": [
          "Measure before you build, with one script for the old file and the new. Without a baseline, \"simpler\" is an opinion.",
          "Count layers per variant, not only totals. Totals reward deleting variants; per variant shows whether each component got simpler.",
          "Cap variant properties at three. Everything else becomes a boolean, a text property or a swap.",
          "Bind everything to tokens, then let a script check it, not a reviewer.",
          "Let some numbers grow, and say why. Coverage the product needs is worth layers.",
          "Say no to one-off values. Ask the screen to change before you add a token for it."
        ]
      },
      {
        "type": "h",
        "text": "What these numbers don't say"
      },
      {
        "type": "ul",
        "items": [
          "They are a snapshot. Omni 2.0 was measured the day after its first full build, on 30 October 2026. It has grown since, with variants added for real screens, and I haven't measured it again.",
          "Layers measure structure, not usability or speed. I haven't timed designers or developers, so I don't claim either got faster.",
          "Some of the drop is scope that moved, not only simpler structure. The top bar's product bar and client pickers moved to tabs and the side nav, and the empty state's seven drawn illustrations became one swappable icon.",
          "Charts are left out of every figure above."
        ]
      },
      {
        "type": "p",
        "text": "If your design system has grown its own 17,000-layer date picker, this is work I do: an audit of what's there, the numbers, and a system your designers, developers and agents can actually use."
      }
    ]
  },
  "why-startup-websites-look-the-same": {
    "slug": "why-startup-websites-look-the-same",
    "seo": {
      "title": "Why startup sites look the same: 60 homepages — melon studio",
      "description": "60 new startup homepages run through an open-source AI-design detector: which tells it found, the defaults they share, and how to look less generic.",
      "canonical": "https://melon.studio/insights/why-startup-websites-look-the-same",
      "ogImage": "https://melon.studio/insights/why-startup-websites-look-the-same/og.jpg"
    },
    "theme": {
      "bg": "oklch(10.6% 0.0434 29.23)",
      "fg": "oklch(100% 0 0)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": false,
    "title": "I looked at 60 new startup homepages. They're fine. That's the problem.",
    "excerpt": "I ran an open-source AI-design detector and my own scripts over 60 new startup homepages, mostly from Y Combinator's 2026 batches. Few trip many tells, most share the same handful of defaults. Here is what I'd change first.",
    "author": "Piotr Brzeziński",
    "updated": {
      "dateTime": "2026-12-14",
      "label": "14 Dec 2026"
    },
    "heroImage": {
      "src": "/media/posts/why-startup-websites-look-the-same/image/src.webp",
      "alt": "A grid of identical white plaster web-page tiles on red, one of them black, beside \"They’re fine. That’s the problem.\"",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "web-design",
      "name": "Website Design"
    },
    "nextSlug": "how-much-does-a-website-cost",
    "body": [
      {
        "type": "p",
        "text": "By the measure of an AI-design detector, most new startup homepages are fine. On 4 December 2026 I ran Adrian Krebs's open-source detector, which checks a page for 14 design patterns typical of AI-generated sites, over 60 of them: the median page tripped 2, 37 tripped two or fewer and only 4 tripped five or more. That is close to what Krebs found on Show HN launches. The sameness sits where the detector doesn't look: 58 of the 60 are built in code rather than a site builder, 34 of them on Next.js; 25 name Y Combinator on the first screen; 29 ask you to book a demo, a call or a meeting."
      },
      {
        "type": "p",
        "text": "The 60 are a random draw from a list of young US software startups I put together in November. 58 went through Y Combinator, 53 of them in its 2026 batches, and 9 have announced a funding round, so read this as \"new startup homepages\", not \"funded startups\". I don't name, link or show any of them. Every number about the 60 pages was counted by software, not rated by eye, and how I counted is at the end."
      },
      {
        "type": "h",
        "text": "Key findings"
      },
      {
        "type": "ol",
        "items": [
          "The median homepage tripped 2 of the detector's 14 AI-design patterns: 37 of the 60 tripped two or fewer, and only 4 tripped five or more.",
          "Gradients were the most common pattern, on 26 of the 60 homepages.",
          "58 of the 60 homepages are built in code rather than a site builder, 34 of them on Next.js.",
          "25 of the 60 name Y Combinator on the first screen.",
          "29 of the 60 ask the visitor to book a demo, a call or a meeting."
        ]
      },
      {
        "type": "p",
        "text": "How to cite: Piotr Brzeziński, \"I looked at 60 new startup homepages. They're fine. That's the problem.\", melon studio, 4 December 2026, https://melon.studio/insights/why-startup-websites-look-the-same. The data: 60 new startup homepages, mostly from Y Combinator's 2026 batches, checked with Adrian Krebs's open-source detector design-slop-cop (14 patterns) at 1,440 px on 4 December 2026."
      },
      {
        "type": "table",
        "caption": "AI design patterns per homepage: 60 startup homepages (design-slop-cop, 14 patterns, 4 December 2026) and 1,590 Show HN launches (Krebs, 16 patterns, April 2026)",
        "columns": [
          "Patterns found",
          "60 startup homepages",
          "1,590 Show HN launches"
        ],
        "rows": [
          [
            "None or one",
            "23 (38%)",
            "46%"
          ],
          [
            "Two or three",
            "25 (42%)",
            "32%"
          ],
          [
            "Four or more",
            "12 (20%)",
            "22%"
          ],
          [
            "Five or more",
            "4 (7%)",
            "—"
          ]
        ]
      },
      {
        "type": "q",
        "text": "A decent website now costs almost nothing to make. Looking like everyone else still costs you something."
      },
      {
        "type": "h",
        "text": "Which AI design tells did the detector find?"
      },
      {
        "type": "p",
        "text": "The tells people quote most barely show up. Four pages use a purple or violet button, none puts emoji in its navigation, none puts a coloured stripe on its cards. What does show up are quieter defaults: gradients, dark pages with grey text, frosted panels, a headline with one word set apart, and an FAQ at the bottom."
      },
      {
        "type": "table",
        "caption": "How often each design-slop-cop pattern fired on 60 startup homepages at 1,440 px (4 December 2026)",
        "columns": [
          "Pattern",
          "What it looks for",
          "Homepages (of 60)"
        ],
        "rows": [
          [
            "Gradients",
            "Gradient backgrounds, or gradient-filled text",
            "26"
          ],
          [
            "Dark with grey text",
            "A dark page or section with muted grey body text",
            "18"
          ],
          [
            "FAQ accordion",
            "A collapsible FAQ near the bottom of the page",
            "18"
          ],
          [
            "Headline font mix",
            "One headline word set apart by colour, italic or a second typeface",
            "16 (10 by colour alone)"
          ],
          [
            "Glassmorphism",
            "Frosted, translucent panels",
            "14"
          ],
          [
            "Centred hero in Inter",
            "A centred hero set in Inter or another default sans",
            "8"
          ],
          [
            "Numbered steps",
            "A \"1 · 2 · 3\" how-it-works row",
            "5"
          ],
          [
            "Stat banner",
            "A row of big numbers (\"10K+ users\")",
            "5"
          ],
          [
            "Templated display font",
            "Space Grotesk, Instrument Serif, Fraunces and similar as the heading or main face",
            "5"
          ],
          [
            "Purple accent",
            "Indigo or violet buttons and links",
            "4"
          ],
          [
            "Coloured glow",
            "A coloured shadow behind buttons or cards",
            "4"
          ],
          [
            "Headline badge",
            "A pill label right above the headline",
            "2"
          ],
          [
            "Accent stripe",
            "A coloured stripe along a card's edge",
            "0"
          ],
          [
            "Emoji navigation",
            "Navigation links that start with an emoji",
            "0"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Two of these rules are narrower than their names. The badge rule counts only a short pill or small-caps label just above the headline, and not one inside a link or a button: it fired on 2 pages, while 25 name Y Combinator somewhere on their first screen. And \"centred hero in Inter\" needs both the centring and the font: plenty of these pages centre their headline in something else."
      },
      {
        "type": "p",
        "text": "A low score isn't always a sign of craft either. Six of the 13 pages that tripped nothing are a few sentences long, with little on them to flag."
      },
      {
        "type": "h",
        "text": "What do new startup homepages have in common?"
      },
      {
        "type": "p",
        "text": "The detector looks for decoration. Here the sameness is in the decisions underneath: what the site is built with, what the first screen says and what it asks you to do. I counted those with my own scripts, from what each page shows a visitor."
      },
      {
        "type": "table",
        "caption": "What 60 startup homepages share at 1,440 px (my scripts; measured on 4 December or 14 November 2026, as marked)",
        "columns": [
          "Trait",
          "Homepages (of 60)",
          "Measured"
        ],
        "rows": [
          [
            "Built in code, not on a site builder",
            "58: Next.js 34, Astro 8, Vite 5, Remix 2, SvelteKit 1, hand-written 8",
            "4 Dec"
          ],
          [
            "Built on Webflow (none on Framer or WordPress)",
            "2",
            "4 Dec"
          ],
          [
            "\"Agent\" or \"agents\" in the copy",
            "34 (12 in the headline)",
            "4 Dec"
          ],
          [
            "\"Book a demo\", \"book a call\" or \"book a meeting\"",
            "29",
            "4 Dec"
          ],
          [
            "Names Y Combinator on the first screen",
            "25",
            "4 Dec"
          ],
          [
            "Names Claude Code, Cursor or Codex",
            "14",
            "4 Dec"
          ],
          [
            "Light first screen",
            "38",
            "14 Nov"
          ],
          [
            "No coloured button on the first screen (black, white or grey only)",
            "31",
            "14 Nov"
          ],
          [
            "Headline centred",
            "33 of the 59 with a headline",
            "14 Nov"
          ],
          [
            "Headline set in Inter or Geist",
            "15 of the 59 with a headline",
            "14 Nov"
          ],
          [
            "A strip of logos that scrolls on its own",
            "14",
            "14 Nov"
          ]
        ]
      },
      {
        "type": "p",
        "text": "None of these is wrong on its own. Next.js is a sound choice (I build in it too, and [compared it with Webflow, Framer and WordPress](/insights/webflow-framer-wordpress-or-nextjs) in another post). A Y Combinator line is real proof, and a call is how a lot of B2B software gets sold. The trouble is that they come together. Of the six first-screen traits in the table (a light screen, a centred headline, no coloured button, a Y Combinator line, a demo to book, \"agents\"), 39 of the 60 pages carry at least three and only 6 carry one or none. A centred sentence about agents, a black button, a line about who backed it: open five of these from a list in five tabs and it's hard to say which one you're on."
      },
      {
        "type": "h",
        "text": "Why do so many startup websites look the same?"
      },
      {
        "type": "p",
        "text": "Because they start from the same defaults. 49 of these 60 companies list a team of five or fewer, and nearly all of them build the site in code, mostly on the same few frameworks. Some of the parts they build with can be counted from outside: the HTTP Archive found shadcn/ui, a popular component library, on 123,921 sites in its October 2026 crawl, nearly three times as many as a year earlier. That is not a count of AI-made sites, since plenty of people use shadcn/ui by hand, but it shows how many sites now start from the same parts."
      },
      {
        "type": "p",
        "text": "Krebs saw the same pattern on Show HN. Of 1,590 launches he scored in April 2026, 22% had four or more of his 16 patterns, 32% had two or three and 46% one or none. His verdict is the fairest one I've read: \"Is this bad? Not really, just uninspired.\" My sample lands in nearly the same place with the 14-pattern version of his tool, which is why I wouldn't call these pages careless. They are what the defaults produce. Where an AI agent needs your decisions instead of its defaults is what [my retro of a vibe-coded app](/insights/can-you-vibe-code-a-real-app) is about."
      },
      {
        "type": "p",
        "text": "The best-known clichés are rare here: purple buttons on 4 pages, emoji menus on none. What these pages share is quieter, which is why a newer template won't fix it. It only swaps one set of defaults for another."
      },
      {
        "type": "h",
        "text": "Is looking like everyone else actually a problem?"
      },
      {
        "type": "p",
        "text": "Not always. Conventions help people read a page: a headline, a button, a row of logos and an FAQ are familiar for a reason. For a developer tool, a dark page with a terminal tells the right reader \"this is for you\" faster than anything original would. Nobody loses a deal over a gradient."
      },
      {
        "type": "p",
        "text": "The cost is somewhere else. A homepage has a few seconds to say what the product does and why this company is the one to buy it from. When the first screen is a centred sentence about agents, a black button and an abstract picture, a buyer learns the category but not the product, and there's nothing to remember you by when they compare you with the next tab. The detector can't see that, and I didn't try to count it by script, but it is the first thing I check on any homepage: is the product itself on the first screen?"
      },
      {
        "type": "h",
        "text": "What would I change first?"
      },
      {
        "type": "p",
        "text": "Not the colours. On a page like the typical one above, I'd make these changes, in this order:"
      },
      {
        "type": "ol",
        "items": [
          "Put the real product on the first screen: a screenshot, a short loop or a working piece of the interface, cropped to the moment that shows what it does. Not a 3D render, not a glowing gradient.",
          "Write the headline in your buyer's words, about their problem. \"Agents\" is on 34 of these 60 pages; what your buyer needs done is more specific than that.",
          "Make one deliberate type or colour decision that is yours, and hold it everywhere: a typeface the rest of your batch doesn't use, a button colour that isn't black. One decision held consistently does more than five effects.",
          "Swap generic proof for specific proof. A YC line and a logo strip say who backed you and who tried you. A result from a customer, in their numbers and their words, says what you did for them.",
          "Ask for the step your buyer is ready for. If people can start on their own, let them; keep \"book a demo\" for the buyers who need a call.",
          "Run the detector on your own page. It's free and takes a minute. Read what it flags as questions, not faults: a gradient you chose on purpose is fine.",
          "Look at the first screen on a phone too. Everything here was measured on a 1,440 px desktop."
        ]
      },
      {
        "type": "h",
        "text": "When doesn't it matter?"
      },
      {
        "type": "p",
        "text": "When the page isn't meant to sell yet. A company in stealth, a waitlist before launch or a page that exists for investors and hires doesn't need a point of view on typography; six of the pages with no tells at all are a few sentences long, and that is a fair choice. And for developer tools, the conventions of the genre are a signal in themselves. It starts to matter when strangers arrive from an email, a launch or a search and have to decide in a few seconds whether you're the one."
      },
      {
        "type": "h",
        "text": "How I counted"
      },
      {
        "type": "ul",
        "items": [
          "The sample: 60 homepages drawn at random, with a fixed seed, from a list of young US software startups I put together in November 2026. 58 went through Y Combinator (53 in its 2026 batches, 5 in earlier ones), 2 didn't, and 9 have announced a round.",
          "The detector: [design-slop-cop](https://github.com/AdrianKrebs/design-slop-cop) by Adrian Krebs (MIT licence), the version on GitHub of 7 July 2026, which has 14 patterns. I ran it unchanged, with its own command, once per page (node check.js address --json), on 4 December 2026 between 19:40 and 19:43 CET. It loads each page once in headless Chromium at 1,440 × 900 px and reads the page's elements and styles. Krebs puts its false positives at 5–10%, from about 150 sites he checked by hand; I didn't re-check them. His Show HN figures used 16 patterns, and not quite the same ones, so the comparison is close, not like for like.",
          "My own counts on 4 December: one more load of each page at the same size, reading what it shows. The framework comes from its signature in the page's code (\"hand-written\" means none was found). \"Names Y Combinator on the first screen\" means the words appear as text in the top 900 px, so a badge that is only a logo isn't counted. The phrases were counted anywhere on the page.",
          "The 14 November counts come from an earlier pass over the same 60 pages, with screenshots and computed styles. A light first screen has an average brightness of at least 0.4 on a 0–1 scale; a coloured button is a saturated one among the first screen's buttons; the scrolling logo strip is an endless animation that moves four or more images. Pages may have changed since.",
          "No ratings: nothing here is a score for how good a page looks."
        ]
      },
      {
        "type": "p",
        "text": "If your homepage is one of the fine ones, I design and build websites in Next.js, from $10,000; what that includes is on [the website design page](/services/web-design), and [what a website costs in 2027](/insights/how-much-does-a-website-cost) covers the rest of the market. Send me your address through [the contact form](/contact) and I reply within one working day with the step that fits."
      },
      {
        "type": "h",
        "text": "Sources"
      },
      {
        "type": "ul",
        "items": [
          "[Adrian Krebs: Scoring Show HN submissions for AI design patterns (Apr 2026)](https://www.adriankrebs.ch/blog/design-slop/)",
          "[design-slop-cop on GitHub (MIT)](https://github.com/AdrianKrebs/design-slop-cop)",
          "[HTTP Archive: Technology Report](https://httparchive.org/reports/techreport/landing)",
          "[Dixi: The AI website look, measured (HTTP Archive data pulled 17 Nov 2026)](https://www.dixi.agency/blog/why-ai-websites-look-the-same)"
        ]
      }
    ]
  },
  "how-much-does-a-website-cost": {
    "slug": "how-much-does-a-website-cost",
    "seo": {
      "title": "SaaS website cost in 2027: real prices — melon studio",
      "description": "What a startup or SaaS marketing site costs in 2027, by stage and by who builds it, from published price lists, plus running costs and my own prices.",
      "canonical": "https://melon.studio/insights/how-much-does-a-website-cost",
      "ogImage": "https://melon.studio/insights/how-much-does-a-website-cost/og.jpg"
    },
    "theme": {
      "bg": "oklch(10.6% 0.0434 29.23)",
      "fg": "oklch(100% 0 0)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": false,
    "title": "How much does a startup or SaaS website cost in 2027? Real prices",
    "excerpt": "Published prices for startup and SaaS marketing sites by funding stage, what studios charge for fixed packages, what makes a startup site different, what a site costs after launch, and my own prices.",
    "author": "Piotr Brzeziński",
    "updated": {
      "dateTime": "2026-12-15",
      "label": "15 Dec 2026"
    },
    "heroImage": {
      "src": "/media/posts/how-much-does-a-website-cost/image/src.webp",
      "alt": "\"Website cost in 2027\" in white on blue, its W in blackletter",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "web-design",
      "name": "Website Design"
    },
    "nextSlug": "webflow-framer-wordpress-or-nextjs",
    "body": [
      {
        "type": "p",
        "text": "A marketing site for a software startup costs about $3,000–10,000 before a seed round, $10,000–25,000 at seed and $25,000–75,000 at Series A, by one studio's published 2026 guide. Fixed packages from Webflow studios start at $25,000 for five pages, and one solo designer sells a three-week marketing site for $9,000. Mine start at $10,000 for a site designed and built in Next.js, and every price is on [my services page](/services)."
      },
      {
        "type": "p",
        "text": "I first wrote this guide for websites in general on 1 December 2026, then rewrote it for the people who ask me most often: founders of software startups. Each figure has its source at the end and was checked on its page in late November or December 2026. Read them as ranges, not quotes: two sites with the same number of pages can differ fivefold in price."
      },
      {
        "type": "table",
        "caption": "Startup and SaaS marketing site prices (USD, checked November–December 2026)",
        "columns": [
          "Site",
          "Price",
          "Time",
          "Source"
        ],
        "rows": [
          [
            "Pre-seed, about 5 core pages",
            "$3,000–10,000",
            "3–6 weeks",
            "[Orbix](https://www.orbix.studio/blogs/saas-website-design-cost)"
          ],
          [
            "Seed, 5–15 pages with a blog",
            "$10,000–25,000",
            "6–10 weeks",
            "[Orbix](https://www.orbix.studio/blogs/saas-website-design-cost)"
          ],
          [
            "Series A, case studies and CRM integrations",
            "$25,000–75,000",
            "8–14 weeks",
            "[Orbix](https://www.orbix.studio/blogs/saas-website-design-cost)"
          ],
          [
            "Solo designer, marketing site on existing branding",
            "$9,000",
            "3 weeks",
            "[Ebaq Design](https://www.ebaqdesign.com/blog/website-redesign-cost)"
          ],
          [
            "Webflow studio, 5 pages and 1 CMS collection, fixed",
            "$25,000",
            "4–6 weeks",
            "[Upspire Labs](https://www.upspirelabs.com/sprints/webflow-website-sprint)"
          ],
          [
            "Webflow studio, new build with strategy and copy",
            "From $35,000",
            "Not stated",
            "[Flowout](https://www.flowout.com/pricing)"
          ],
          [
            "Landing page only",
            "$500–2,000 freelancer; $2,000–10,000 agency",
            "Not stated",
            "[Wavespace](https://www.wavespace.agency/blog/landing-page-design-cost)"
          ],
          [
            "SaaS product (MVP), design only",
            "$8,000–18,000 freelancer; $15,000–40,000 boutique agency",
            "Not stated",
            "[ParallelHQ](https://www.parallelhq.com/blog/mvp-design-cost)"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Watch what a page means by \"SaaS website\". Some guides price the marketing site, others the whole product with accounts and billing. For that, the estimates [Webstacks](https://www.webstacks.com/blog/how-much-does-a-saas-website-cost) collects put an MVP at $50,000–150,000. Everything above except the last row is the marketing site: the pages that explain the product and get someone to sign up or book a call."
      },
      {
        "type": "h",
        "text": "What makes a startup site different from any other website?"
      },
      {
        "type": "p",
        "text": "In December I measured 60 new startup homepages, most of them from Y Combinator's 2026 batches. 58 were built in code rather than on a site builder, 34 of them on Next.js, and 29 asked the visitor to book a demo, a call or a meeting. The full study is in [this post](/insights/why-startup-websites-look-the-same). On sites like these, most of the money goes into a few things:"
      },
      {
        "type": "ul",
        "items": [
          "Showing the product. Real screens or a short demo, kept current as the product changes, take more design time than a stock illustration.",
          "The pricing page. Plans, a comparison table and the questions buyers ask before they pay make it one of the hardest pages on the site to get right.",
          "The path to a call or a sign-up. A booking tool, a CRM and analytics events that tell you which page brought a lead each add design, build and testing.",
          "Who edits it after launch. If the team ships a changelog, case studies or posts every week, the CMS has to be shaped around that, which takes longer to set up and saves time every week after.",
          "Speed and accessibility from day one. Patching them after launch costs more than building them in."
        ]
      },
      {
        "type": "h",
        "text": "Why does one website cost five times more than another?"
      },
      {
        "type": "p",
        "text": "The price is time, and time follows scope. Ten pages built from three layouts cost less than five pages that each need their own. Copy matters too: who writes it, who supplies the screenshots, and whether there is an old site to migrate, with redirects so the search traffic it earned isn't lost. Then design depth: a tidy template, or art direction, motion and a type system made for you. The last one is where most of the difference between two quotes hides. If the design calls for real-time 3D, check first [where WebGPU runs and when WebGL is still enough](/insights/webgpu-the-future-of-web-applications)."
      },
      {
        "type": "h",
        "text": "Freelancer, studio or agency, what's the difference in price?"
      },
      {
        "type": "p",
        "text": "Mostly the number of people and the layers between you and the work. A freelancer bills their own hours. A studio adds a project manager and usually a separate designer and developer. An agency adds account management, strategy and more people in every meeting. On a big, multi-team project that structure earns its keep. On the marketing site of a ten-person startup it mostly makes the project slower."
      },
      {
        "type": "p",
        "text": "Hourly rates show the same spread. Published benchmarks put senior freelance product designers in the US at $100–175 an hour, and US and EU agencies at $150–300. UK freelance UX designers averaged £452 a day in 2025. Whoever you pick, ask who will actually do the work, and look at sites that person made."
      },
      {
        "type": "h",
        "text": "What does a website cost after launch?"
      },
      {
        "type": "p",
        "text": "Less than the build, but it doesn't stop. The usual items, with published prices:"
      },
      {
        "type": "ul",
        "items": [
          "A domain: about $12 a year for a .com, at [Porkbun](https://porkbun.com/tld/com) for example.",
          "Hosting: $10–50 a month for a small site; managed WordPress hosting starts at $28 a month at [WP Engine](https://wpengine.com/plans/), billed yearly.",
          "A site builder's plan, if you use one: Webflow's Premium site plan is $25 a month billed yearly, and once the site is in your own Webflow Workspace each person who edits content needs a seat, from $15 a month. Framer Pro is $30 a month billed yearly, plus $20 a month for each editor.",
          "Ongoing design and build: maintenance plans for small sites start around $50–200 a month, and a studio team for new pages and campaigns, like Flowout's, from $5,000 a month."
        ]
      },
      {
        "type": "p",
        "text": "None of these is large alone. Together, over three years, they can add up to a real share of what the build cost, so ask for them in the quote instead of finding them on your card later."
      },
      {
        "type": "h",
        "text": "How do I read a website quote?"
      },
      {
        "type": "ol",
        "items": [
          "Is it a fixed fee or an estimate? An estimate in hours moves; a fixed fee for a written scope doesn't.",
          "Which pages and templates are in it, and how many rounds of changes.",
          "Who writes the copy and who supplies the product screenshots. If it's you, plan the time.",
          "Who owns what at the end: the code, the design files, the hosting and the domain should be in your name.",
          "The launch: redirects from the old site, analytics, speed and accessibility checks.",
          "After the launch: how long fixes are free, and what further work costs.",
          "Whether the amount is net or includes VAT, and when you pay."
        ]
      },
      {
        "type": "p",
        "text": "A fair price still doesn't make a site work. What it has to do for you is in [how website design attracts clients](/insights/how-does-modern-website-design-attract-more-clients)."
      },
      {
        "type": "h",
        "text": "What do I charge?"
      },
      {
        "type": "p",
        "text": "I'm one senior designer who also builds, so there is no project manager or handover in the price, and I built this site in Next.js myself. That puts me above the typical freelancer and at the low end of the studio packages above. Every price is public:"
      },
      {
        "type": "table",
        "caption": "My prices (USD, net, before any VAT)",
        "columns": [
          "Service",
          "Price",
          "Time",
          "More"
        ],
        "rows": [
          [
            "Website & product audit",
            "$3,000, fixed",
            "About a week",
            "[The audit](/services/audit)"
          ],
          [
            "Product sprint",
            "From $8,000",
            "2–4 weeks",
            "[SaaS product design](/services/saas-product-design)"
          ],
          [
            "Website, designed and built in Next.js",
            "From $10,000",
            "4–8 weeks",
            "[Website design](/services/web-design)"
          ],
          [
            "Brand & website",
            "From $15,000",
            "6–10 weeks",
            "[Services](/services)"
          ],
          [
            "Monthly plans",
            "From $3,200 a month (6 days a month)",
            "Monthly, a month's notice",
            "[Fractional product designer](/services/fractional-product-designer)"
          ]
        ]
      },
      {
        "type": "p",
        "text": "\"From\" is the lowest fixed fee for a small, clear scope. After a 20-minute call you get a fixed fee for your scope in writing, before any work starts. If you go ahead with a project within two months of an audit, the whole audit fee comes off it. A project is paid half at the start and half at launch. Sites I've designed, like [oneDynamics](/work/onedynamics) and [All Aces Games](/work/allaces-games), are on [my work page](/work)."
      },
      {
        "type": "h",
        "text": "How much should a startup budget for its website?"
      },
      {
        "type": "p",
        "text": "Start from what the site has to do in the next twelve months. Testing an idea needs a landing page, not a site. A company that sells to other companies usually needs a marketing site on a CMS, and with a senior person or a small studio that lands in the low tens of thousands of dollars. Add the running costs above for at least three years, and some of your own time for the copy and the screenshots, which is the part that most often makes a project late."
      },
      {
        "type": "h",
        "text": "Webflow or Next.js for a SaaS site?"
      },
      {
        "type": "p",
        "text": "Webflow if your marketing team wants to build new pages without a developer. Next.js if the site lives next to the product, shares its components or has to be very fast, and someone technical will be around after launch. The longer answer, with Framer and WordPress and their running costs, is in [this comparison](/insights/webflow-framer-wordpress-or-nextjs)."
      },
      {
        "type": "h",
        "text": "How long does a startup website take?"
      },
      {
        "type": "p",
        "text": "Four to ten weeks for most of the sites in the table. A fixed five-page package runs 4–6 weeks, and Series A sites with case studies and integrations 8–14. Mine take 4–8 weeks, and what most often stretches that is waiting for copy and screenshots."
      },
      {
        "type": "h",
        "text": "Is a landing page enough before a funding round?"
      },
      {
        "type": "p",
        "text": "Often, yes. One page that says what the product does and for whom, and shows a real screen, does more for an investor than five thin pages. A bigger site pays back once you sell to customers who compare vendors."
      },
      {
        "type": "h",
        "text": "Why do studio prices differ so much for the same five pages?"
      },
      {
        "type": "p",
        "text": "Because the pages are the smallest part of the work. Strategy, copy, a migration with redirects and the CMS set-up are what separate a $9,000 site from a $35,000 one. Ask each studio which of these is in its price."
      },
      {
        "type": "p",
        "text": "Planning a site for next year? Send me the address of the current one or two sentences about the new one through [the contact form](/contact). I reply within one working day with the step that fits."
      },
      {
        "type": "h",
        "text": "Sources"
      },
      {
        "type": "ul",
        "items": [
          "[Orbix Studio: SaaS website design cost (updated Dec 3, 2026)](https://www.orbix.studio/blogs/saas-website-design-cost)",
          "[Ebaq Design: How much does a website redesign cost? (Nov 23, 2026)](https://www.ebaqdesign.com/blog/website-redesign-cost)",
          "[Webstacks: How much does a SaaS website cost (Jan 14, 2026)](https://www.webstacks.com/blog/how-much-does-a-saas-website-cost)",
          "[Upspire Labs: Webflow website sprint](https://www.upspirelabs.com/sprints/webflow-website-sprint)",
          "[Flowout pricing](https://www.flowout.com/pricing)",
          "[Wavespace: Landing page design cost (Nov 2026)](https://www.wavespace.agency/blog/landing-page-design-cost)",
          "[ParallelHQ: MVP design cost (Jul 2026)](https://www.parallelhq.com/blog/mvp-design-cost)",
          "[knowledgelib.io: Freelance contractor rate benchmarks 2026](https://knowledgelib.io/business/industry-benchmarks/freelance-contractor-rate-benchmarks-2026/2026)",
          "[YunoJuno: UX freelancer rates report](https://www.yunojuno.com/freelancer-rates-report/ux-contractor-rates)",
          "[Webflow pricing](https://webflow.com/pricing)",
          "[Webflow: Introducing client seats](https://webflow.com/updates/client-seats)",
          "[Framer pricing](https://www.framer.com/pricing)",
          "[Porkbun: .com domain](https://porkbun.com/tld/com)",
          "[WP Engine plans](https://wpengine.com/plans/)"
        ]
      }
    ]
  },
  "webflow-framer-wordpress-or-nextjs": {
    "slug": "webflow-framer-wordpress-or-nextjs",
    "seo": {
      "title": "Webflow, Framer, WordPress or Next.js in 2027? — melon studio",
      "description": "Webflow, Framer, WordPress or Next.js with Payload CMS: running costs over three years, editing, speed, ownership and lock-in, and when each one fits.",
      "canonical": "https://melon.studio/insights/webflow-framer-wordpress-or-nextjs",
      "ogImage": "https://melon.studio/insights/webflow-framer-wordpress-or-nextjs/og.jpg"
    },
    "theme": {
      "bg": "oklch(95.7% 0.008 36.55)",
      "fg": "oklch(10.6% 0.0434 29.23)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": true,
    "title": "Webflow, Framer, WordPress or Next.js? How to choose your website stack in 2027",
    "excerpt": "Four ways to build a company website, compared on what they cost over three years, who edits the content, speed and lock-in, and which one I pick for which site.",
    "author": "Piotr Brzeziński",
    "updated": {
      "dateTime": "2026-12-01",
      "label": "1 Dec 2026"
    },
    "heroImage": {
      "src": "/media/posts/webflow-framer-wordpress-or-nextjs/image/src.webp",
      "alt": "\"Webflow vs Framer vs WordPress vs Next.js\" in white on black, its W in blackletter",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "web-design",
      "name": "Website Design"
    },
    "nextSlug": "redefining-navigation-for-interact-saas",
    "body": [
      {
        "type": "p",
        "text": "For most company and startup sites that are meant to grow, I recommend Next.js with Payload CMS: you own the code, pay no licence per seat or per site, and the editing panel holds exactly what your team edits. WordPress is still a good choice when it's built lean, and Framer is fine for a small site that has to go live quickly. Webflow rarely makes sense to me: not because of its plan's price, but because of what it costs in total, from a specialist's build to the seats and add-ons, while you still rent the site instead of owning it."
      },
      {
        "type": "p",
        "text": "That is an opinion, so here are the numbers behind it, checked on the platforms' own pricing pages on 30 November 2026. I build in Next.js and WordPress myself, and small sites in Framer with partner developers. I no longer take on Webflow builds."
      },
      {
        "type": "table",
        "caption": "The four stacks side by side (USD, November 2026; speed: the share of mobile sites passing Core Web Vitals, HTTP Archive, October 2026)",
        "columns": [
          "Stack",
          "Platform cost over 3 years",
          "Who edits content",
          "Speed",
          "Ownership",
          "The right pick when"
        ],
        "rows": [
          [
            "Next.js + Payload CMS",
            "$0 for the code (MIT); hosting from $720 (Vercel Pro), plus a database",
            "Anyone you invite, in a panel built around your content; no seat fees",
            "37% across the market; the typical build, not the ceiling",
            "Yours. Code in your repository, hosting you choose",
            "A company or startup site that will grow, change and maybe turn into product"
          ],
          [
            "WordPress",
            "About $1,000 for managed hosting (WP Engine), plus plugin licences",
            "Anyone, in the familiar WordPress admin",
            "49% across the market; a lean build passes easily",
            "Yours, if the theme is custom and the hosting in your name",
            "A content-heavy site, a team that already knows WordPress, a tight budget"
          ],
          [
            "Framer",
            "$1,080 (Pro); +$720 per extra editor and per extra language",
            "Editors at $20 a month each, on the canvas",
            "72%",
            "Rented. The site lives on Framer's hosting",
            "A landing page or a small marketing site that has to launch fast"
          ],
          [
            "Webflow",
            "$900 (Premium); +$324 per extra language; in your own Workspace, +$540 per editor seat",
            "Free client seats while the site sits in your agency's Workspace; paid seats in your own",
            "72%",
            "Rented. Code export leaves the CMS behind",
            "A team that already runs on Webflow and wants to stay there"
          ]
        ]
      },
      {
        "type": "p",
        "text": "The cost column covers one site in one language, billed yearly, without the design and the build. The plan is the smallest part of the bill, so here is the whole of it: the build, then three years of platform for a site with three people editing it and two extra languages."
      },
      {
        "type": "table",
        "caption": "How the three-year totals add up (USD, list prices billed yearly, 30 November 2026)",
        "columns": [
          "Stack",
          "Build (published ranges)",
          "Platform, 3 years, one editor",
          "Platform, 3 years, 3 editors and 2 extra languages"
        ],
        "rows": [
          [
            "Next.js + Payload CMS",
            "$5,000–25,000 for a landing page; my websites from $10,000",
            "Vercel Pro $20 × 36 = $720, plus a database",
            "$720, plus a database; editors and languages cost nothing more"
          ],
          [
            "WordPress",
            "$1,000–5,000 for a landing page",
            "WP Engine $28 × 36 = $1,008; ACF PRO $49 × 3 = $147; $1,155 in all",
            "$1,155, plus a translation plugin"
          ],
          [
            "Framer",
            "$1,000–6,000 for a landing page",
            "Pro $30 × 36 = $1,080",
            "($30 + 3 × $20 editors + 2 × $20 languages) × 36 = $130 × 36 = $4,680"
          ],
          [
            "Webflow",
            "$1,500–8,000 for a landing page; a studio's marketing site $15,000–25,000",
            "Premium $25 × 36 = $900",
            "In your own Workspace, ($25 + 3 × $15 seats + 2 × $9 languages) × 36 = $88 × 36 = $3,168; code export needs a Core Workspace plan, +$19 × 36 = $684"
          ]
        ]
      },
      {
        "type": "p",
        "text": "On paper Framer costs more a year than Webflow. In total it's the other way round for the sites each one suits: a small Framer site is quick to build and cheap to change, with no code to maintain, while a Webflow site needs a specialist to build, then a plan, seats and add-ons, and still can't be taken with you. Next.js costs the most up front and the least after, and the code is yours."
      },
      {
        "type": "h",
        "text": "Why do you recommend Next.js with Payload for most sites?"
      },
      {
        "type": "p",
        "text": "Because it's the only one of the four where nothing stands between you and your site. The code sits in your repository, the content in your database, and you can move both to another host or another developer whenever you like. Next.js is MIT-licensed, and so is Payload: no licence, no seat fees, no per-site plans."
      },
      {
        "type": "p",
        "text": "Payload installs straight into a Next.js app, so the site and its CMS are one project. It works with Postgres, MongoDB or SQLite and runs anywhere Next.js runs: Vercel, any Node host, your own server. The editing panel is built from the content model I define for your site, so your team sees \"Case studies\" and \"Team members\", not a generic page builder. Languages are part of the open-source code, with no limit on how many."
      },
      {
        "type": "p",
        "text": "It also grows: the site can gain a customer area or a calculator without a rebuild."
      },
      {
        "type": "p",
        "text": "And it's not a side project. Figma bought Payload in June 2025 and said it would remain open source. Since October 2026 it's built into Figma Make. The one change to note: Payload's own cloud hosting isn't taking new projects, so you host it on Vercel or anywhere else."
      },
      {
        "type": "h",
        "text": "What does Next.js cost that the others don't?"
      },
      {
        "type": "p",
        "text": "The build. Next.js needs a developer, and it costs more up front: one agency's published ranges for a landing page are $5,000–25,000 on Next.js against $1,500–8,000 on Webflow and $1,000–6,000 on Framer. You pay that once; the licences on the rented platforms you pay every month. It also needs looking after: the framework and its packages get updates, just as a WordPress site does."
      },
      {
        "type": "p",
        "text": "Speed isn't automatic either. In HTTP Archive's October 2026 data, 37% of Next.js sites and 49% of WordPress sites pass Core Web Vitals on mobile, against 72% on Webflow and Framer. Those are market-wide averages: they describe the typical build, not what the platform can do. Next.js also runs heavy apps and shops, and many WordPress sites carry the theme and plugin piles I come back to below, while Webflow and Framer limit what a page can load. A carefully built WordPress or Next.js site passes easily."
      },
      {
        "type": "p",
        "text": "This site is built in Next.js, and in PageSpeed Insights' field data from real visitors on desktop (28 days to 30 November 2026) it passes the Core Web Vitals assessment, with LCP 1.6 s, INP 146 ms and CLS 0. The two WooCommerce stores I built most recently, for the furniture companies Dominova and GS Meble (one sells to the HoReCa trade, the other to retail customers), are built the same way, with speed as a requirement from the first brief. Speed is in the build, so ask for it in the scope."
      },
      {
        "type": "h",
        "text": "Why doesn't Webflow make sense for most sites?"
      },
      {
        "type": "p",
        "text": "It's a capable tool, and the plan's price isn't the problem: Premium, the plan for a site with a CMS, is $25 a month billed yearly. The problem is everything around it, which adds up to more than the sticker suggests:"
      },
      {
        "type": "ul",
        "items": [
          "The build. A Webflow site needs a Webflow specialist, and studios that publish their prices start a marketing site at $15,000 and charge $25,000 for five pages and one CMS collection: the price of a custom build, without the custom code.",
          "Seats and languages. While the site sits in your agency's Webflow Workspace, your team edits on free client seats, but the site lives in someone else's account. Move it into your own and each person who edits content needs a Limited seat, $15 a month billed yearly, and every extra language is $9 a month and more.",
          "Lock-in. Code export needs a paid Workspace plan and gives you the pages without the CMS: your collections come out separately, as data to rebuild somewhere else.",
          "A CMS that's a whole design tool. Webflow puts its designer, workspace, roles and plans in front of people who mostly need to change a headline or add a blog post."
        ]
      },
      {
        "type": "h",
        "text": "Is WordPress still a good choice in 2027?"
      },
      {
        "type": "p",
        "text": "Yes, when it's built with care. WordPress still runs about 38% of all websites, and its admin is the one your marketing team has most likely used before. Its bad name comes from bloated themes and piles of plugins, not from WordPress itself. Patchstack counted 11,334 new WordPress vulnerabilities in 2025: 91% in plugins, 9% in themes, and 6 in the core."
      },
      {
        "type": "p",
        "text": "So the recipe is simple: a lean custom theme, a handful of plugins you actually need, sensible managed hosting, and someone who applies the updates. Built that way, WordPress is cheap to run and easy to hand over. Built from an all-in-one theme and a pile of plugins, it's slow and a security worry."
      },
      {
        "type": "h",
        "text": "When is Framer the right choice?"
      },
      {
        "type": "p",
        "text": "For a small site that has to be live next week. A landing page for a launch, a simple marketing site, a campaign. Framer is quick to design in, its sites are fast on mobile, and Pro costs $30 a month billed yearly."
      },
      {
        "type": "p",
        "text": "It also costs little in total. A Framer site is built and changed on a canvas, with no code to maintain, so the build is short and later changes are cheap; the plan's monthly price is most of what you pay."
      },
      {
        "type": "p",
        "text": "It runs out of room as the site grows. Pro holds 150 pages and 2,500 CMS items before you pay for add-ons, each editor costs $20 a month, and anything with real logic, an account or a connection to your product goes beyond what it's for. The site also stays on Framer's hosting. Start there if speed to launch matters most, and plan the move before the site outgrows it."
      },
      {
        "type": "h",
        "text": "When would I still pick Webflow or Framer?"
      },
      {
        "type": "ul",
        "items": [
          "Your team already runs its sites on Webflow, knows it well and has no developer. Moving would cost more than staying.",
          "The site is a landing page or a short campaign, and it will be gone or rebuilt within a year. Framer wins on speed to launch.",
          "Designers on your team want to change layouts themselves, not only content, and accept the monthly price for that.",
          "There's nobody to look after a codebase, and nobody you want to pay to."
        ]
      },
      {
        "type": "h",
        "text": "How do I choose for my own site?"
      },
      {
        "type": "p",
        "text": "Ask three questions. Who will edit the site, and how many of them? Will it need more languages, or features beyond pages? And do you want to own it outright, or rent it for as long as it lives? Several editors, languages or features point to Next.js with Payload, or a lean WordPress. A small site that has to launch now points to Framer."
      },
      {
        "type": "p",
        "text": "Not sure which fits yours? I design and build websites in Next.js, and the price starts at $10,000 on [my services page](/services); what's included is on [the website design page](/services/web-design). Send me a few lines about your site through [the contact form](/contact) and I'll tell you which stack I'd use, even if it isn't mine to build."
      },
      {
        "type": "h",
        "text": "Sources"
      },
      {
        "type": "ul",
        "items": [
          "[Webflow pricing](https://webflow.com/pricing)",
          "[Webflow: Simplified plans and updated pricing (May 2026)](https://webflow.com/blog/simplified-plans-and-updated-pricing-2026)",
          "[Webflow: Introducing client seats](https://webflow.com/updates/client-seats)",
          "[Webflow help: Seats, roles and permissions](https://help.webflow.com/hc/en-us/articles/33961273067411-Seats-roles-and-permissions-overview)",
          "[Webflow help: How do I export my Webflow site code? (CMS content is not included)](https://help.webflow.com/hc/en-us/articles/33961386739347-How-do-I-export-my-Webflow-site-code)",
          "[Flowout pricing](https://www.flowout.com/pricing)",
          "[Upspire Labs: Webflow website sprint](https://www.upspirelabs.com/sprints/webflow-website-sprint)",
          "[Framer pricing](https://www.framer.com/pricing)",
          "[Framer: AI credits, simpler plans and lower prices (Jun 2026)](https://www.framer.com/blog/ai-credits-simpler-plans-and-lower-prices/)",
          "[Figma: Payload joins Figma (Jun 2025)](https://www.figma.com/blog/payload-joins-figma/)",
          "[Figma: Websites with Payload in Figma Make (Oct 2026)](https://www.figma.com/blog/websites-with-payload-in-figma/)",
          "[Payload licence (MIT)](https://github.com/payloadcms/payload/blob/main/LICENSE.md)",
          "[Payload docs: installation](https://payloadcms.com/docs/getting-started/installation)",
          "[Payload docs: deployment](https://payloadcms.com/docs/production/deployment)",
          "[Payload docs: localization](https://payloadcms.com/docs/configuration/localization)",
          "[Payload has joined Figma](https://payloadcms.com/payload-has-joined-figma)",
          "[Vercel Pro plan](https://vercel.com/docs/plans/pro-plan)",
          "[Next.js licence (MIT)](https://github.com/vercel/next.js/blob/canary/license.md)",
          "[W3Techs: WordPress usage (Nov 2026)](https://w3techs.com/technologies/details/cm-wordpress)",
          "[Patchstack: State of WordPress Security in 2026](https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/)",
          "[WP Engine plans](https://wpengine.com/plans/)",
          "[Wavespace: Landing page design cost (Nov 2026)](https://www.wavespace.agency/blog/landing-page-design-cost)",
          "[HTTP Archive: Core Web Vitals by technology, October 2026](https://cdn.httparchive.org/v1/cwv?technology=Webflow,Framer%20Sites,WordPress,Next.js&geo=ALL&rank=ALL&start=2026-10-01&end=2026-10-01)"
        ]
      }
    ]
  },
  "redefining-navigation-for-interact-saas": {
    "slug": "redefining-navigation-for-interact-saas",
    "seo": {
      "title": "SaaS navigation redesign: menu + breadcrumbs — melon studio",
      "description": "A SaaS navigation concept for IPG's Interact: the menu merged with the breadcrumbs, grouped as Mine, Make, Manage, in dark and light themes.",
      "canonical": "https://melon.studio/insights/redefining-navigation-for-interact-saas",
      "ogImage": "https://melon.studio/insights/redefining-navigation-for-interact-saas/og.jpg"
    },
    "theme": {
      "bg": "oklch(95.7% 0.008 36.55)",
      "fg": "oklch(10.6% 0.0434 29.23)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": true,
    "title": "SaaS navigation redesign: merging the menu with breadcrumbs",
    "excerpt": "As part of the broader redesign initiative for Interact, an industry-leading SaaS for media planning and campaign management, I was responsible for creating one of the three conceptual directions.",
    "author": "Piotr Brzeziński",
    "updated": {
      "dateTime": "2026-12-15",
      "label": "15 Dec 2026"
    },
    "heroImage": {
      "src": "/media/posts/redefining-navigation-for-interact-saas/image/src.webp",
      "alt": "Interact's new side navigation beside its dark-mode home screen",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "saas-product-design",
      "name": "SaaS Product Design"
    },
    "nextSlug": "webgpu-the-future-of-web-applications",
    "body": [
      {
        "type": "h",
        "text": "Overview"
      },
      {
        "type": "p",
        "text": "As part of the broader redesign initiative for Interact, an industry-leading SaaS for media planning and campaign management, I was responsible for creating one of the three conceptual directions. My focus was on rethinking navigation to improve usability, scalability, and visual clarity while making better use of available space."
      },
      {
        "type": "table",
        "caption": "The project in brief",
        "columns": [
          "Item",
          "Detail"
        ],
        "rows": [
          [
            "Product",
            "Interact, IPG Mediabrands' platform for designing and optimizing media plans"
          ],
          [
            "My role",
            "Product designer in the core design team; one of three concept directions"
          ],
          [
            "When",
            "Q1 2025"
          ],
          [
            "Status",
            "A redesign concept with a clickable prototype, not a shipped product"
          ],
          [
            "Screens",
            "Login, Home with an AI assistant, the Design Console, the Budget Optimizer"
          ],
          [
            "Navigation",
            "Breadcrumb trail, a main menu with search on ⌘K, client and market selectors"
          ],
          [
            "System",
            "Shared components set in Geist; dark and light themes from the same color variables"
          ]
        ]
      },
      {
        "type": "h",
        "text": "Challenge"
      },
      {
        "type": "p",
        "text": "The legacy navigation system had become cluttered and inconsistent as new features were added over time. Traditional layouts – vertical sidebars or horizontal top menus – both consumed valuable space and limited scalability."
      },
      {
        "type": "p",
        "text": "The challenge I set out to solve was: How can we design a navigation system that feels modern, scalable, and space-efficient, while still helping users stay oriented in complex workflows?"
      },
      {
        "type": "p",
        "text": "A short video walks through the redesigned Home: [Interact Home Redesign on Vimeo](https://vimeo.com/1124930418)."
      },
      {
        "type": "h",
        "text": "Approach: Navigation Through Breadcrumbs"
      },
      {
        "type": "p",
        "text": "Instead of relying solely on vertical or horizontal navigation patterns, I experimented with combining primary navigation and breadcrumbs into a single system. This approach created a hybrid model where the breadcrumb trail not only indicated the user’s location but also served as the main navigation path."
      },
      {
        "type": "fig",
        "src": "/media/posts/redefining-navigation-for-interact-saas/body/7/value/src.webp",
        "alt": "Interact's Final Budget Allocation screen in dark mode, with the breadcrumb trail as its navigation along the top",
        "width": 1600,
        "height": 900,
        "cap": "Approach: Navigation Through Breadcrumbs"
      },
      {
        "type": "h",
        "text": "How does the breadcrumb navigation work?"
      },
      {
        "type": "p",
        "text": "The trail at the top of every screen is the main way around. Each step in it is clickable, so from a plan in the Budget Optimizer one click takes you back to the Design Console. The first step opens the main menu over the current screen. There every console is grouped by what you do with it, Mine, Make, Manage and Other, with search on ⌘K for people who know where they're going. Client and market selectors sit in the same bar, because in media planning almost every view depends on them."
      },
      {
        "type": "p",
        "text": "Inside a console the trail carries on into the work itself. The Design Console lays out the planning path, Client Setup, Audience, Media Strategy, Plan Investment and Activate, next to activity and tasks, so the trail always says which step of which plan you are in."
      },
      {
        "type": "table",
        "caption": "The three patterns I compared, and why the breadcrumb won",
        "columns": [
          "Pattern",
          "Space",
          "Deep hierarchies",
          "What it costs"
        ],
        "rows": [
          [
            "Vertical sidebar",
            "Takes a column on every screen",
            "Handles them with nested groups",
            "Less room for dense tables and charts"
          ],
          [
            "Horizontal top menu",
            "Takes a row",
            "Runs out of room as sections are added",
            "Hard to grow with the product"
          ],
          [
            "Breadcrumb as navigation",
            "Shares the row with the page title",
            "Each level adds a step to the trail",
            "The menu is one click away instead of always open"
          ]
        ]
      },
      {
        "type": "h",
        "text": "Key advantages of this approach"
      },
      {
        "type": "ul",
        "items": [
          "Space efficiency: Without a bulky sidebar or top menu, the screen space goes to the core workflows.",
          "Clarity & context: The trail always shows where you are in the hierarchy, and each step in it takes you back.",
          "Scalability: A deeper level of the product adds a step to the trail instead of another menu.",
          "Simplicity: One lighter system to learn, for new and advanced users alike."
        ]
      },
      {
        "type": "p",
        "text": "By merging navigation with orientation, I was able to create a system that felt both modern and intuitive — aligning well with SaaS usability standards."
      },
      {
        "type": "fig",
        "src": "/media/posts/redefining-navigation-for-interact-saas/body/11/value/src.webp",
        "alt": "Interact's home screen in light mode: the breadcrumb navigation, the Mine, Make and Manage consoles and an AI assistant panel",
        "width": 1600,
        "height": 900,
        "cap": "Light Mode Support"
      },
      {
        "type": "h",
        "text": "Research & Analysis"
      },
      {
        "type": "ul",
        "items": [
          "Benchmarked navigation patterns from SaaS leaders like Notion, Figma, and Salesforce.",
          "Conducted a heuristic review of Interact’s existing platform.",
          "Synthesized insights from stakeholder listening sessions."
        ]
      },
      {
        "type": "p",
        "text": "Finding: Users needed quicker access to workflows, while the business needed a navigation model that could grow with the platform."
      },
      {
        "type": "h",
        "text": "Ideation & Exploration"
      },
      {
        "type": "ul",
        "items": [
          "Sketched multiple navigation patterns (sidebar, top bar, search-first).",
          "Explored hybrid systems combining breadcrumbs with navigation.",
          "Facilitated internal workshops to discuss trade-offs in discoverability, scalability, and space efficiency."
        ]
      },
      {
        "type": "h",
        "text": "Concept Development"
      },
      {
        "type": "ul",
        "items": [
          "Built high-fidelity prototypes of the breadcrumb-based navigation model.",
          "Designed adaptive interactions: clickable breadcrumb elements, hover previews, and shortcuts.",
          "Ensured consistency with the emerging design system."
        ]
      },
      {
        "type": "h",
        "text": "Feedback & Iteration"
      },
      {
        "type": "ul",
        "items": [
          "Shared prototypes with Product, Engineering, and Marketing stakeholders.",
          "Collected structured feedback and iterated on usability details (labels, spacing, hover states).",
          "Refined the breadcrumb navigation to handle deep hierarchies smoothly."
        ]
      },
      {
        "type": "h",
        "text": "Did it ship?"
      },
      {
        "type": "p",
        "text": "No. My navigation was one of three concept directions, and none of it went into the product. It wasn't tested with users either, so there are no results to report. This post is about the idea and how it works, not about an outcome."
      },
      {
        "type": "fig",
        "src": "/media/posts/redefining-navigation-for-interact-saas/body/24/value/src.webp",
        "alt": "The navigation menu opened from the breadcrumb, with its Mine, Make and Manage sections, beside a task list for a Nike campaign",
        "width": 1600,
        "height": 900,
        "cap": "Key Features"
      },
      {
        "type": "h",
        "text": "Design System & Prototyping"
      },
      {
        "type": "p",
        "text": "Beyond navigation, I also ensured that the concept was fully prototyped and tokenized to demonstrate how it could scale consistently:"
      },
      {
        "type": "ul",
        "items": [
          "Dark & Light Mode Support: The prototype works in both modes, making the product more accessible and adaptable to user preferences.",
          "Design Tokens: Colors, typography, and spacing were tokenized, ensuring easy implementation and long-term maintainability.",
          "Interactive Prototype: Every interaction was built out, so stakeholders could experience the navigation and visual system in context."
        ]
      },
      {
        "type": "p",
        "text": "You can explore [the live prototype in Figma](https://www.figma.com/proto/1AXWHMWFvxlLNu7QCIBmk1/Round-2---New-DS-Concepts---Piotr?page-id=12%3A204375&node-id=2133-384870&starting-point-node-id=2133%3A384870)."
      },
      {
        "type": "h",
        "text": "What did the concept deliver?"
      },
      {
        "type": "ul",
        "items": [
          "A navigation without a permanent side panel, so dense screens like the Budget Optimizer get the full width.",
          "One model for very different modules: a conversational Home, a step-based console and a data-heavy optimizer.",
          "A direction I called Gridline, with three principles: a monolithic structure inspired by cubes and grids, navigation that is always present but never in the way, and high information density.",
          "A tokenized prototype in dark and light themes, with clickable flows from the login to an expanded budget scenario.",
          "A phased path to introduce it: the new navigation first, then the core components, then everything else."
        ]
      },
      {
        "type": "p",
        "text": "What it shows is how separate modules could work as one product."
      },
      {
        "type": "h",
        "text": "Reflection"
      },
      {
        "type": "p",
        "text": "This project taught me the value of challenging default patterns. Instead of choosing between vertical or horizontal navigation, I explored how navigation could work differently, by merging it with breadcrumbs. The whole concept, beyond the navigation, is in [the Interact case study](/work/ipg-interact)."
      },
      {
        "type": "p",
        "text": "If your product has outgrown its navigation, that's the kind of work I do in [SaaS product design](/services/saas-product-design), and a [design system](/services/design-systems) is what keeps a change like this consistent across every screen."
      }
    ]
  },
  "webgpu-the-future-of-web-applications": {
    "slug": "webgpu-the-future-of-web-applications",
    "seo": {
      "title": "WebGPU vs WebGL in 2027: support and use — melon studio",
      "description": "WebGPU support by browser and platform in December 2026, what it adds over WebGL, three.js and Figma in production, and when WebGL 2 is still enough.",
      "canonical": "https://melon.studio/insights/webgpu-the-future-of-web-applications",
      "ogImage": "https://melon.studio/insights/webgpu-the-future-of-web-applications/og.jpg"
    },
    "theme": {
      "bg": "oklch(95.7% 0.008 36.55)",
      "fg": "oklch(10.6% 0.0434 29.23)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": true,
    "title": "WebGPU in 2027: where it runs, and when WebGL is still enough",
    "excerpt": "WebGPU has shipped in every major browser since I first wrote about it. Where it runs in December 2026, what it adds over WebGL, who uses it in production, and how this site's WebGL motion is built.",
    "author": "Piotr Brzeziński",
    "updated": {
      "dateTime": "2026-12-15",
      "label": "15 Dec 2026"
    },
    "heroImage": {
      "src": "/media/posts/webgpu-the-future-of-web-applications/image/src.webp",
      "alt": "A white plaster browser window with a plaster ribbon flowing out of its screen in a wave, on near-black, beside \"WebGPU or WebGL?\"",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "web-design",
      "name": "Website Design"
    },
    "nextSlug": "what-does-a-properly-designed-filter-system-look-like",
    "body": [
      {
        "type": "p",
        "text": "When I first wrote this post in October 2024, WebGPU was something you followed. Two years later it is on by default in Chrome and Edge on Windows, macOS, ChromeOS and most Android phones, in Safari 26 on the Mac, iPhone, iPad and Vision Pro, and in Firefox on Windows and the Mac. The gaps left are Linux and Firefox on Android. The big libraries speak it too, and three.js falls back to WebGL 2 on its own when a browser can't."
      },
      {
        "type": "p",
        "text": "I rewrote the post in December 2026 against current sources, listed at the end. The old version called WebGPU experimental and promised things like multi-GPU support that it doesn't deliver in practice, so those lines are gone."
      },
      {
        "type": "h",
        "text": "What is WebGPU?"
      },
      {
        "type": "p",
        "text": "WebGPU is the browser API for the graphics card that comes after WebGL. It is built the way modern GPUs work, on Direct3D 12, Metal and Vulkan underneath, it has its own shader language, WGSL, and it adds compute shaders: programs that use the GPU for work that isn't drawing, such as physics, particles or running a machine-learning model in the page."
      },
      {
        "type": "h",
        "text": "Which browsers support WebGPU in December 2026?"
      },
      {
        "type": "table",
        "caption": "WebGPU by browser and platform (gpuweb implementation status, last edited 2 October 2026)",
        "columns": [
          "Browser",
          "Platform",
          "Status"
        ],
        "rows": [
          [
            "Chrome, Edge",
            "Windows, macOS, ChromeOS",
            "On by default since version 113"
          ],
          [
            "Chrome, Edge",
            "Android 12+",
            "On since 121 for ARM, Qualcomm and Intel GPUs; Imagination GPUs on Android 16+ since 139"
          ],
          [
            "Chrome, Edge",
            "Linux",
            "Intel Gen12+ since 144, NVIDIA on Wayland since 147, other set-ups behind a flag"
          ],
          [
            "Safari",
            "macOS, iOS, iPadOS, visionOS",
            "On by default in version 26"
          ],
          [
            "Firefox",
            "Windows",
            "On since 141 (July 2025)"
          ],
          [
            "Firefox",
            "macOS",
            "Apple Silicon on macOS 26 since 145, all macOS versions since 147"
          ],
          [
            "Firefox",
            "Linux, Android",
            "Nightly or behind a flag; Mozilla expects both in 2026"
          ]
        ]
      },
      {
        "type": "h",
        "text": "What changed since 2024?"
      },
      {
        "type": "ul",
        "items": [
          "Safari and Firefox shipped it. Safari 26 turned WebGPU on across Apple's platforms, and Firefox followed on Windows and then the Mac. Google's web.dev called it supported in all major browsers in November 2025.",
          "three.js got a WebGPU renderer. WebGPURenderer uses WebGPU where the browser has it and a WebGL 2 backend where it doesn't, and its forceWebGL option forces the fallback for testing.",
          "Figma moved its renderer to WebGPU. Its engineers kept their GLSL shaders as the source, convert them to WGSL, and can switch a session back to WebGL when WebGPU fails. The rollout took about a year: faster on some devices, the same on others, slower on none.",
          "AI in the browser runs on it. ONNX Runtime and Transformers.js use WebGPU to run models on the visitor's own GPU, and Babylon.js, PlayCanvas and Unity support it too."
        ]
      },
      {
        "type": "h",
        "text": "WebGPU vs WebGL, what is actually different?"
      },
      {
        "type": "table",
        "caption": "WebGL 2 and WebGPU side by side",
        "columns": [
          "Aspect",
          "WebGL 2",
          "WebGPU"
        ],
        "rows": [
          [
            "Model",
            "OpenGL ES 3.0, one global state machine",
            "Direct3D 12, Metal and Vulkan underneath; explicit pipelines and command buffers"
          ],
          [
            "Shaders",
            "GLSL",
            "WGSL"
          ],
          [
            "Compute shaders",
            "None",
            "Yes"
          ],
          [
            "Reach",
            "Every current browser on every platform",
            "The table above; Linux and Firefox on Android still patchy"
          ],
          [
            "Good for",
            "2D and 3D effects, product viewers, motion on marketing sites",
            "Heavy scenes, simulations, ML in the page, design and CAD tools"
          ]
        ]
      },
      {
        "type": "h",
        "text": "How does this site use the GPU?"
      },
      {
        "type": "p",
        "text": "melon.studio's motion runs on WebGL 2 through three.js. The project cards on the home page ride a ribbon that bends with how fast you scroll, the images in a case study move like cloth, and page transitions burn through to the next page. Building it taught me a few things that apply whichever API you pick:"
      },
      {
        "type": "ul",
        "items": [
          "One context for the page's life. Creating a WebGL context and compiling the shaders costs about 150 ms here, so it happens in an idle moment, with parallel shader compilation where the browser has it, and never on the click that needs it.",
          "Nothing draws that nobody sees. When the cards are off screen or covered, the GPU work stops, and a frame whose inputs didn't change isn't drawn again.",
          "Everything has a plain fallback. Without WebGL 2, or when someone has asked their system for reduced motion, the effects step aside and the normal images and native scrolling are there."
        ]
      },
      {
        "type": "p",
        "text": "So this site is staying on WebGL 2. None of these effects needs compute shaders, the main thing WebGPU would add here. WebGL 2 runs in every current browser, including on Linux and in Firefox on Android, where WebGPU still isn't on by default. And every effect already falls back to plain images, so nobody is left without the content."
      },
      {
        "type": "h",
        "text": "Should you use WebGPU for your project?"
      },
      {
        "type": "ol",
        "items": [
          "Start from the job. Compute, large simulations or a model running in the page are reasons to go WebGPU first. Motion and 3D on a marketing site run well on WebGL 2.",
          "Use a library that speaks both. three.js and Babylon.js let you write once and keep a WebGL path, which is what Figma built for itself.",
          "Detect, don't assume. Ask the browser for an adapter and fall back when you don't get one, as in the snippet below.",
          "Look at your own visitors. If many of them use Linux or Firefox on Android, the fallback is their main path.",
          "Keep a still version. Reduced motion, old phones and a lost GPU context all need the page to work without the effect."
        ]
      },
      {
        "type": "code",
        "text": "import { WebGPURenderer } from 'three/webgpu';\n\n// an adapter means WebGPU is really usable here\nconst adapter = navigator.gpu ? await navigator.gpu.requestAdapter() : null;\n\nconst renderer = new WebGPURenderer({\n  antialias: true,\n  forceWebGL: adapter === null, // the WebGL 2 backend otherwise\n});\nawait renderer.init();",
        "file": "Choosing the backend in three.js"
      },
      {
        "type": "h",
        "text": "Does WebGPU work on iPhone?"
      },
      {
        "type": "p",
        "text": "Yes, from iOS 26 and iPadOS 26, where Safari has it on by default. iPhones that can't update keep WebGL, which is one more reason to keep the fallback."
      },
      {
        "type": "h",
        "text": "Is WebGPU faster than WebGL?"
      },
      {
        "type": "p",
        "text": "It can be, mostly because it does less work per draw and can use compute shaders. Figma's report is the honest version: after a year of rollout, faster on some devices, the same on others, slower on none."
      },
      {
        "type": "h",
        "text": "Will WebGPU replace WebGL?"
      },
      {
        "type": "p",
        "text": "For new heavy applications it is already the default of the big engines. WebGL isn't going away soon, though: every library above still ships a WebGL path, and three.js still ships its WebGLRenderer."
      },
      {
        "type": "p",
        "text": "If you'd like motion like this on your site, built so it gives way to plain images when it should, that's part of [website design](/services/web-design), and the projects it went into are on [my work page](/work). For what a site like that costs, see [the startup and SaaS website cost guide](/insights/how-much-does-a-website-cost)."
      },
      {
        "type": "h",
        "text": "Sources"
      },
      {
        "type": "ul",
        "items": [
          "[gpuweb: WebGPU implementation status (edited Oct 2, 2026)](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status)",
          "[web.dev: WebGPU is now supported in major browsers (Nov 25, 2025)](https://web.dev/blog/webgpu-supported-major-browsers)",
          "[three.js docs: WebGPURenderer](https://threejs.org/docs/pages/WebGPURenderer.html)",
          "[Figma: Figma rendering, powered by WebGPU (Sep 18, 2025)](https://www.figma.com/blog/figma-rendering-powered-by-webgpu/)",
          "[MDN: WebGPU API](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API)"
        ]
      }
    ]
  },
  "what-does-a-properly-designed-filter-system-look-like": {
    "slug": "what-does-a-properly-designed-filter-system-look-like",
    "seo": {
      "title": "Product filter UX: a checklist for 2027 — melon studio",
      "description": "How to design product filters: AND/OR logic, counts, applied filters, the back button, mobile drawers and accessibility, from a real shop redesign.",
      "canonical": "https://melon.studio/insights/what-does-a-properly-designed-filter-system-look-like",
      "ogImage": "https://melon.studio/insights/what-does-a-properly-designed-filter-system-look-like/og.jpg"
    },
    "theme": {
      "bg": "oklch(95.7% 0.008 36.55)",
      "fg": "oklch(10.6% 0.0434 29.23)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": true,
    "title": "What does a properly designed filter system look like?",
    "excerpt": "The filter system I designed for Kinderkraft's shop, checked again in 2026 against current research: the rules a good filter system follows, a checklist, phone and accessibility details, and what carries over to SaaS tables.",
    "author": "Piotr Brzeziński",
    "updated": {
      "dateTime": "2026-12-15",
      "label": "15 Dec 2026"
    },
    "heroImage": {
      "src": "/media/posts/what-does-a-properly-designed-filter-system-look-like/image/src.webp",
      "alt": "Kinderkraft's category page with its filter dropdowns open, beside the phone filter panel",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "web-design",
      "name": "Website Design"
    },
    "nextSlug": "how-does-modern-website-design-attract-more-clients",
    "body": [
      {
        "type": "p",
        "text": "A good filter system lets people combine filters without hitting a dead end. Options inside one filter widen the results, different filters narrow them, every option shows how many products it leaves, the chosen filters stay visible and easy to remove, and the back button undoes the last change. On a phone it all lives in a drawer whose button says how many products you're about to see."
      },
      {
        "type": "p",
        "text": "Most shops still miss some of it. In Baymard's April 2026 guide, 14% of the sites they benchmark don't let you pick more than one option in a filter, 20% don't keep the applied filters visible, and 25% on desktop and 40% on mobile use unclear labels for category-specific filters."
      },
      {
        "type": "p",
        "text": "I designed this filter system for Kinderkraft's online shop, which sells strollers, car seats and other kit for children, while I was at GPD Agency, and it shipped in 2023. I updated the post in December 2026: the checklist below marks which rules were already in that design and which I'd add today, with accessibility and SaaS tables added."
      },
      {
        "type": "h",
        "text": "What was wrong with the old filters?"
      },
      {
        "type": "ol",
        "items": [
          "Too few filters. A category of 3-in-1 strollers could be filtered by price and color only, so people looking for a specific feature had to open products one by one.",
          "No counts, and filters that vanished. Nothing said how many products an option would leave, and the filters on offer depended on the products currently listed rather than on the category, so people had to clear filters to get the others back.",
          "An inconsistent layout. Filters didn't appear the same way on every page, and an empty result after filtering was easy to miss.",
          "Two ways to sort. Price and name only, with no newest or discounted first."
        ]
      },
      {
        "type": "fig",
        "src": "/media/posts/what-does-a-properly-designed-filter-system-look-like/body/5/value/src.webp",
        "alt": "The old category page for 3-in-1 strollers, with only price, color and sort filters",
        "width": 1600,
        "height": 900,
        "cap": "Old filter design"
      },
      {
        "type": "h",
        "text": "What should a filter system do? A checklist"
      },
      {
        "type": "table",
        "caption": "Filter rules, checked against Baymard and Shopify's guidance (December 2026), and where the Kinderkraft design (shipped 2023) stood",
        "columns": [
          "Rule",
          "Why",
          "In the 2023 design"
        ],
        "rows": [
          [
            "Several options per filter (checkboxes), OR inside a filter, AND between filters",
            "Picking two brands should show both, not neither",
            "Added in 2026"
          ],
          [
            "A count next to every option; options with no results disabled",
            "People see the effect before they click and never land on zero",
            "Counts in brackets"
          ],
          [
            "Applied filters visible, each removable, plus Clear all",
            "People forget what they chose and need a way back",
            "Active filters marked, with the number chosen per filter"
          ],
          [
            "Every filter or sort change updates the URL and is its own step in history",
            "The back button undoes the last filter; a link shares the view",
            "Yes"
          ],
          [
            "Ranges with a two-handle slider and typed From and To fields",
            "Sliders are fiddly; typing is exact",
            "Yes"
          ],
          [
            "Results update as you filter, with a loading state",
            "People know the list is changing",
            "A pulsing placeholder while loading"
          ],
          [
            "Chosen options repeated at the top of long lists",
            "No scrolling to find what you already picked",
            "Yes"
          ],
          [
            "The 5–10 filters that matter for this category first, the rest collapsed",
            "Strollers and car seats need different filters",
            "Partly; options were alphabetical"
          ],
          [
            "On a phone, a drawer with an apply button that shows the count",
            "Changing several filters doesn't reload the list each time",
            "Apply filtering (123)"
          ],
          [
            "Accessible by keyboard and screen reader",
            "Filters are forms, and need to work like forms",
            "Added in 2026"
          ]
        ]
      },
      {
        "type": "fig",
        "src": "/media/posts/what-does-a-properly-designed-filter-system-look-like/body/8/value/src.webp",
        "alt": "A wireframe of the new filtering: filter buttons with counts, the active filters and products loading as gradient placeholders",
        "width": 1600,
        "height": 900,
        "cap": "Key functionalities"
      },
      {
        "type": "h",
        "text": "Horizontal or vertical filters?"
      },
      {
        "type": "p",
        "text": "Horizontal filters sit above the products, so people start scanning the page from the filters and see every filter group at once. They work while there are few groups; Shopify's guideline puts the line at about five. With more, a vertical sidebar gives room to group filters into sections and subsections, and it becomes the same module as the phone version."
      },
      {
        "type": "fig",
        "src": "/media/posts/what-does-a-properly-designed-filter-system-look-like/body/11/value/src.webp",
        "alt": "A category page with a row of filter dropdowns, one open with checkboxes and product counts, and an open sort menu",
        "width": 1600,
        "height": 900,
        "cap": "Horizontal filtering"
      },
      {
        "type": "h",
        "text": "How should filters work on a phone?"
      },
      {
        "type": "p",
        "text": "In a drawer or a full-screen panel, opened by a filter button that stays in reach while you scroll. Chosen filters show as chips above the results, each with its own remove button. Changes apply when you press a button that already shows the count, such as \"Apply filtering (123)\", so the list doesn't jump after every tap. The phone mockups are the same for the horizontal and the vertical variant, and since Kinderkraft's shop already used a similar panel on phones, bringing it in meant only small changes."
      },
      {
        "type": "fig",
        "src": "/media/posts/what-does-a-properly-designed-filter-system-look-like/body/16/value/src.webp",
        "alt": "Three mobile filter screens, for color, price range and sorting, each with an Apply filtering (123) button",
        "width": 1600,
        "height": 900,
        "cap": "Mobile filtering"
      },
      {
        "type": "h",
        "text": "What makes filters accessible?"
      },
      {
        "type": "ul",
        "items": [
          "Each filter group is a fieldset with a legend, and each option a real checkbox with its label, so a screen reader reads \"Color, Black, 12 products\".",
          "The From and To fields of a range have labels, even if they are hidden visually, as Shopify's guideline asks.",
          "When the results change, the new count is announced politely through a live region, and focus stays where the person was.",
          "Every checkbox, chip and remove button is at least 24 by 24 pixels, the WCAG 2.2 AA minimum, and on a phone bigger is better.",
          "Color swatches carry the color's name, because a swatch alone tells nothing to someone who can't see it."
        ]
      },
      {
        "type": "h",
        "text": "Do the same rules apply to filters in a SaaS product?"
      },
      {
        "type": "p",
        "text": "Mostly, yes. A table of campaigns, invoices or users is a product list with more columns. The same rules hold: counts, visible chips for the active filters, the URL as the state so a filtered view can be shared. Two things matter more in a product than in a shop: saving a filtered view people come back to every day, and keeping filters in place when someone opens a row and returns. Navigation in a data-heavy product is the subject of [my Interact post](/insights/redefining-navigation-for-interact-saas)."
      },
      {
        "type": "h",
        "text": "How many filters should a category show?"
      },
      {
        "type": "p",
        "text": "As many as people use to choose in that category, with the 5–10 that matter most open and the rest collapsed. Baymard's example is Macy's app, which puts delivery or pickup, size and brand first."
      },
      {
        "type": "h",
        "text": "Should filters apply instantly or with a button?"
      },
      {
        "type": "p",
        "text": "On desktop, instantly, with a loading state. On a phone, with an apply button that shows the count, because the drawer covers the list anyway."
      },
      {
        "type": "h",
        "text": "What if a combination leaves no products?"
      },
      {
        "type": "p",
        "text": "Prevent it: show counts and disable options that would give zero. If it happens anyway, say so clearly and offer to remove the last filter rather than showing an empty grid."
      },
      {
        "type": "p",
        "text": "Filters are where a shop's information architecture meets its interface. If yours lose people, the paths through them are part of what I check in [an audit](/services/audit). Designing them for a shop is part of [website design](/services/web-design), and for the tables and views of a product, [SaaS product design](/services/saas-product-design)."
      },
      {
        "type": "h",
        "text": "Sources"
      },
      {
        "type": "ul",
        "items": [
          "[Baymard Institute: What is an ecommerce filter? UI best practices (Apr 17, 2026)](https://baymard.com/learn/ecommerce-filter-ui)",
          "[Shopify: Storefront filtering UX guidelines](https://shopify.dev/docs/storefronts/themes/navigation-search/filtering/storefront-filtering/storefront-filtering-ux)",
          "[W3C: Understanding SC 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)",
          "[MDN: aria-live](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live)"
        ]
      }
    ]
  },
  "how-does-modern-website-design-attract-more-clients": {
    "slug": "how-does-modern-website-design-attract-more-clients",
    "seo": {
      "title": "How website design wins clients in 2027 — melon studio",
      "description": "What makes a website win clients in 2027: first impressions, speed and INP, AI answers, accessibility and the EAA, with targets and tools to check.",
      "canonical": "https://melon.studio/insights/how-does-modern-website-design-attract-more-clients",
      "ogImage": "https://melon.studio/insights/how-does-modern-website-design-attract-more-clients/og.jpg"
    },
    "theme": {
      "bg": "oklch(95.7% 0.008 36.55)",
      "fg": "oklch(10.6% 0.0434 29.23)",
      "bBg": "oklch(95.7% 0.008 36.55)",
      "bFg": "oklch(10.6% 0.0434 29.23)"
    },
    "endRuled": true,
    "title": "How does modern website design attract more clients in 2027?",
    "excerpt": "What still wins clients from a website, what changed since 2024 (INP, AI answers, the European Accessibility Act), and a check you can run on your own site with the numbers to aim for.",
    "author": "Piotr Brzeziński",
    "updated": {
      "dateTime": "2026-12-15",
      "label": "15 Dec 2026"
    },
    "heroImage": {
      "src": "/media/posts/how-does-modern-website-design-attract-more-clients/image/src.webp",
      "alt": "The Maritex shop's home page before and after its redesign, in two browser windows",
      "width": 2800,
      "height": 1575
    },
    "service": {
      "slug": "web-design",
      "name": "Website Design"
    },
    "nextSlug": null,
    "body": [
      {
        "type": "p",
        "text": "A website wins clients when a stranger understands in a glance what you offer and trusts it, can act on it quickly on a phone, and finds you in the first place, now also through AI answers. Most of what I wrote here in October 2024 still holds. What changed is how speed is measured, where people discover sites, and, if you sell to consumers in the EU, the law on accessibility."
      },
      {
        "type": "p",
        "text": "I rewrote this post in December 2026. Every claim below links to its source, and the check near the end gives the number to aim for and the tool to measure it with."
      },
      {
        "type": "h",
        "text": "What still holds from 2024?"
      },
      {
        "type": "ul",
        "items": [
          "The first impression is fast. In a Google study with the University of Basel, people judged a site's look within 17 to 50 milliseconds, and they preferred designs that were simple and looked familiar for their kind of site.",
          "Clarity beats decoration. If people have to work to find what they came for, they leave. A clear structure, one main action per page and plain words do more than any effect.",
          "Mobile comes first. Google indexes and ranks the mobile version of your content, so the phone layout is the version that counts.",
          "Contrast is not a style choice. WCAG asks for at least 4.5:1 between normal text and its background and 3:1 for large text, at level AA."
        ]
      },
      {
        "type": "h",
        "text": "What changed in how speed is measured?"
      },
      {
        "type": "p",
        "text": "On March 12, 2024, Interaction to Next Paint replaced First Input Delay as a Core Web Vital. INP measures how long the page takes to respond visibly to every tap, click and key press, not just the first one. Good is 200 ms or less, alongside a Largest Contentful Paint of 2.5 seconds or less and a layout shift of 0.1 or less, all at the 75th percentile of real visits. Long JavaScript tasks are what usually push INP up, so every script on a page now has a cost you can measure."
      },
      {
        "type": "h",
        "text": "How do AI answers change how people find you?"
      },
      {
        "type": "p",
        "text": "Search now comes with AI answers: Google's AI Overviews and AI Mode, and assistants like ChatGPT and Perplexity. For Google, the rules are simpler than the hype: a page has to be indexed and eligible to show a snippet, and Google says it doesn't use llms.txt or other AI-only files, and that no special schema is needed. What helps is what always helped: pages that answer a question plainly, with facts, prices and dates a machine can quote. I publish an llms.txt on this site for the assistants that read one, and I keep the facts in it the same as on the pages."
      },
      {
        "type": "h",
        "text": "Is accessibility now a legal requirement?"
      },
      {
        "type": "p",
        "text": "The European Accessibility Act has applied since June 28, 2025 to services such as e-commerce and consumer banking, including for companies outside the EU that sell to people inside it. Micro-enterprises with fewer than 10 people and under €2 million in turnover are exempt. I'm not a lawyer; the point for design is that contrast, keyboard use, labels and readable forms are now a requirement for many shops, not a nice extra."
      },
      {
        "type": "h",
        "text": "Is a competent-looking site still enough?"
      },
      {
        "type": "p",
        "text": "In December 2026 I measured 60 new startup homepages. 58 were built in code, 34 of them on Next.js, and 29 asked visitors to book a demo, a call or a meeting. Most looked competent and much like each other. The [full study](/insights/why-startup-websites-look-the-same) is about why that sameness costs attention, and what to change first."
      },
      {
        "type": "h",
        "text": "What does that look like on a real shop?"
      },
      {
        "type": "p",
        "text": "The picture at the top of this post is my redesign of the home page for Maritex, a Polish distributor of electronic components. The old page led with a large banner, a long sidebar of product categories and a search field tucked under the banner, with the company links in the main menu. What changed, and why:"
      },
      {
        "type": "table",
        "caption": "Maritex's home page before and after my redesign",
        "columns": [
          "Before",
          "After",
          "Why"
        ],
        "rows": [
          [
            "Search under the banner",
            "Search in the header, \"Czego szukasz?\" (What are you looking for?)",
            "People who know the part number find it without scrolling"
          ],
          [
            "A long sidebar of categories",
            "All products and Manufacturers in the header, popular categories as a row of icons under the banner",
            "The first screen gets the width, and the common paths stay one click away"
          ],
          [
            "Nothing about the company's scale on the first screens",
            "A band saying Maritex is an authorized distributor of over 500 manufacturers",
            "Says plainly who you are buying from"
          ],
          [
            "News cards in a two-column grid",
            "New products in a carousel, each with its manufacturer's logo",
            "New stock reads by brand at a glance"
          ],
          [
            "About, Careers and Contact in the main menu",
            "Knowledge, Help, Contact, About and Careers in a slim top bar, with shortcuts to tools, services and knowledge lower down",
            "The main menu is for shopping; the company pages stay easy to find"
          ]
        ]
      },
      {
        "type": "h",
        "text": "How do I check my own website?"
      },
      {
        "type": "table",
        "caption": "A 2027 website check (targets from Google and W3C, December 2026)",
        "columns": [
          "What",
          "Target",
          "How to check"
        ],
        "rows": [
          [
            "The first screen",
            "Says what you do, for whom, and the one next step",
            "Show it to someone outside your company for a few seconds and ask"
          ],
          [
            "Largest Contentful Paint",
            "2.5 s or less",
            "PageSpeed Insights, or the Core Web Vitals report in Search Console"
          ],
          [
            "Interaction to Next Paint",
            "200 ms or less",
            "PageSpeed Insights (field data), Search Console"
          ],
          [
            "Cumulative Layout Shift",
            "0.1 or less",
            "PageSpeed Insights, Search Console"
          ],
          [
            "Text contrast",
            "4.5:1, or 3:1 for large text",
            "Lighthouse, or any contrast checker"
          ],
          [
            "Tap targets",
            "At least 24 by 24 px (WCAG 2.2 AA)",
            "Lighthouse and a real phone"
          ],
          [
            "Indexing",
            "Key pages indexed, no nosnippet on them",
            "The Pages report in Search Console"
          ],
          [
            "Mobile",
            "Everything works on a phone, forms included",
            "Your own phone, on a slow connection"
          ]
        ]
      },
      {
        "type": "h",
        "text": "Do I need llms.txt for AI search?"
      },
      {
        "type": "p",
        "text": "Not for Google, which says it doesn't use it. It costs little to publish for the assistants that may read it, so treat it as a small extra, never as a replacement for clear pages."
      },
      {
        "type": "h",
        "text": "How fast does my website need to be?"
      },
      {
        "type": "p",
        "text": "Fast enough to pass the three Core Web Vitals for at least three quarters of real visits: LCP 2.5 s, INP 200 ms, CLS 0.1. Lab scores in Lighthouse help you find problems; the field data is what Google uses."
      },
      {
        "type": "h",
        "text": "Does the European Accessibility Act apply to my website?"
      },
      {
        "type": "p",
        "text": "If you sell e-commerce or other covered services to consumers in the EU and you are bigger than a micro-enterprise, most likely yes, wherever you are based. Ask a lawyer for your case; an accessibility audit shows how far your site is from WCAG 2.2 AA."
      },
      {
        "type": "p",
        "text": "Planning a new site or a redesign? [Website design](/services/web-design) covers each of these steps, from structure to the build checked against the design. If you want to know where your current site stands first, start with [an audit](/services/audit). What a site costs is in [the startup and SaaS website cost guide](/insights/how-much-does-a-website-cost), and the sites I've designed are on [my work page](/work)."
      },
      {
        "type": "h",
        "text": "Sources"
      },
      {
        "type": "ul",
        "items": [
          "[Google Research: Users love simple and familiar designs (2012)](https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/)",
          "[Google Search Central: Mobile-first indexing best practices](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing)",
          "[W3C: Understanding SC 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)",
          "[W3C: Understanding SC 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)",
          "[web.dev: INP becomes a Core Web Vital on March 12](https://web.dev/blog/inp-cwv-march-12)",
          "[web.dev: Web Vitals](https://web.dev/articles/vitals)",
          "[web.dev: Interaction to Next Paint (INP)](https://web.dev/articles/inp)",
          "[Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)",
          "[European Commission: European Accessibility Act](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en)",
          "[iubenda: Guide to the European Accessibility Act (updated Mar 19, 2026)](https://www.iubenda.com/en/help/179096-eaa-compliance)"
        ]
      }
    ]
  }
};

export const INSIGHT_DETAIL_SLUGS = ALL_INSIGHTS_ARTICLES.map((a) => a.slug);

export function getInsightArticleDetail(slug: string): InsightArticleDetail | undefined {
  return INSIGHT_ARTICLE_DETAILS[slug];
}

export function getInsightListingMeta(slug: string): InsightIndexArticle | undefined {
  return ALL_INSIGHTS_ARTICLES.find((a) => a.slug === slug);
}

export function getNextInsightArticle(slug: string): {
  detail: InsightArticleDetail;
  meta: InsightIndexArticle;
} | null {
  const idx = ALL_INSIGHTS_ARTICLES.findIndex((a) => a.slug === slug);
  if (idx === -1 || idx >= ALL_INSIGHTS_ARTICLES.length - 1) return null;
  const nextMeta = ALL_INSIGHTS_ARTICLES[idx + 1];
  const nextDetail = INSIGHT_ARTICLE_DETAILS[nextMeta.slug];
  if (!nextDetail) return null;
  return { detail: nextDetail, meta: nextMeta };
}

export function getPrevInsightArticle(slug: string): {
  detail: InsightArticleDetail;
  meta: InsightIndexArticle;
} | null {
  const idx = ALL_INSIGHTS_ARTICLES.findIndex((a) => a.slug === slug);
  if (idx <= 0) return null;
  const prevMeta = ALL_INSIGHTS_ARTICLES[idx - 1];
  const prevDetail = INSIGHT_ARTICLE_DETAILS[prevMeta.slug];
  if (!prevDetail) return null;
  return { detail: prevDetail, meta: prevMeta };
}
