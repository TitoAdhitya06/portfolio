<template>
  <section id="top" data-paper-zone class="has-margin-rule pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-10 lg:pb-16">
    <div class="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-hairline">
        <div class="flex items-center gap-2.5 text-xs font-mono-tabular uppercase tracking-wider text-ink-secondary">
          <span class="w-2 h-2 rounded-full bg-success shrink-0" aria-hidden="true"></span>
          <span>{{ profile.role }} · {{ profile.location }}</span>
        </div>
        <span class="text-xs font-mono-tabular text-ink-tertiary">
          Vue.js / Nuxt · Kotlin / Jetpack Compose
        </span>
      </div>

      <div class="pt-6 pb-7 sm:pt-8 sm:pb-9 lg:pt-8 lg:pb-10">
        <h1 class="font-display font-semibold text-ink tracking-[-0.03em] leading-[0.96] text-[clamp(2.65rem,6.1vw,5.4rem)] max-w-[15ch] text-balance">
          Building
          <span class="relative inline-block">
            <span>fast web</span>
            <svg
              class="pen-stroke js-scroll-mark absolute left-0 -bottom-1.5 sm:-bottom-2 w-full h-3 sm:h-4 text-vermilion pointer-events-none"
              viewBox="0 0 260 18"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M3 13 C 62 4, 184 5, 257 12"
                stroke="currentColor"
                stroke-width="3.2"
                stroke-linecap="round"
                pathLength="1"
              />
            </svg>
          </span>
          interfaces and
          <span class="hl-sweep js-scroll-mark font-semibold">native Android</span>
          apps.
        </h1>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-6 border-t border-hairline">
        <div class="lg:col-span-7 space-y-5">
          <p class="text-base sm:text-lg lg:text-[19px] text-ink-secondary leading-relaxed max-w-[58ch] text-pretty">
            I'm <strong class="font-semibold text-ink">{{ profile.name }}</strong>. I build responsive web systems in Vue.js, Nuxt, and Laravel alongside offline-capable native Android applications in Kotlin and Jetpack Compose.
          </p>

          <div class="flex flex-wrap items-center gap-3.5">
            <a href="#works" class="pill-cta h-11 px-6 text-sm">
              <span>Explore works</span>
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </a>

            <a
              :href="cvHref"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-paper h-11 px-5 text-sm"
            >
              <svg class="w-4 h-4 text-ink-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
              <span>Download CV</span>
            </a>

            <a
              :href="profile.github"
              target="_blank"
              rel="noopener noreferrer"
              class="h-11 px-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-vermilion decoration-2 underline-offset-4 hover:bg-highlighter rounded-inner transition-colors"
            >
              <span>GitHub</span>
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>

        <div class="lg:col-span-5">
          <aside aria-label="Quick engineer profile" class="hero-spec-card p-5 sm:p-6">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
              <span class="text-xs font-mono-tabular uppercase tracking-wider text-ink-tertiary whitespace-nowrap">
                ENGINEER SHEET
              </span>
              <span class="inline-flex items-center gap-1.5 text-xs font-mono-tabular font-semibold text-success whitespace-nowrap">
                <span class="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true"></span>
                <span>Available for roles</span>
              </span>
            </div>

            <dl class="divide-y divide-hairline text-sm">
              <div class="py-2.5 flex items-baseline justify-between gap-4">
                <dt class="font-mono-tabular text-xs text-ink-tertiary shrink-0">Location</dt>
                <dd class="font-medium text-ink text-right">{{ profile.location }} ({{ profile.timezone }})</dd>
              </div>
              <div class="py-2.5 flex items-baseline justify-between gap-4">
                <dt class="font-mono-tabular text-xs text-ink-tertiary shrink-0">Experience</dt>
                <dd class="font-medium text-ink text-right">{{ experience.company }}</dd>
              </div>
              <div class="py-2.5 flex items-baseline justify-between gap-4">
                <dt class="font-mono-tabular text-xs text-ink-tertiary shrink-0">Primary Stack</dt>
                <dd class="font-mono-tabular text-xs font-medium text-ink text-right">Vue, Nuxt, Kotlin, Compose</dd>
              </div>
            </dl>

            <div class="pt-3 mt-1 border-t border-hairline flex flex-wrap items-center justify-between gap-2">
              <a
                :href="`mailto:${profile.email}`"
                class="font-mono-tabular text-xs font-semibold text-ink underline decoration-vermilion decoration-2 underline-offset-4 hover:bg-highlighter px-1 -mx-1 rounded transition-colors"
              >
                {{ profile.email }}
              </a>
              <button
                type="button"
                class="h-8 px-3 rounded-full border-[1.5px] border-ink bg-surface-muted hover:bg-highlighter text-xs font-semibold text-ink active:scale-95 transition-all"
                @click="emit('copy-email')"
              >
                {{ emailCopied ? "Copied" : "Copy email" }}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { experience, profile } from "~/data/portfolio";

defineProps<{
  cvHref: string;
  emailCopied: boolean;
}>();

const emit = defineEmits<{
  (e: "copy-email"): void;
}>();
</script>
