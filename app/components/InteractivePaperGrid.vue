<template>
  <div
    ref="hostEl"
    class="paper-canvas-host"
    aria-hidden="true"
    :data-canvas-active="isInteractive ? 'true' : 'false'"
    :data-warping="warpState"
  >
    <canvas
      v-show="isInteractive"
      ref="canvasEl"
      class="paper-grid-canvas"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from "vue";
import { PaperWaveField, WAVE_STEP_MS, type RefractionSample } from "~/utils/paperWaveField";

const props = defineProps<{
  paused: boolean;
}>();

const emit = defineEmits<{
  (e: "active-change", active: boolean): void;
}>();

const GRID = 28;
const SAMPLE_STEP = 18;
const MARGIN_STEP = 14;
const MAX_STEPS_PER_FRAME = 2;
const MIN_MOVE_INTERVAL_MS = 24;

const hostEl = ref<HTMLDivElement | null>(null);
const canvasEl = ref<HTMLCanvasElement | null>(null);
const isInteractive = ref(false);
const warpState = ref<"paused" | "idle" | "active">("paused");

const field = new PaperWaveField();
const sample: RefractionSample = { ox: 0, oy: 0, mag: 0 };

let ctx: CanvasRenderingContext2D | null = null;
let vw = 0;
let vh = 0;
let dpr = 1;

let lastMx = -9999;
let lastMy = -9999;
let hasLastPointer = false;
let lastFrameTime = 0;
let accumulator = 0;
let lastMoveTime = 0;

let rafId = 0;
let scrollRafId = 0;
let isSkippedByContentVis = false;
let hasVisiblePaperZone = true;
let finePointerMq: MediaQueryList | null = null;
let reducedMotionMq: MediaQueryList | null = null;
let resizeObserver: ResizeObserver | null = null;
let zoneObserver: IntersectionObserver | null = null;
const visibleZones = new Set<Element>();

const canActivate = () => {
  if (!finePointerMq || !reducedMotionMq) return false;
  return finePointerMq.matches && !reducedMotionMq.matches && !props.paused;
};

const drawGridPass = (scrollOffsetY: number) => {
  if (!ctx) return;

  ctx.beginPath();
  ctx.strokeStyle = "rgba(34, 70, 184, 0.068)";
  ctx.lineWidth = 1;

  const startY = -scrollOffsetY - GRID;

  if (!field.isActive) {
    for (let x = 0; x <= vw + GRID; x += GRID) {
      ctx.moveTo(x, -GRID);
      ctx.lineTo(x, vh + GRID);
    }
    for (let y = startY; y <= vh + GRID; y += GRID) {
      ctx.moveTo(-GRID, y);
      ctx.lineTo(vw + GRID, y);
    }
    ctx.stroke();
    return;
  }

  for (let x = 0; x <= vw + GRID; x += GRID) {
    for (let y = -GRID; y <= vh + GRID; y += SAMPLE_STEP) {
      field.sampleRefraction(x, y, sample);
      if (y === -GRID) ctx.moveTo(x + sample.ox, y + sample.oy);
      else ctx.lineTo(x + sample.ox, y + sample.oy);
    }
  }

  for (let y = startY; y <= vh + GRID; y += GRID) {
    for (let x = -GRID; x <= vw + GRID; x += SAMPLE_STEP) {
      field.sampleRefraction(x, y, sample);
      if (x === -GRID) ctx.moveTo(x + sample.ox, y + sample.oy);
      else ctx.lineTo(x + sample.ox, y + sample.oy);
    }
  }
  ctx.stroke();

  if (field.maxEnergy > 0.03) {
    ctx.beginPath();
    ctx.strokeStyle = "rgba(34, 70, 184, 0.105)";
    ctx.lineWidth = 1;

    for (let x = 0; x <= vw + GRID; x += GRID) {
      let drawing = false;
      for (let y = -GRID; y <= vh + GRID; y += SAMPLE_STEP) {
        field.sampleRefraction(x, y, sample);
        if (sample.mag > 0.07) {
          if (!drawing) {
            ctx.moveTo(x + sample.ox, y + sample.oy);
            drawing = true;
          } else {
            ctx.lineTo(x + sample.ox, y + sample.oy);
          }
        } else {
          drawing = false;
        }
      }
    }

    for (let y = startY; y <= vh + GRID; y += GRID) {
      let drawing = false;
      for (let x = -GRID; x <= vw + GRID; x += SAMPLE_STEP) {
        field.sampleRefraction(x, y, sample);
        if (sample.mag > 0.07) {
          if (!drawing) {
            ctx.moveTo(x + sample.ox, y + sample.oy);
            drawing = true;
          } else {
            ctx.lineTo(x + sample.ox, y + sample.oy);
          }
        } else {
          drawing = false;
        }
      }
    }
    ctx.stroke();
  }
};

const drawFrame = () => {
  if (!ctx || !isInteractive.value) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, vw, vh);

  const scrollOffsetY = (window.scrollY || 0) % GRID;
  drawGridPass(scrollOffsetY);

  if (vw >= 1280) {
    const marginX = Math.max(24, (vw - 1220) / 2 - 28);
    ctx.beginPath();
    ctx.strokeStyle = "rgba(199, 51, 28, 0.28)";
    ctx.lineWidth = 1.5;
    if (!field.isActive) {
      ctx.moveTo(marginX, -GRID);
      ctx.lineTo(marginX, vh + GRID);
    } else {
      for (let y = -GRID; y <= vh + GRID; y += MARGIN_STEP) {
        field.sampleRefraction(marginX, y, sample);
        if (y === -GRID) ctx.moveTo(marginX + sample.ox, y + sample.oy);
        else ctx.lineTo(marginX + sample.ox, y + sample.oy);
      }
    }
    ctx.stroke();
  }
};

const stopRaf = () => {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  lastFrameTime = 0;
  accumulator = 0;
};

const step = (now: number) => {
  rafId = 0;
  if (!isInteractive.value || document.hidden || isSkippedByContentVis || !hasVisiblePaperZone) {
    lastFrameTime = 0;
    accumulator = 0;
    warpState.value = isInteractive.value ? "idle" : "paused";
    return;
  }

  if (lastFrameTime === 0) {
    lastFrameTime = now - WAVE_STEP_MS;
  }
  const dt = Math.min(48, Math.max(0, now - lastFrameTime));
  lastFrameTime = now;
  accumulator += dt;

  let steps = 0;
  while (accumulator >= WAVE_STEP_MS && steps < MAX_STEPS_PER_FRAME) {
    field.step();
    accumulator -= WAVE_STEP_MS;
    steps++;
  }
  if (accumulator > WAVE_STEP_MS) {
    accumulator = WAVE_STEP_MS;
  }
  field.renderAlpha = accumulator / WAVE_STEP_MS;

  drawFrame();

  if (field.isActive) {
    warpState.value = "active";
    rafId = requestAnimationFrame(step);
  } else {
    field.reset();
    lastFrameTime = 0;
    accumulator = 0;
    drawFrame();
    warpState.value = "idle";
  }
};

const wake = () => {
  if (!isInteractive.value || document.hidden || isSkippedByContentVis || !hasVisiblePaperZone) {
    return;
  }
  if (!rafId) {
    warpState.value = "active";
    rafId = requestAnimationFrame(step);
  }
};

const syncCanvasSize = () => {
  const el = canvasEl.value;
  if (!el) return;
  const nextVw = window.innerWidth;
  const nextVh = window.innerHeight;
  const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
  if (nextVw === vw && nextVh === vh && nextDpr === dpr && ctx) {
    return;
  }
  vw = nextVw;
  vh = nextVh;
  dpr = nextDpr;
  el.width = Math.max(1, Math.round(vw * dpr));
  el.height = Math.max(1, Math.round(vh * dpr));
  ctx = el.getContext("2d");
  field.resize(vw, vh);
  lastFrameTime = 0;
  accumulator = 0;
  lastMoveTime = 0;
  if (isInteractive.value) {
    drawFrame();
  }
};

const syncInteractiveMode = () => {
  const nextActive = canActivate();
  if (nextActive === isInteractive.value) return;

  isInteractive.value = nextActive;
  emit("active-change", nextActive);

  if (nextActive) {
    syncCanvasSize();
    warpState.value = "idle";
    drawFrame();
  } else {
    stopRaf();
    field.reset();
    lastMoveTime = 0;
    hasLastPointer = false;
    warpState.value = "paused";
  }
};

const onPointerMove = (e: PointerEvent) => {
  if (!isInteractive.value || e.pointerType === "touch") return;
  const mx = e.clientX;
  const my = e.clientY;
  const now = performance.now();

  if (!hasLastPointer) {
    lastMx = mx;
    lastMy = my;
    lastMoveTime = now;
    hasLastPointer = true;
    field.injectImpulse(mx, my, 3.6, 0.24);
    wake();
    return;
  }

  if (now - lastMoveTime < MIN_MOVE_INTERVAL_MS) return;

  const dx = mx - lastMx;
  const dy = my - lastMy;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist < 3) return;

  lastMoveTime = now;
  const subSteps = Math.min(5, Math.max(1, Math.ceil(dist / 22)));
  const amp = Math.min(0.45, Math.max(0.14, dist * 0.014)) / Math.sqrt(subSteps);
  for (let s = 1; s <= subSteps; s++) {
    const t = s / subSteps;
    field.injectImpulse(lastMx + dx * t, lastMy + dy * t, 3.8, amp);
  }

  lastMx = mx;
  lastMy = my;
  wake();
};

const onPointerDown = (e: PointerEvent) => {
  if (!isInteractive.value || e.pointerType === "touch") return;
  if (e.target instanceof Element && e.target.closest("a, button, input, textarea, select, dialog")) {
    return;
  }

  field.injectImpulse(e.clientX, e.clientY, 4.5, 1.15);
  wake();
};

const onPointerOutWindow = () => {
  hasLastPointer = false;
  lastMoveTime = 0;
};

const onScroll = () => {
  if (!isInteractive.value || isSkippedByContentVis || !hasVisiblePaperZone || scrollRafId) return;
  scrollRafId = requestAnimationFrame(() => {
    scrollRafId = 0;
    drawFrame();
  });
};

const onVisibilityChange = () => {
  if (document.hidden) {
    stopRaf();
  } else if (isInteractive.value) {
    drawFrame();
  }
};

const onContentVisChange = (event: Event) => {
  const cvEvent = event as Event & { skipped?: boolean };
  isSkippedByContentVis = Boolean(cvEvent.skipped);
  if (isSkippedByContentVis) {
    stopRaf();
  } else if (isInteractive.value) {
    drawFrame();
  }
};

watch(
  () => props.paused,
  () => {
    syncInteractiveMode();
  }
);

onMounted(() => {
  finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
  reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

  syncInteractiveMode();

  finePointerMq.addEventListener("change", syncInteractiveMode);
  reducedMotionMq.addEventListener("change", syncInteractiveMode);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  document.addEventListener("mouseleave", onPointerOutWindow);
  window.addEventListener("blur", onPointerOutWindow);
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityChange);

  if (hostEl.value) {
    hostEl.value.addEventListener("contentvisibilityautostatechange", onContentVisChange);
    resizeObserver = new ResizeObserver(() => {
      syncCanvasSize();
    });
    resizeObserver.observe(hostEl.value);
  }

  const zones = document.querySelectorAll("[data-paper-zone]");
  if (zones.length > 0 && "IntersectionObserver" in window) {
    zoneObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleZones.add(entry.target);
          else visibleZones.delete(entry.target);
        });
        hasVisiblePaperZone = visibleZones.size > 0;
        if (!hasVisiblePaperZone) {
          stopRaf();
        } else if (isInteractive.value) {
          drawFrame();
        }
      },
      { rootMargin: "120px 0px" }
    );
    zones.forEach((z) => zoneObserver?.observe(z));
  }
});

onUnmounted(() => {
  stopRaf();
  if (scrollRafId) {
    cancelAnimationFrame(scrollRafId);
    scrollRafId = 0;
  }
  finePointerMq?.removeEventListener("change", syncInteractiveMode);
  reducedMotionMq?.removeEventListener("change", syncInteractiveMode);
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("pointerdown", onPointerDown);
  document.removeEventListener("mouseleave", onPointerOutWindow);
  window.removeEventListener("blur", onPointerOutWindow);
  window.removeEventListener("scroll", onScroll);
  document.removeEventListener("visibilitychange", onVisibilityChange);
  hostEl.value?.removeEventListener("contentvisibilityautostatechange", onContentVisChange);
  resizeObserver?.disconnect();
  zoneObserver?.disconnect();
});
</script>
