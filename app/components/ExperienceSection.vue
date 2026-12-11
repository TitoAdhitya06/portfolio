<template>
  <section id="experience" class="bg-ruled-paper has-margin-rule section-defer py-20 sm:py-24 lg:py-28">
    <div class="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <div class="lg:col-span-5 space-y-6 reveal-block">
          <div class="space-y-2">
            <span class="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-vermilion">
              Work history
            </span>
            <h2 class="font-display font-semibold text-ink tracking-[-0.02em] leading-[1.04] text-[clamp(2rem,4vw,3.15rem)]">
              Practical industry experience
            </h2>
          </div>

          <div class="border-t-[1.5px] border-ink pt-5 space-y-4">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 class="font-display text-2xl font-semibold text-ink">
                  {{ experience.company }}
                </h3>
                <p class="text-sm font-semibold text-signal-blue mt-0.5">
                  {{ experience.role }}
                </p>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-highlighter border border-ink text-xs font-mono-tabular font-semibold text-ink">
                {{ experience.period }} · {{ experience.duration }}
              </span>
            </div>

            <ul class="space-y-2.5 text-sm sm:text-base text-ink-secondary">
              <li
                v-for="(item, idx) in experience.highlights"
                :key="idx"
                class="flex items-start gap-2.5"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-vermilion mt-2.5 shrink-0" aria-hidden="true"></span>
                <span class="leading-relaxed">{{ item }}</span>
              </li>
            </ul>

            <div class="flex flex-wrap gap-1.5 pt-2">
              <span
                v-for="tag in experience.stack"
                :key="tag"
                class="px-2.5 py-1 rounded-inner border border-hairline bg-paper text-xs font-mono-tabular text-ink"
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <div class="border-t border-hairline pt-5 flex flex-wrap items-center justify-between gap-3">
            <p class="text-xs sm:text-sm text-ink-tertiary max-w-[34ch]">
              Complete resume documentation is available in the downloadable PDF.
            </p>
            <a
              :href="cvHref"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-paper h-10 px-4 text-xs sm:text-sm shrink-0"
            >
              <span>Open CV (PDF)</span>
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>

        <div class="lg:col-span-7 space-y-6 reveal-block">
          <div class="space-y-2">
            <span class="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-ink-tertiary">
              Technical capabilities
            </span>
            <h2 class="font-display font-semibold text-ink tracking-[-0.02em] leading-[1.04] text-[clamp(2rem,4vw,3.15rem)]">
              Core stack and tools
            </h2>
          </div>

          <div class="border-t-[1.5px] border-ink divide-y divide-hairline">
            <div
              v-for="group in capabilityGroups"
              :key="group.index"
              class="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-start"
            >
              <div class="sm:col-span-5 flex items-baseline gap-3">
                <span class="font-mono-tabular text-xs font-semibold text-vermilion shrink-0">
                  {{ group.index }}
                </span>
                <div>
                  <h3 class="font-display text-lg sm:text-xl font-semibold text-ink">
                    {{ group.title }}
                  </h3>
                  <p class="text-xs text-ink-tertiary mt-0.5 leading-relaxed">
                    {{ group.description }}
                  </p>
                </div>
              </div>

              <div class="sm:col-span-7 flex flex-wrap gap-1.5">
                <span
                  v-for="item in group.items"
                  :key="item"
                  class="px-2.5 py-1 rounded-inner border border-hairline bg-paper text-xs font-mono-tabular text-ink"
                >
                  {{ item }}
                </span>
              </div>
            </div>
          </div>

          <div class="pt-4 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <div class="font-mono-tabular text-xs uppercase tracking-wider text-ink-tertiary mb-1">
                Collaboration
              </div>
              <p class="text-ink-secondary">
                {{ collaborationMeta.workingStyle.join(" · ") }}
              </p>
            </div>
            <div>
              <div class="font-mono-tabular text-xs uppercase tracking-wider text-ink-tertiary mb-1">
                Languages
              </div>
              <p class="text-ink-secondary">
                {{ collaborationMeta.languages }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { capabilityGroups, collaborationMeta, experience } from "~/data/portfolio";

defineProps<{
  cvHref: string;
}>();
</script>
