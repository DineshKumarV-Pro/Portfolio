export interface ExperienceRole {
  company: string;
  role: string;
  years: string;
  tile: string;
  alt: string;
}

export const EXPERIENCE_ROLES: readonly ExperienceRole[] = [
  {
    company: "Kinesso",
    role: "Senior Product Designer",
    years: "2024 – Present",
    tile: "/media/home/experience/roles/0/tile.svg",
    alt: "Kinesso logo",
  },
  {
    company: "Webmetric",
    role: "UX/UI Designer",
    years: "2023 – Present",
    tile: "/media/home/experience/roles/1/tile.svg",
    alt: "Webmetric logo",
  },
  {
    company: "Froggly",
    role: "UI Designer",
    years: "2023 – 2024",
    tile: "/media/home/experience/roles/2/tile.svg",
    alt: "Froggly logo",
  },
  {
    company: "GPD Agency & Film Studio",
    role: "Senior Graphic Designer & UX/UI Designer",
    years: "2018 – 2023",
    tile: "/media/home/experience/roles/3/tile.png",
    alt: "GPD Agency & Film Studio logo",
  },
  {
    company: "Pit Bull West Coast",
    role: "Graphic Designer",
    years: "2018",
    tile: "/media/home/experience/roles/4/tile.svg",
    alt: "Pit Bull West Coast logo",
  },
] as const;

export const FREELANCE_PARTNERS: readonly string[] = [
  "Stagwell",
  "zu.agency",
  "teacode.io",
  "brandma.pl",
] as const;
