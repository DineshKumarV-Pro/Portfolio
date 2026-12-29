export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  link?: {
    href: string;
    label: string;
  };
}

export const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    quote:
      "Piotr Brzeziński was responsible for the entire design of Huuuge's new website, and he absolutely nailed it! It was a pleasure working with him, and I hope our paths cross again soon!",
    name: "Agata Rutkowska",
    role: "Brand Identity Manager at Huuuge Games",
    link: {
      href: "/work/huuuge-games",
      label: "Huuuge Games case study",
    },
  },
  {
    quote:
      "Piotr is a highly skilled UX/UI specialist, and working with him day to day is remarkably smooth. His diverse experience lets him see the product from a broader perspective and offer valuable advice.",
    name: "Justyna Pakuła-Steć",
    role: "Senior IT Project Manager at Poczta Polska",
  },
  {
    quote:
      "Piotr is a proactive and talented Product Designer who combines excellent UX/UI skills with strong communication, leadership, and problem-solving abilities, making him a great asset to any team.",
    name: "Rafal Jablonski",
    role: "AI & Automation Offering Lead at iteo",
  },
] as const;
