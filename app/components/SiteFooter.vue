<template>
  <footer data-paper-zone class="site-footer bg-drafting-paper border-t-[1.5px] border-ink py-8">
    <div class="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-ink-secondary">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span class="font-display font-semibold text-base text-ink">{{ profile.name }}</span>
        <span class="font-mono-tabular text-xs text-ink-tertiary">{{ profile.location }} ({{ profile.timezone }})</span>
      </div>

      <div class="flex flex-wrap items-center gap-4 font-mono-tabular text-xs">
        <a
          :href="cvHref"
          target="_blank"
          rel="noopener noreferrer"
          class="text-ink hover:text-vermilion underline underline-offset-4"
        >
          CV PDF
        </a>
        <a
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          class="text-ink hover:text-vermilion underline underline-offset-4"
        >
          GitHub
        </a>
        <a
          :href="profile.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="text-ink hover:text-vermilion underline underline-offset-4"
        >
          LinkedIn
        </a>
        <a href="#top" class="text-ink hover:text-vermilion underline underline-offset-4">
          Top &uarr;
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { profile } from "~/data/portfolio";

defineProps<{
  cvHref: string;
}>();
</script>
