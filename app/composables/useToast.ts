import { onUnmounted, ref } from "vue";

export function useToast(durationMs = 3500) {
  const toastVisible = ref(false);
  const toastMessage = ref("");
  let toastTimer: ReturnType<typeof setTimeout> | null = null;

  const startTimer = () => {
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastVisible.value = false;
    }, durationMs);
  };

  const pauseToastTimer = () => {
    if (toastTimer) clearTimeout(toastTimer);
  };

  const resumeToastTimer = () => {
    if (toastVisible.value) startTimer();
  };

  const triggerToast = (message: string) => {
    toastMessage.value = message;
    toastVisible.value = true;
    startTimer();
  };

  onUnmounted(() => {
    if (toastTimer) clearTimeout(toastTimer);
  });

  return {
    toastVisible,
    toastMessage,
    triggerToast,
    pauseToastTimer,
    resumeToastTimer,
  };
}
