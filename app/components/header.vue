<script setup lang="ts">
const items = [
  { label: "projets", icon: "lucide:folder-code", id: "work" },
  { label: "cv", icon: "lucide:file-text", id: "cv" },
  { label: "contact", icon: "lucide:at-sign", id: "contact" },
];
const active = useScrollSpy(items.map((i) => i.id));

const scrolled = ref(false);
const onScroll = () => (scrolled.value = window.scrollY > 8);
onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <UHeader
    to="/"
    title="meeehdi.dev"
    :toggle="false"
    :ui="{
      root: ['transition-colors', scrolled ? 'border-default' : 'border-transparent'],
      container: 'max-w-180',
      title: 'gap-2.5 text-base',
    }"
  >
    <!-- UHeader already wraps this slot in a link to `to`: no nested link here. -->
    <template #title>
      <img src="/kokoro-soft.png" alt="" class="h-6" />
      <span>meeehdi<span class="text-primary">.</span>dev</span>
    </template>
    <template #right>
      <nav aria-label="Navigation" class="flex items-center gap-1">
        <UButton
          v-for="item in items"
          :key="item.id"
          :to="`/#${item.id}`"
          :icon="item.icon"
          :aria-label="item.label"
          :color="active === item.id ? 'primary' : 'neutral'"
          variant="ghost"
          class="font-normal"
        >
          <span class="hidden sm:inline">{{ item.label }}</span>
        </UButton>
        <ColorModeToggle />
      </nav>
    </template>
  </UHeader>
</template>
