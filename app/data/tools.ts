// Iconify names for each technology shown on the site.
export const tools = {
  Shopify: "simple-icons:shopify",
  Liquid: "lucide:droplet", // shortcut: no Liquid logo in Iconify sets, swap if one appears
  NodeJS: "simple-icons:nodedotjs",
  NextJS: "simple-icons:nextdotjs",
  Nuxt: "simple-icons:nuxt",
  NestJS: "simple-icons:nestjs",
  Prismic: "simple-icons:prismic",
  Adyen: "simple-icons:adyen",
  Strapi: "simple-icons:strapi",
  React: "simple-icons:react",
  Express: "simple-icons:express",
  Angular: "simple-icons:angular",
  AngularJS: "simple-icons:angularjs",
} as const;

export type Tool = keyof typeof tools;

export const expertise: { tool: Tool; label: string; link: string }[] = [
  { tool: "NextJS", label: "5 ans", link: "https://nextjs.org/" },
  { tool: "Nuxt", label: "2 ans", link: "https://nuxt.com/" },
  { tool: "NodeJS", label: "10 ans", link: "https://nodejs.org/" },
  { tool: "Shopify", label: "<1 an", link: "https://shopify.dev/" },
];

export const contactLinks = [
  { label: "GitHub", to: "https://github.com/meeehdi-dev", icon: "fa6-brands:github" },
  {
    label: "LinkedIn",
    to: "https://www.linkedin.com/in/mehdi-mhiri/",
    icon: "fa6-brands:linkedin",
  },
  { label: "Malt", to: "https://www.malt.fr/profile/mehdimhiri", icon: "simple-icons:malt" },
];
