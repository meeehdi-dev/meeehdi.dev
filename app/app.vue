<script setup lang="ts">
useHead({
  htmlAttrs: { lang: "fr" },
});
useSeoMeta({
  titleTemplate: (title) => (title ? `${title} - meeehdi.dev` : "meeehdi.dev"),
});
</script>

<template>
  <UApp>
    <Header />
    <UMain id="top">
      <NuxtPage />
    </UMain>
    <footer
      class="text-dimmed border-default mx-auto flex max-w-180 justify-between border-t px-6 py-6 text-xs"
    >
      <span>© 2026 Kokoro Soft</span>
      <a href="#top" class="hover:text-highlighted">fait avec Nuxt ↑</a>
    </footer>
  </UApp>
</template>
