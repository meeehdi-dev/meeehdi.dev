<script setup lang="ts">
import { education, experience, type ResumeEntry } from "~/data/resume";
import { projects as rawProjects } from "~/data/projects";
import { contactLinks, expertise, tools } from "~/data/tools";
import type { Tool } from "~/data/tools";

useSeoMeta({
  title: "Mehdi, ingénieur logiciel freelance",
  description:
    "Portfolio de Mehdi, ingénieur logiciel freelance : projets, parcours et contact. Applications web depuis plus de 10 ans.",
});

// Array.prototype.sort is stable: same-year projects keep their data order.
const projects = [...rawProjects].sort((a, b) => b.year - a.year);

const usage = new Map<Tool, number>();
for (const p of projects) for (const t of p.tools) usage.set(t, (usage.get(t) ?? 0) + 1);
const filterTools = [...usage].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]);

const selected = ref<Tool | null>(null);
const visible = computed(() =>
  selected.value ? projects.filter((p) => p.tools.includes(selected.value!)) : projects,
);

const agents = [
  { label: "pi", link: "https://github.com/earendil-works/pi" },
  { label: "Claude Code", link: "https://claude.com/product/claude-code" },
];

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

const timelines: { title: string; icon: string; entries: ResumeEntry[]; school?: boolean }[] = [
  { title: "expérience", icon: "lucide:briefcase", entries: experience },
  { title: "formation", icon: "lucide:graduation-cap", entries: education, school: true },
];
</script>

<template>
  <UContainer class="max-w-180 pt-12 pb-16">
    <div class="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
      <UModal
        title="Photo de Mehdi"
        :ui="{ content: 'max-w-max bg-transparent ring-0 shadow-none' }"
      >
        <button
          type="button"
          aria-label="Agrandir la photo"
          class="focus-visible:outline-primary w-fit cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <img
            src="/me.jpeg"
            alt="Photo de Mehdi"
            class="outline-default size-32 rounded-xl object-cover outline outline-offset-4 transition-transform hover:scale-[1.02] sm:size-40"
          />
        </button>
        <template #content="{ close }">
          <div class="relative">
            <img
              src="/me.jpeg"
              alt="Photo de Mehdi"
              width="489"
              height="536"
              class="max-h-[calc(100dvh-4rem)] w-auto rounded-xl object-contain"
            />
            <UButton
              icon="lucide:x"
              color="neutral"
              variant="solid"
              size="sm"
              aria-label="Fermer"
              class="absolute top-2 right-2 rounded-full"
              @click="close"
            />
          </div>
        </template>
      </UModal>
      <div>
        <h1 class="text-highlighted text-[1.375rem] leading-tight font-bold">
          Salut
          <UIcon
            name="fa6-solid:hand-peace"
            class="text-primary align-[-0.125em]"
            aria-hidden="true"
          />
          moi, c'est Mehdi.
        </h1>
        <p class="text-muted mt-1.5 max-w-[52ch]">
          Ingénieur logiciel <b class="text-highlighted font-medium">freelance</b>. Je développe des
          applications web depuis <b class="text-highlighted font-medium">plus de 10 ans</b>, dont 4
          à mon compte. J'intègre des agents IA à mes workflows de dev, au quotidien avec
          <template v-for="(a, i) in agents" :key="a.label"
            >{{ i === 0 ? "" : i === agents.length - 1 ? " et " : ", "
            }}<a
              :href="a.link"
              target="_blank"
              rel="noopener"
              class="text-primary underline-offset-3 hover:underline"
              >{{ a.label }}</a
            ></template
          >.<span
            class="cursor bg-primary ml-0.5 inline-block h-[1.1em] w-2 align-[-3px]"
            aria-hidden="true"
          />
        </p>
      </div>
    </div>
    <p class="text-muted mt-7 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.8125rem]">
      <span class="inline-flex items-center gap-1.5">
        <UIcon name="lucide:building-2" class="text-dimmed" aria-hidden="true" />Kokoro Soft
      </span>
      <span class="inline-flex items-center gap-1.5">
        <UIcon name="lucide:map-pin" class="text-dimmed" aria-hidden="true" />France · remote
      </span>
    </p>

    <section id="stack" class="mt-18" aria-labelledby="h-stack">
      <h2 id="h-stack" class="label">expertise</h2>
      <ul class="flex flex-wrap gap-2">
        <li v-for="e in expertise" :key="e.tool">
          <a
            :href="e.link"
            target="_blank"
            rel="noopener"
            class="text-highlighted border-default hover:border-primary focus-visible:outline-primary inline-flex items-center gap-2 rounded-md border px-3 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <UIcon :name="tools[e.tool]" aria-hidden="true" />{{ e.tool }}
            <small class="text-dimmed text-xs">{{ e.label }}</small>
          </a>
        </li>
      </ul>
    </section>

    <section id="work" class="mt-18" aria-labelledby="h-work">
      <h2 id="h-work" class="label">
        projets
        <span class="text-dimmed ml-auto tracking-normal"
          >{{ visible.length }}/{{ projects.length }}</span
        >
      </h2>
      <div
        class="-mr-6 mb-3 flex [scrollbar-width:none] gap-1.5 overflow-x-auto pr-6 sm:mr-0 sm:flex-wrap sm:overflow-visible sm:pr-0"
        role="group"
        aria-label="Filtrer par techno"
      >
        <UButton
          size="xs"
          class="shrink-0 rounded-full"
          :color="selected === null ? 'primary' : 'neutral'"
          :variant="selected === null ? 'subtle' : 'outline'"
          :aria-pressed="selected === null"
          @click="selected = null"
        >
          tout
        </UButton>
        <UButton
          v-for="[tool] in filterTools"
          :key="tool"
          size="xs"
          class="shrink-0 rounded-full"
          :icon="tools[tool]"
          :color="selected === tool ? 'primary' : 'neutral'"
          :variant="selected === tool ? 'subtle' : 'outline'"
          :aria-pressed="selected === tool"
          @click="selected = tool"
        >
          {{ tool }}
        </UButton>
      </div>

      <div class="border-default border-t">
        <details
          v-for="p in visible"
          :key="p.client + p.year"
          class="group border-default border-b"
        >
          <summary
            class="hover:bg-muted focus-visible:outline-primary -mx-2 grid cursor-pointer list-none grid-cols-[40px_1fr_16px] items-center gap-3 rounded-md px-2 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 sm:grid-cols-[48px_1fr_auto_16px] sm:gap-4 [&::-webkit-details-marker]:hidden"
          >
            <span class="text-dimmed tabular-nums">{{ p.year }}</span>
            <span
              class="text-highlighted group-hover:text-primary group-open:text-primary flex min-w-0 items-center gap-2 font-medium"
            >
              {{ p.client }}
              <UIcon
                v-if="p.private"
                name="lucide:lock"
                class="text-dimmed size-3.5"
                role="img"
                aria-label="Projet privé"
              />
            </span>
            <span class="text-dimmed group-hover:text-muted hidden gap-2.5 sm:flex">
              <UIcon
                v-for="t in p.tools"
                :key="t"
                :name="tools[t]"
                class="size-4"
                role="img"
                :aria-label="t"
                :title="t"
              />
            </span>
            <UIcon
              name="lucide:chevron-right"
              class="text-dimmed group-open:text-primary transition-transform group-open:rotate-90"
              aria-hidden="true"
            />
          </summary>
          <div class="grid grid-cols-[40px_1fr] gap-3 pb-4 sm:grid-cols-[48px_1fr] sm:gap-4">
            <div class="border-primary col-start-2 border-l-2 pl-3.5">
              <p class="text-default">{{ p.description }}</p>
              <ul class="text-muted mt-2 flex flex-col gap-1 text-[0.8125rem]">
                <li class="flex items-center gap-1.5">
                  <UIcon name="lucide:layers" aria-hidden="true" />{{ p.tools.join(" · ") }}
                </li>
                <li v-if="p.via" class="flex items-center gap-1.5">
                  <UIcon name="lucide:handshake" aria-hidden="true" />via {{ p.via }}
                </li>
                <li class="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <a
                    :href="p.link"
                    target="_blank"
                    rel="noopener"
                    class="text-primary inline-flex items-center gap-1.5 underline-offset-3 hover:underline"
                  >
                    <UIcon
                      :name="p.private ? 'lucide:building-2' : 'lucide:arrow-up-right'"
                      aria-hidden="true"
                    />{{ host(p.link) }}
                  </a>
                  <span v-if="p.private" class="inline-flex items-center gap-1.5">
                    <UIcon name="lucide:lock" aria-hidden="true" />projet privé
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </details>
      </div>
    </section>

    <section id="cv" class="mt-18" aria-labelledby="h-cv">
      <h2 id="h-cv" class="label">parcours</h2>
      <template v-for="(tl, i) in timelines" :key="tl.title">
        <h3
          class="text-muted mb-1 flex items-center gap-2 text-[0.8125rem]"
          :class="i ? 'mt-6' : ''"
        >
          <UIcon :name="tl.icon" aria-hidden="true" />{{ tl.title }}
        </h3>
        <dl class="grid sm:grid-cols-[8.5rem_1fr]">
          <template v-for="e in tl.entries" :key="e.date + e.title + e.role">
            <dt
              class="text-dimmed border-default pt-2.5 tabular-nums sm:border-b sm:border-dashed sm:py-2.5"
            >
              {{ e.date }}
            </dt>
            <dd
              class="border-default border-b border-dashed pb-2.5 font-medium sm:pt-2.5"
              :class="tl.school ? 'text-secondary' : 'text-highlighted'"
            >
              {{ e.title }} <span class="text-muted font-normal">· {{ e.role }}</span>
              <p v-if="e.description" class="text-muted text-[0.8125rem] font-normal">
                {{ e.description }}
              </p>
            </dd>
          </template>
        </dl>
      </template>
    </section>

    <section id="contact" class="mt-18" aria-labelledby="h-contact">
      <h2 id="h-contact" class="label">contact</h2>
      <div class="grid gap-2 sm:grid-cols-3">
        <a
          v-for="l in contactLinks"
          :key="l.label"
          :href="l.to"
          target="_blank"
          rel="noopener"
          class="group text-highlighted border-default hover:border-primary hover:bg-muted focus-visible:outline-primary flex items-center gap-2.5 rounded-lg border p-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <UIcon :name="l.icon" class="size-[1.125rem]" aria-hidden="true" />{{ l.label }}
          <UIcon
            name="lucide:arrow-up-right"
            class="text-dimmed group-hover:text-primary ml-auto transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  </UContainer>
</template>
