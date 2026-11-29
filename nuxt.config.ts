// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/ui", "@nuxt/a11y", "@nuxtjs/sitemap"],
  css: ["~/assets/css/main.css"],
  routeRules: {
    "/projects": { redirect: { to: "/#work", statusCode: 301 } },
    "/resume": { redirect: { to: "/#cv", statusCode: 301 } },
    "/contact": { redirect: { to: "/#contact", statusCode: 301 } },
  },
});
