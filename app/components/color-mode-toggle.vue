<script setup lang="ts">
const colorMode = useColorMode();
const isDark = computed(() => colorMode.value === "dark");
</script>

<template>
  <ClientOnly>
    <UButton
      :icon="isDark ? 'lucide:moon' : 'lucide:sun'"
      aria-label="Changer de thème"
      color="neutral"
      variant="ghost"
      @click="colorMode.preference = isDark ? 'light' : 'dark'"
    />
    <template #fallback>
      <div class="size-8" />
    </template>
  </ClientOnly>
</template>
