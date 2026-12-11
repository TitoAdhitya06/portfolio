<template>
  <section id="works" data-paper-zone class="has-margin-rule py-16 sm:py-24 border-t-[1.5px] border-ink">
    <div class="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b-[1.5px] border-ink">
        <div class="space-y-2 max-w-[58ch]">
          <h2 class="font-display font-semibold text-ink tracking-[-0.02em] leading-[1.04] text-[clamp(2.125rem,4.4vw,3.75rem)] text-balance">
            Selected works
          </h2>
          <p class="text-base sm:text-lg text-ink-secondary text-pretty">
            Four shipped projects spanning internal business operations, role-based web dashboards, local network tooling, and native Android storage.
          </p>
        </div>

        <div class="inline-flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter works by platform">
          <button
            v-for="tab in filterOptions"
            :key="tab.value"
            type="button"
            class="h-9 px-3.5 rounded-full border-[1.5px] text-xs font-mono-tabular font-semibold transition-colors active:scale-95"
            :class="activeFilter === tab.value
              ? 'bg-ink text-surface border-ink shadow-[2px_2px_0_var(--accent)]'
              : 'bg-surface text-ink-secondary border-hairline hover:border-ink hover:text-ink'"
            :aria-pressed="activeFilter === tab.value"
            @click="activeFilter = tab.value"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div class="divide-y divide-hairline">
        <article
          v-for="project in filteredProjects"
          :key="project.id"
          class="py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div class="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div class="flex items-baseline justify-between gap-3">
              <span class="font-display text-5xl sm:text-6xl font-normal text-vermilion leading-none tabular-nums">
                {{ project.index }}
              </span>
              <span class="font-mono-tabular text-xs uppercase tracking-wider text-ink-tertiary text-right">
                {{ project.category }}
              </span>
            </div>

            <div>
              <h3 class="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-tight leading-[1.14] text-balance">
                {{ project.title }}
              </h3>
              <p class="text-sm font-semibold text-signal-blue mt-1.5">
                {{ project.editorialHook }}
              </p>
            </div>

            <p class="text-sm sm:text-base text-ink-secondary leading-relaxed text-pretty">
              {{ project.summary }}
            </p>

            <div class="flex flex-wrap gap-1.5 pt-1">
              <span
                v-for="tech in project.techStack"
                :key="tech"
                class="px-2.5 py-1 rounded-inner border border-hairline bg-surface text-xs font-mono-tabular text-ink"
              >
                {{ tech }}
              </span>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                class="pill-cta h-10 px-4 text-xs sm:text-sm"
                @click="emit('inspect', project, getActiveView(project).screenIndex)"
              >
                <span>Inspect gallery</span>
                <span class="font-mono-tabular text-[11px] opacity-80">({{ project.screens.length }})</span>
              </button>

              <a
                v-if="project.github"
                :href="project.github"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-paper h-10 px-4 text-xs sm:text-sm"
              >
                <span>GitHub Repo</span>
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
              <span v-else class="text-xs font-mono-tabular text-ink-tertiary">
                {{ project.accessLabel }}
              </span>
            </div>
          </div>

          <div class="lg:col-span-8">
            <div class="project-frame p-3 sm:p-4">
              <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-hairline">
                <div class="flex flex-wrap items-center gap-1.5" role="group" :aria-label="`Switch ${project.title} preview`">
                  <button
                    v-for="(view, vIdx) in project.views"
                    :key="view.label"
                    type="button"
                    class="px-2.5 py-1 rounded-inner text-xs font-mono-tabular border transition-colors"
                    :class="getActiveViewIndex(project.id) === vIdx
                      ? 'bg-ink text-surface border-ink font-semibold'
                      : 'bg-paper text-ink-secondary border-hairline hover:border-ink'"
                    :aria-pressed="getActiveViewIndex(project.id) === vIdx"
                    @click="activeViewMap[project.id] = vIdx"
                  >
                    {{ view.label }}
                  </button>
                </div>

                <button
                  type="button"
                  class="text-xs font-mono-tabular font-semibold text-ink hover:text-vermilion underline underline-offset-4 ml-auto"
                  @click="emit('inspect', project, getActiveView(project).screenIndex)"
                >
                  Full details &rarr;
                </button>
              </div>

              <div
                v-if="getActiveView(project).kind === 'pair'"
                class="rounded-inner bg-surface-muted border border-hairline p-4 sm:p-6 cursor-pointer"
                @click="emit('inspect', project, getActiveView(project).screenIndex)"
              >
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center justify-items-center max-w-[600px] mx-auto">
                  <figure
                    v-for="(phoneScreen, phoneIdx) in getPairScreens(project)"
                    :key="phoneScreen.src"
                    class="flex flex-col items-center gap-2.5"
                  >
                    <div class="rounded-[20px] border-[2px] border-ink bg-ink p-1.5 shadow-[4px_4px_0_var(--border-strong)]">
                      <img
                        :src="phoneScreen.src"
                        :alt="`${project.title} - ${phoneScreen.label}`"
                        :width="phoneScreen.width"
                        :height="phoneScreen.height"
                        :style="{ aspectRatio: `${phoneScreen.width} / ${phoneScreen.height}` }"
                        loading="lazy"
                        decoding="async"
                        class="block h-[340px] sm:h-[380px] w-full max-w-[184px] rounded-[14px] object-contain"
                      />
                    </div>
                    <figcaption class="text-xs font-mono-tabular text-ink-secondary text-center">
                      {{ phoneIdx + 1 }}. {{ phoneScreen.label }}
                    </figcaption>
                  </figure>
                </div>
              </div>

              <div
                v-else
                class="rounded-inner bg-surface-muted border border-hairline overflow-hidden cursor-pointer flex items-center justify-center"
                :class="getSingleScreen(project).orientation === 'portrait' ? 'p-4 sm:p-6' : 'p-1.5 sm:p-2'"
                @click="emit('inspect', project, getActiveView(project).screenIndex)"
              >
                <div
                  v-if="getSingleScreen(project).orientation === 'portrait'"
                  class="rounded-[20px] border-[2px] border-ink bg-ink p-1.5 shadow-[4px_4px_0_var(--border-strong)]"
                >
                  <img
                    :src="getSingleScreen(project).src"
                    :alt="`${project.title} - ${getSingleScreen(project).label}`"
                    :width="getSingleScreen(project).width"
                    :height="getSingleScreen(project).height"
                    :style="{ aspectRatio: `${getSingleScreen(project).width} / ${getSingleScreen(project).height}` }"
                    loading="lazy"
                    decoding="async"
                    class="block h-[360px] sm:h-[420px] w-full max-w-[198px] rounded-[14px] object-contain"
                  />
                </div>

                <img
                  v-else
                  :src="getSingleScreen(project).src"
                  :alt="`${project.title} - ${getSingleScreen(project).label}`"
                  :width="getSingleScreen(project).width"
                  :height="getSingleScreen(project).height"
                  :style="{ aspectRatio: `${getSingleScreen(project).width} / ${getSingleScreen(project).height}` }"
                  loading="lazy"
                  decoding="async"
                  class="block w-full max-h-[470px] object-contain rounded-[4px] border border-hairline bg-surface"
                />
              </div>

              <div class="pt-3 mt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
                <span>
                  <strong class="font-semibold text-ink">{{ getActiveView(project).captionTitle }}:</strong>
                  {{ getActiveView(project).captionBody }}
                </span>
                <span class="font-mono-tabular text-ink-tertiary">
                  Click preview to expand
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { projects, type ProjectItem, type ProjectScreen, type ProjectView } from "~/data/portfolio";

const emit = defineEmits<{
  (e: "inspect", project: ProjectItem, screenIndex: number): void;
}>();

const activeFilter = ref<"all" | "web" | "android">("all");
const activeViewMap = reactive<Record<number, number>>({});

const filterOptions = computed(() => {
  const webCount = projects.filter((p) => p.filterGroup === "web").length;
  const androidCount = projects.filter((p) => p.filterGroup === "android").length;
  return [
    { label: `All (${projects.length})`, value: "all" as const },
    { label: `Web Systems (${webCount})`, value: "web" as const },
    { label: `Native Android (${androidCount})`, value: "android" as const },
  ];
});

const filteredProjects = computed(() => {
  if (activeFilter.value === "all") return projects;
  return projects.filter((p) => p.filterGroup === activeFilter.value);
});

const getActiveViewIndex = (projectId: number) => activeViewMap[projectId] ?? 0;

const getActiveView = (project: ProjectItem): ProjectView => {
  const idx = getActiveViewIndex(project.id);
  return project.views[idx] ?? project.views[0]!;
};

const getSingleScreen = (project: ProjectItem): ProjectScreen => {
  const view = getActiveView(project);
  return view.kind === "single" ? view.screen : view.screens[0];
};

const getPairScreens = (project: ProjectItem): ProjectScreen[] => {
  const view = getActiveView(project);
  return view.kind === "pair" ? view.screens : [];
};
</script>
