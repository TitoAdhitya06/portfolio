<template>
  <div
    class="page-shell bg-drafting-paper"
    :class="{ 'has-live-paper-grid': isPaperCanvasActive }"
  >
    <InteractivePaperGrid
      v-if="shouldLoadPaperGrid"
      :paused="isMotionPaused"
      @active-change="isPaperCanvasActive = $event"
    />

    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 pill-cta px-4 py-2 text-xs"
    >
      Skip to content
    </a>

    <SiteHeader
      :is-header-on-dark="isHeaderOnDark"
      :active-section="activeSection"
      :is-motion-paused="isMotionPaused"
      :cv-href="cvHref"
      @navigate="selectSection"
      @toggle-motion="toggleMotion"
    />

    <main id="main-content" class="flex-1">
      <HeroSection
        :cv-href="cvHref"
        :email-copied="emailCopied"
        @copy-email="copyEmail"
      />

      <WorksSection @inspect="openProjectModal" />

      <CraftSection />

      <ExperienceSection :cv-href="cvHref" />

      <ContactSection
        :cv-href="cvHref"
        :email-copied="emailCopied"
        :phone-copied="phoneCopied"
        :web3forms-access-key="web3formsAccessKey"
        @copy-email="copyEmail"
        @copy-phone="copyPhone"
        @toast="triggerToast"
      />
    </main>

    <SiteFooter :cv-href="cvHref" />

    <ProjectLightboxDialog v-if="hasOpenedLightbox" ref="lightboxRef" />

    <ToastRegion
      :visible="toastVisible"
      :message="toastMessage"
      @pause="pauseToastTimer"
      @resume="resumeToastTimer"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import ContactSection from "~/components/ContactSection.vue";
import CraftSection from "~/components/CraftSection.vue";
import ExperienceSection from "~/components/ExperienceSection.vue";
import HeroSection from "~/components/HeroSection.vue";
import type ProjectLightboxDialogType from "~/components/ProjectLightboxDialog.vue";
import SiteFooter from "~/components/SiteFooter.vue";
import SiteHeader from "~/components/SiteHeader.vue";
import ToastRegion from "~/components/ToastRegion.vue";
import WorksSection from "~/components/WorksSection.vue";
import { profile, type ProjectItem } from "~/data/portfolio";

const InteractivePaperGrid = defineAsyncComponent(
  () => import("~/components/InteractivePaperGrid.vue")
);
const ProjectLightboxDialog = defineAsyncComponent(
  () => import("~/components/ProjectLightboxDialog.vue")
);

const config = useRuntimeConfig();
const cvHref = computed(() => `/CV_Tito_Adhitya_Pratama.pdf?v=${config.public.cvVersion}`);
const web3formsAccessKey = computed(() => String(config.public.web3formsAccessKey || ""));

const { isHeaderOnDark, activeSection, selectSection } = useScrollSpy();
const { isMotionPaused, toggleMotion } = useMotionPreference();
const { toastVisible, toastMessage, triggerToast, pauseToastTimer, resumeToastTimer } = useToast();

const isPaperCanvasActive = ref(false);
const shouldLoadPaperGrid = ref(false);

// Copy helpers
const emailCopied = ref(false);
const phoneCopied = ref(false);
let emailCopyTimer: ReturnType<typeof setTimeout> | null = null;
let phoneCopyTimer: ReturnType<typeof setTimeout> | null = null;

const copyToClipboard = async (value: string, label: string, flag: typeof emailCopied, onTimer: (t: ReturnType<typeof setTimeout>) => void) => {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    // Fallback notification still surfaces exact value
  }
  flag.value = true;
  triggerToast(label);
  onTimer(
    setTimeout(() => {
      flag.value = false;
    }, 2000)
  );
};

const copyEmail = () => {
  if (emailCopyTimer) clearTimeout(emailCopyTimer);
  return copyToClipboard(profile.email, `Copied email: ${profile.email}`, emailCopied, (t) => {
    emailCopyTimer = t;
  });
};

const copyPhone = () => {
  if (phoneCopyTimer) clearTimeout(phoneCopyTimer);
  return copyToClipboard(profile.phoneRaw, `Copied phone: ${profile.phoneDisplay}`, phoneCopied, (t) => {
    phoneCopyTimer = t;
  });
};

// Lazy lightbox modal
const hasOpenedLightbox = ref(false);
const lightboxRef = ref<InstanceType<typeof ProjectLightboxDialogType> | null>(null);
let pendingModal: { project: ProjectItem; initialIndex: number } | null = null;

watch(lightboxRef, (instance) => {
  if (instance && pendingModal) {
    const { project, initialIndex } = pendingModal;
    pendingModal = null;
    instance.open(project, initialIndex);
  }
});

const openProjectModal = async (project: ProjectItem, initialIndex = 0) => {
  if (lightboxRef.value) {
    lightboxRef.value.open(project, initialIndex);
    return;
  }
  pendingModal = { project, initialIndex };
  hasOpenedLightbox.value = true;
  await nextTick();
  if (lightboxRef.value && pendingModal) {
    const { project: p, initialIndex: idx } = pendingModal;
    pendingModal = null;
    lightboxRef.value.open(p, idx);
  }
};

// Scroll reveals and deferred canvas mount
let markObserver: IntersectionObserver | null = null;
let paperGridIdleHandle: number | null = null;

onMounted(() => {
  if (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const activateCanvas = () => {
      paperGridIdleHandle = null;
      shouldLoadPaperGrid.value = true;
    };
    if ("requestIdleCallback" in window) {
      paperGridIdleHandle = window.requestIdleCallback(activateCanvas, { timeout: 600 });
    } else {
      paperGridIdleHandle = window.setTimeout(activateCanvas, 200);
    }
  }

  document.querySelectorAll(".reveal-block").forEach((node) => {
    node.setAttribute("data-reveal-ready", "true");
  });

  markObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -30px 0px" }
  );

  document.querySelectorAll(".js-scroll-mark, .reveal-block").forEach((el) => {
    markObserver?.observe(el);
  });
});

onUnmounted(() => {
  if (paperGridIdleHandle !== null) {
    if ("cancelIdleCallback" in window) window.cancelIdleCallback(paperGridIdleHandle);
    else clearTimeout(paperGridIdleHandle);
  }
  if (emailCopyTimer) clearTimeout(emailCopyTimer);
  if (phoneCopyTimer) clearTimeout(phoneCopyTimer);
  markObserver?.disconnect();
});
</script>
