export interface InsightPost {
  slug: string;
  dateTime: string;
  dateLabel: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  href: string;
  homeImage: string;
  thumb: string;
  thumbAlt: string;
}

export const INSIGHT_POSTS: readonly InsightPost[] = [
  {
    slug: "fractional-product-designer",
    dateTime: "2026-12-15",
    dateLabel: "15 Dec 2026",
    title: "Fractional product designer: what it costs and when it works",
    excerpt:
      "What a fractional product designer costs, from public rate benchmarks and marketplace listings, what a month of the work looks like in a two-year engagement, and when a project or a full-time hire is the better buy.",
    category: "Pricing",
    readTime: "10 min read",
    href: "/insights/fractional-product-designer",
    homeImage: "/media/posts/fractional-product-designer/homeImage/src.webp",
    thumb: "/media/thumbs/posts/fractional-product-designer.06b17d5e.webp",
    thumbAlt:
      'A round white plaster wheel on a worn wooden board, one wedge cut out and lifted onto a small brass stand, on red, beside "What a fractional designer costs"',
  },
  {
    slug: "how-much-does-a-ux-audit-cost",
    dateTime: "2026-12-15",
    dateLabel: "15 Dec 2026",
    title: "How much does a UX audit cost in 2027? Published prices, and mine",
    excerpt:
      "Published UX audit prices for 2027, from AI tools to enterprise studios, what makes one audit cost ten times another, what my fixed $3,000 audit checks, and when an audit is a waste of money.",
    category: "Pricing",
    readTime: "8 min read",
    href: "/insights/how-much-does-a-ux-audit-cost",
    homeImage: "/media/posts/how-much-does-a-ux-audit-cost/homeImage/src.webp",
    thumb: "/media/thumbs/posts/how-much-does-a-ux-audit-cost.b57c5831.webp",
    thumbAlt:
      'A white plaster browser window with a plaster magnifying glass over one of its blocks, on near-black, beside "What a UX audit costs"',
  },
  {
    slug: "how-we-test-a-mobile-app",
    dateTime: "2026-12-11",
    dateLabel: "11 Dec 2026",
    title: "How we test a mobile app now, after 1,427 automated tests weren't enough",
    excerpt:
      "The client's tester ran 70 checks on our first Android build and 40 passed. The code behind it had 1,427 automated tests. What the tests covered, what they couldn't see, who tested what, and the checklist we use now.",
    category: "Product design",
    readTime: "13 min read",
    href: "/insights/how-we-test-a-mobile-app",
    homeImage: "/media/posts/how-we-test-a-mobile-app/homeImage/src.webp",
    thumb: "/media/thumbs/posts/how-we-test-a-mobile-app.fb30538a.webp",
    thumbAlt:
      'A white plaster smartphone clamped upright in a small wooden test rig, with a jointed wooden finger pressing its blank screen, on red, beside "How we test a mobile app now"',
  },
  {
    slug: "design-system-for-ai-agents",
    dateTime: "2026-12-05",
    dateLabel: "5 Dec 2026",
    title: "Your design system has a new user: an AI agent",
    excerpt:
      "An AI agent can't look at your Figma file and get the idea. It reads what you give it and guesses the rest. What I built on top of a design system so an agent can use it, what worked, and a checklist.",
    category: "AI",
    readTime: "7 min read",
    href: "/insights/design-system-for-ai-agents",
    homeImage: "/media/posts/design-system-for-ai-agents/homeImage/src.webp",
    thumb: "/media/thumbs/posts/design-system-for-ai-agents.3d32e29a.webp",
    thumbAlt:
      '"Your new user is an agent" in white on black, beside a blank plaster interface tablet crossed by a red scan line',
  },
  {
    slug: "can-you-vibe-code-a-real-app",
    dateTime: "2026-12-04",
    dateLabel: "4 Dec 2026",
    title: "Can you vibe-code a real app? Yes, but not the way it looks",
    excerpt:
      "I'm a designer and I vibe-coded a large Android and iOS app with Claude Code. What worked, what broke, the eight \"fixed\" bugs that weren't, and where you still need developers.",
    category: "AI",
    readTime: "13 min read",
    href: "/insights/can-you-vibe-code-a-real-app",
    homeImage: "/media/posts/can-you-vibe-code-a-real-app/homeImage/src.webp",
    thumb: "/media/thumbs/posts/can-you-vibe-code-a-real-app.46cb8f3e.webp",
    thumbAlt:
      'A white plaster check mark propped up by a small wooden scaffold, clamps and black tape, on red, beside "Can you vibe-code a real app?"',
  },
] as const;
