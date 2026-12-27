export interface ExperienceEntry {
  id: string;
  /** Organisation, initiative, or programme name */
  company: string;
  /** Role, position, or engagement classification */
  role: string;
  /** Year or date range displayed right-aligned on desktop */
  years: string;
  /** Short 2-character typographic monogram rendered until an official mark is supplied */
  monogram: string;
  /** Background/foreground palette for the square tile */
  tileBg: string;
  tileFg: string;
  /** Optional official square logo path (e.g. "/experience/alpha-codex.svg") */
  tileSrc?: string;
}

export interface ExperienceCollaborators {
  label: string;
  items: readonly string[];
}

export interface ExperienceContent {
  heading: string;
  entries: readonly ExperienceEntry[];
  /** Optional freelancer/collaborators strip; omit or leave empty until verified */
  collaborators?: ExperienceCollaborators;
}

export const EXPERIENCE_CONTENT: ExperienceContent = {
  heading: "Experience",
  entries: [
    {
      id: "alpha-codex",
      company: "ALPHA CodeX",
      role: "Founder · Entrepreneurial & Organisation Leadership",
      // Replace [Start Year] with the actual founding year
      years: "[Start Year] – Present",
      monogram: "AC",
      tileBg: "#f6efed",
      tileFg: "#0f0000",
    },
    {
      id: "internship",
      company: "[Internship Organisation]",
      role: "[Internship Role Title] · Internship",
      // Replace with actual internship dates
      years: "[Dates]",
      monogram: "IN",
      tileBg: "#1d1414",
      tileFg: "#f6efed",
    },
    {
      id: "online-bootcamp",
      company: "[Online Bootcamp Title]",
      role: "Instructor / Organiser · Programme Delivery",
      // Replace with actual bootcamp date
      years: "[Date]",
      monogram: "BC",
      tileBg: "#ff0000",
      tileFg: "#ffffff",
    },
  ],
};
