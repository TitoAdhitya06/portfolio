import { onMounted, ref } from "vue";

const STORAGE_KEY = "tap-motion-paused";

export function useMotionPreference() {
  const isMotionPaused = ref(false);

  const toggleMotion = () => {
    isMotionPaused.value = !isMotionPaused.value;
    document.documentElement.classList.toggle("motion-paused", isMotionPaused.value);
    try {
      localStorage.setItem(STORAGE_KEY, isMotionPaused.value ? "true" : "false");
    } catch {
      // Ignore storage write restriction
    }
  };

  onMounted(() => {
    isMotionPaused.value = document.documentElement.classList.contains("motion-paused");
  });

  return {
    isMotionPaused,
    toggleMotion,
  };
}
