import { onMounted, onUnmounted, ref } from "vue";

const DARK_SECTION_IDS = ["craft", "contact"] as const;
const SCROLL_SPY_IDS = ["contact", "experience", "craft", "works"] as const;

export function useScrollSpy() {
  const isHeaderOnDark = ref(false);
  const activeSection = ref("works");

  let manualNavFlag = false;
  let manualNavTimer: ReturnType<typeof setTimeout> | null = null;
  let scrollRafId = 0;

  const update = () => {
    const headerEl = document.querySelector<HTMLElement>(".site-header");
    const headerHeight = headerEl?.offsetHeight || 68;
    const headerMid = headerHeight / 2;

    isHeaderOnDark.value = DARK_SECTION_IDS.some((id) => {
      const el = document.getElementById(id);
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return rect.top <= headerMid && rect.bottom > headerMid;
    });

    if (manualNavFlag) return;

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
      activeSection.value = "contact";
      return;
    }

    for (const id of SCROLL_SPY_IDS) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= headerHeight + 80) {
        activeSection.value = id;
        return;
      }
    }
    activeSection.value = "works";
  };

  const scheduleUpdate = () => {
    if (scrollRafId) return;
    scrollRafId = requestAnimationFrame(() => {
      scrollRafId = 0;
      update();
    });
  };

  const selectSection = (id: string) => {
    activeSection.value = id;
    manualNavFlag = true;
    if (manualNavTimer) clearTimeout(manualNavTimer);
    manualNavTimer = setTimeout(() => {
      manualNavFlag = false;
    }, 800);
  };

  onMounted(() => {
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
  });

  onUnmounted(() => {
    window.removeEventListener("scroll", scheduleUpdate);
    window.removeEventListener("resize", scheduleUpdate);
    if (scrollRafId) cancelAnimationFrame(scrollRafId);
    if (manualNavTimer) clearTimeout(manualNavTimer);
  });

  return {
    isHeaderOnDark,
    activeSection,
    selectSection,
  };
}
