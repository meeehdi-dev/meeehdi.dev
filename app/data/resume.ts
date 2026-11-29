export interface ResumeEntry {
  date: string;
  title: string;
  role: string;
  description?: string;
}

// Display order: Kokoro Soft pinned first, then by start date (newest first).
export const experience: ResumeEntry[] = [
  {
    date: "2022 —",
    title: "Kokoro Soft",
    role: "Ingénieur logiciel freelance",
    description:
      "Missions de lead tech et lead dev sur des projets variés, et mise en place de workflows agentiques (AGENTS.md, skills, subagents) chez les clients.",
  },
  {
    date: "2023 —",
    title: "VO2 Group",
    role: "Lead dev",
    description: "Expertise backend senior pour LVMH, Diptyque, la FDJ, Sanofi…",
  },
  {
    date: "2023 – 2024",
    title: "Logic'Gram",
    role: "Lead dev",
    description: "Lead sur une application web et formation d'un développeur junior.",
  },
  {
    date: "2022 – 2023",
    title: "Artefact 3000",
    role: "Lead dev",
    description: "Finalisation d'un projet pour la FDJ, PoC pour The Coca-Cola Company.",
  },
  {
    date: "2016 – 2022",
    title: "Logic'Gram",
    role: "Responsable de projet",
    description: "Apps web pour Cisco, Valoref (Saint-Gobain), CanalBio…",
  },
  { date: "2014", title: "High-Tech Home", role: "Stage développeur C#" },
];

export const education: ResumeEntry[] = [
  { date: "2014 – 2016", title: "Université d'Avignon", role: "Master ingénierie logicielle" },
  { date: "2011 – 2014", title: "Université d'Avignon", role: "Licence ingénierie logicielle" },
  { date: "2008 – 2011", title: "Lycée Théodore Aubanel", role: "Bac S" },
];
