import type { Tool } from "./tools";

export interface Project {
  client: string;
  year: number;
  via?: string;
  description: string;
  tools: Tool[];
  /** Product site, or the company site when `private` is set. */
  link: string;
  /** The product itself is not publicly reachable. */
  private?: boolean;
}

// Unsorted on purpose: the page sorts by year.
export const projects: Project[] = [
  {
    client: "Diptyque Paris",
    year: 2026,
    via: "VO2 Group",
    description: "Thèmes Shopify en Liquid et serveurs Node pour des apps sur mesure.",
    tools: ["Shopify", "Liquid", "NodeJS"],
    link: "https://www.diptyqueparis.com/",
  },
  {
    client: "Jardin d'Acclimatation",
    year: 2024,
    via: "VO2 Group",
    description: "Site et billetterie, même socle que lvmh.com avec paiements Adyen.",
    tools: ["NextJS", "NestJS", "Prismic", "Adyen"],
    link: "https://www.jardindacclimatation.fr/",
  },
  {
    client: "Inside LVMH",
    year: 2024,
    via: "VO2 Group",
    description: "Plateforme interne du groupe, même socle que lvmh.com.",
    tools: ["NextJS", "NestJS", "Prismic"],
    link: "https://www.insidelvmh.com/",
  },
  {
    client: "Louis Vuitton",
    year: 2024,
    via: "VO2 Group",
    description: "LV Essentials, site interne React adossé à un backend Strapi.",
    tools: ["React", "Strapi"],
    link: "https://www.louisvuitton.com/",
    private: true,
  },
  {
    client: "LVMH",
    year: 2023,
    via: "VO2 Group",
    description: "Évolution, optimisation et maintien de différents sites de la marque.",
    tools: ["NextJS", "NestJS", "Prismic"],
    link: "https://www.lvmh.com/",
  },
  {
    client: "Nirio V2 (FDJ)",
    year: 2024,
    via: "VO2 Group",
    description: "Refonte et évolutions du site Nirio.",
    tools: ["NextJS", "Strapi"],
    link: "https://www.nirio.fr/",
  },
  {
    client: "Nirio V1 (FDJ)",
    year: 2023,
    via: "Artefact 3000",
    description:
      "Création du site web Nirio, et configuration de la base Strapi pour la partie CMS.",
    tools: ["NextJS", "Strapi"],
    link: "https://www.nirio.fr/",
  },
  {
    client: "Coca-Cola",
    year: 2023,
    via: "Artefact 3000",
    description: "PoC webapp mobile-first destinée aux employés de la marque.",
    tools: ["NextJS"],
    link: "https://www.coca-colacompany.com/",
    private: true,
  },
  {
    client: "Holo-Way",
    year: 2023,
    via: "Logic'Gram",
    description:
      "Holo-Diag, outil d'évaluation et de suivi des actifs immatériels d'une entreprise.",
    tools: ["React", "NodeJS", "Express"],
    link: "https://holo-way.com/",
    private: true,
  },
  {
    client: "Artefact 3000",
    year: 2022,
    description: "Aide à la finalisation du site web de l'agence.",
    tools: ["NextJS"],
    link: "https://studio.artefact3000.com/",
  },
  {
    client: "Valoref",
    year: 2019,
    via: "Logic'Gram",
    description: "ERP de gestion des déchets pour la filiale de Saint-Gobain.",
    tools: ["React", "NodeJS", "Express"],
    link: "https://www.valoref.com/",
    private: true,
  },
  {
    client: "Canalbio",
    year: 2018,
    via: "Logic'Gram",
    description: "CRM pour tablette destiné aux commerciaux en déplacement.",
    tools: ["React", "NodeJS", "Express"],
    link: "https://www.canal.bio/",
    private: true,
  },
  {
    client: "Interson-Protac (aujourd'hui Earow)",
    year: 2017,
    via: "Logic'Gram",
    description: "Outil d'aide aux professionnels de l'audition pour la fabrication de prothèses.",
    tools: ["Angular", "NodeJS"],
    link: "https://www.earow-audio.fr/",
    private: true,
  },
  {
    client: "Cisco",
    year: 2016,
    via: "Logic'Gram",
    description: "Outil d'aide à la vente de matériel pour les clients de la marque.",
    tools: ["AngularJS", "NodeJS"],
    link: "https://www.cisco.com/",
    private: true,
  },
];
