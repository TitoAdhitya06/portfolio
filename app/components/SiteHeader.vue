<template>
  <header
    class="site-header"
    :class="{ 'on-dark': isHeaderOnDark }"
  >
    <div class="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
      <a href="#top" class="flex items-center gap-3 min-w-0 group" @click="isMobileMenuOpen = false">
        <span
          class="w-9 h-9 rounded-lg flex items-center justify-center font-display font-bold text-lg border-[1.5px] shrink-0 transition-colors"
          :class="isHeaderOnDark
            ? 'bg-surface text-ink border-surface'
            : 'bg-ink text-surface border-ink'"
          aria-hidden="true"
        >
          T
        </span>
        <div class="flex flex-col min-w-0">
          <span class="font-display font-semibold text-base sm:text-lg leading-tight truncate">
            {{ profile.shortName }}
          </span>
          <span
            class="text-[11px] font-mono-tabular tracking-wide leading-tight hidden sm:block"
            :class="isHeaderOnDark ? 'text-on-dark-muted' : 'text-ink-tertiary'"
          >
            Web &amp; Native Android · UTC+7
          </span>
        </div>
      </a>

      <nav aria-label="Primary navigation" class="hidden md:flex items-center gap-1">
        <a
          v-for="item in navLinks"
          :key="item.id"
          :href="`#${item.id}`"
          class="px-3.5 py-2 rounded-full text-sm font-medium transition-colors"
          :class="[
            activeSection === item.id
              ? (isHeaderOnDark
                  ? 'bg-dark-surface text-highlighter border border-dark-border font-semibold'
                  : 'bg-surface text-ink border border-ink font-semibold')
              : (isHeaderOnDark
                  ? 'text-on-dark-muted hover:text-on-dark hover:bg-dark-surface'
                  : 'text-ink-secondary hover:text-ink hover:bg-surface'),
          ]"
          @click="handleNavClick(item.id)"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          class="icon-hit-target w-9 h-9 rounded-full border-[1.5px] inline-flex items-center justify-center transition-colors active:scale-95"
          :class="isHeaderOnDark
            ? 'border-dark-border bg-dark-surface text-on-dark hover:border-highlighter'
            : 'border-ink bg-surface text-ink hover:bg-surface-muted'"
          aria-label="Pause animations"
          :aria-pressed="isMotionPaused"
          :title="isMotionPaused ? 'Resume animations' : 'Pause animations'"
          @click="emit('toggle-motion')"
        >
          <svg
            v-if="isMotionPaused"
            class="w-4 h-4"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <polygon points="7 5 19 12 7 19 7 5" />
          </svg>
          <svg
            v-else
            class="w-4 h-4"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        </button>

        <a
          href="#contact"
          class="pill-cta h-9 px-4 text-xs sm:text-sm hidden sm:inline-flex"
          @click="handleNavClick('contact')"
        >
          <span>Get in touch</span>
          <svg class="w-3.5 h-3.5 translate-y-[0.5px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </a>

        <button
          type="button"
          class="md:hidden icon-hit-target w-9 h-9 rounded-full border-[1.5px] inline-flex items-center justify-center transition-colors active:scale-95"
          :class="isHeaderOnDark
            ? 'border-dark-border bg-dark-surface text-on-dark hover:border-highlighter'
            : 'border-ink bg-surface text-ink hover:bg-surface-muted'"
          :aria-label="isMobileMenuOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-nav-panel"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <svg v-if="isMobileMenuOpen" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
          <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>
      </div>
    </div>

    <div
      v-if="isMobileMenuOpen"
      id="mobile-nav-panel"
      class="md:hidden px-4 pb-4 pt-2 border-t"
      :class="isHeaderOnDark ? 'border-dark-border bg-dark-ink' : 'border-hairline bg-paper'"
    >
      <nav
        aria-label="Mobile navigation"
        class="rounded-card border-[1.5px] p-2 flex flex-col gap-1"
        :class="isHeaderOnDark
          ? 'bg-dark-surface border-dark-border shadow-[5px_5px_0_var(--highlight)]'
          : 'bg-surface border-ink shadow-[5px_5px_0_var(--border-strong)]'"
      >
        <a
          v-for="item in navLinks"
          :key="item.id"
          :href="`#${item.id}`"
          class="px-3.5 py-2.5 rounded-inner text-sm font-medium flex items-center justify-between transition-colors"
          :class="[
            activeSection === item.id
              ? (isHeaderOnDark
                  ? 'bg-dark-ink text-highlighter font-semibold'
                  : 'bg-highlighter text-ink font-semibold')
              : (isHeaderOnDark
                  ? 'text-on-dark-muted hover:text-on-dark hover:bg-dark-ink'
                  : 'text-ink-secondary hover:text-ink hover:bg-paper'),
          ]"
          @click="handleNavClick(item.id)"
        >
          <span>{{ item.label }}</span>
          <span class="text-xs font-mono-tabular opacity-75">&rarr;</span>
        </a>

        <div class="pt-2 mt-1 border-t space-y-2" :class="isHeaderOnDark ? 'border-dark-border' : 'border-hairline'">
          <a
            href="#contact"
            class="pill-cta h-10 w-full text-sm"
            :class="{ 'pill-cta-inverted': isHeaderOnDark }"
            @click="handleNavClick('contact')"
          >
            <span>Get in touch</span>
          </a>
          <a
            :href="cvHref"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-paper h-10 w-full text-sm"
          >
            <span>Download CV (PDF)</span>
          </a>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { navLinks, profile } from "~/data/portfolio";

defineProps<{
  isHeaderOnDark: boolean;
  activeSection: string;
  isMotionPaused: boolean;
  cvHref: string;
}>();

const emit = defineEmits<{
  (e: "navigate", id: string): void;
  (e: "toggle-motion"): void;
}>();

const isMobileMenuOpen = ref(false);

const handleNavClick = (id: string) => {
  isMobileMenuOpen.value = false;
  emit("navigate", id);
};

const onResize = () => {
  if (window.innerWidth >= 768 && isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false;
  }
};

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === "Escape" && isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false;
  }
};

onMounted(() => {
  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("keydown", onKeyDown);
});

onUnmounted(() => {
  window.removeEventListener("resize", onResize);
  window.removeEventListener("keydown", onKeyDown);
});
</script>
