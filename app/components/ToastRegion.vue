<template>
  <div
    class="fixed bottom-5 right-5 z-50 pointer-events-none max-w-[calc(100vw-40px)]"
    role="status"
    aria-live="polite"
  >
    <div
      v-if="visible"
      class="pointer-events-auto rounded-card border-[1.5px] border-ink bg-surface px-4 py-3 shadow-[4px_4px_0_var(--border-strong)] flex items-center gap-2.5 text-sm font-medium text-ink"
      @mouseenter="emit('pause')"
      @mouseleave="emit('resume')"
      @focusin="emit('pause')"
      @focusout="emit('resume')"
    >
      <span class="w-2 h-2 rounded-full bg-success shrink-0" aria-hidden="true"></span>
      <span>{{ message }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  visible: boolean;
  message: string;
}>();

const emit = defineEmits<{
  (e: "pause"): void;
  (e: "resume"): void;
}>();
</script>
