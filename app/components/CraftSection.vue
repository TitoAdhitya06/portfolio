<template>
  <section
    id="craft"
    class="bg-dark-ink section-defer py-20 sm:py-24 lg:py-28 border-y border-dark-border"
  >
    <div class="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-dark-border">
        <div class="space-y-3 max-w-[62ch]">
          <p class="font-mono-tabular text-xs uppercase tracking-widest text-mint">
            {{ activeTrack.eyebrow }}
          </p>
          <h2 class="font-display font-semibold text-on-dark tracking-[-0.02em] leading-[1.04] text-[clamp(2rem,4.3vw,3.5rem)] text-balance">
            {{ activeTrack.heading }}
          </h2>
          <p class="text-base text-on-dark-muted leading-relaxed text-pretty">
            {{ activeTrack.summary }}
          </p>
        </div>

        <div
          ref="tablistEl"
          role="tablist"
          aria-label="Engineering craft focus"
          class="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full border border-dark-border bg-dark-surface self-start lg:self-auto"
        >
          <button
            v-for="(track, tIdx) in craftTracks"
            :key="track.id"
            type="button"
            role="tab"
            :id="`craft-tab-${track.id}`"
            :aria-selected="activeCraftId === track.id"
            :aria-controls="`craft-panel-${track.id}`"
            :tabindex="activeCraftId === track.id ? 0 : -1"
            class="h-9 px-4 rounded-full text-xs font-mono-tabular font-semibold transition-colors"
            :class="activeCraftId === track.id
              ? 'bg-highlighter text-ink'
              : 'text-on-dark-muted hover:text-on-dark hover:bg-dark-ink'"
            @click="activeCraftId = track.id"
            @keydown.left.prevent="stepTab(tIdx, -1)"
            @keydown.right.prevent="stepTab(tIdx, 1)"
          >
            {{ track.label }}
          </button>
        </div>
      </div>

      <div
        :id="`craft-panel-${activeTrack.id}`"
        role="tabpanel"
        :aria-labelledby="`craft-tab-${activeTrack.id}`"
        class="space-y-8"
      >
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="pillar in activeTrack.pillars"
            :key="pillar.title"
            class="rounded-card border border-dark-border bg-dark-surface p-6 space-y-4"
          >
            <div class="space-y-2">
              <h3 class="font-display text-xl sm:text-2xl font-semibold text-on-dark">
                {{ pillar.title }}
              </h3>
              <p class="text-sm sm:text-base text-on-dark-muted leading-relaxed text-pretty">
                {{ pillar.detail }}
              </p>
            </div>
            <div class="flex flex-wrap gap-1.5 pt-2 border-t border-dark-border">
              <span
                v-for="tag in pillar.stack"
                :key="tag"
                class="px-2.5 py-1 rounded-inner border border-dark-border bg-dark-ink text-xs font-mono-tabular text-on-dark"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>

        <div :class="proofGridClass">
          <div
            v-for="card in activeTrack.proofCards"
            :key="card.eyebrow"
            class="rounded-card border border-dark-border bg-dark-surface"
            :class="cardClass(card)"
          >
            <div
              class="flex flex-wrap items-center justify-between gap-2"
              :class="card.layout === 'portrait-trio' ? 'mb-4' : ''"
            >
              <span
                class="font-mono-tabular text-xs"
                :class="card.accent === 'mint' ? 'text-mint' : 'text-highlighter'"
              >
                {{ card.eyebrow }}
              </span>
              <span class="font-mono-tabular text-xs text-on-dark-muted">
                {{ card.meta }}
              </span>
            </div>

            <div
              v-if="card.layout === 'portrait-pair'"
              class="grid grid-cols-2 gap-3 items-center justify-items-center py-2"
            >
              <img
                v-for="img in card.images"
                :key="img.src"
                :src="img.src"
                :alt="img.alt"
                :width="img.width"
                :height="img.height"
                :style="{ aspectRatio: `${img.width} / ${img.height}` }"
                loading="lazy"
                decoding="async"
                class="h-[260px] sm:h-[290px] w-full max-w-[138px] rounded-[14px] border border-dark-border object-contain"
              />
            </div>

            <div
              v-else-if="card.layout === 'portrait-trio'"
              class="grid grid-cols-1 sm:grid-cols-3 gap-5 items-center justify-items-center"
            >
              <img
                v-for="img in card.images"
                :key="img.src"
                :src="img.src"
                :alt="img.alt"
                :width="img.width"
                :height="img.height"
                :style="{ aspectRatio: `${img.width} / ${img.height}` }"
                loading="lazy"
                decoding="async"
                class="h-[320px] w-full max-w-[152px] rounded-[16px] border border-dark-border object-contain"
              />
            </div>

            <img
              v-else-if="card.images[0]"
              :src="card.images[0].src"
              :alt="card.images[0].alt"
              :width="card.images[0].width"
              :height="card.images[0].height"
              :style="{ aspectRatio: `${card.images[0].width} / ${card.images[0].height}` }"
              loading="lazy"
              decoding="async"
              class="w-full rounded-inner border border-dark-border object-contain bg-surface"
            />

            <p v-if="card.caption" class="text-xs sm:text-sm text-on-dark-muted">
              {{ card.caption }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { craftTracks, type CraftProofCard, type CraftTrack } from "~/data/portfolio";

const tablistEl = ref<HTMLElement | null>(null);
const activeCraftId = ref<CraftTrack["id"]>("split");

const activeTrack = computed(() => {
  return craftTracks.find((t) => t.id === activeCraftId.value) ?? craftTracks[0]!;
});

const proofGridClass = computed(() => {
  if (activeTrack.value.proofLayout === "asymmetric") {
    return "grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch";
  }
  if (activeTrack.value.proofLayout === "two-col") {
    return "grid grid-cols-1 md:grid-cols-2 gap-6";
  }
  return "";
});

const cardClass = (card: CraftProofCard) => {
  if (card.layout === "portrait-trio") return "p-5";
  const span = card.span === "wide" ? "lg:col-span-7" : card.span === "narrow" ? "lg:col-span-5" : "";
  const spacing = card.caption ? "p-4 flex flex-col justify-between gap-4" : "p-4 space-y-3";
  return `${span} ${spacing}`.trim();
};

const stepTab = (currentIdx: number, delta: number) => {
  const nextIdx = (currentIdx + delta + craftTracks.length) % craftTracks.length;
  const nextTrack = craftTracks[nextIdx];
  if (!nextTrack) return;
  activeCraftId.value = nextTrack.id;
  const buttons = tablistEl.value?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  buttons?.[nextIdx]?.focus();
};
</script>
