<template>
  <section
    id="contact"
    class="bg-dark-ink section-defer py-20 sm:py-24 lg:py-28 border-t border-dark-border"
  >
    <div class="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div class="lg:col-span-6 space-y-6">
          <div class="space-y-3">
            <p class="font-mono-tabular text-xs uppercase tracking-widest text-mint">
              DIRECT CONTACT · JAKARTA BARAT (UTC+7)
            </p>
            <h2 class="font-display font-semibold text-on-dark tracking-[-0.02em] leading-[0.98] text-[clamp(2.35rem,5vw,4.15rem)] text-balance">
              Start a direct conversation.
            </h2>
            <p class="text-base sm:text-lg text-on-dark-muted leading-relaxed max-w-[46ch] text-pretty">
              Open to Front-End and Native Android engineering roles, product builds, and technical interviews.
            </p>
          </div>

          <div class="border-t border-dark-border divide-y divide-dark-border">
            <div class="py-4 flex flex-wrap items-center justify-between gap-3">
              <div class="min-w-0">
                <div class="font-mono-tabular text-xs text-on-dark-muted">Email</div>
                <a
                  :href="`mailto:${profile.email}`"
                  class="font-mono-tabular text-sm sm:text-base font-semibold text-on-dark underline decoration-highlighter decoration-2 underline-offset-4 hover:text-highlighter transition-colors break-all"
                >
                  {{ profile.email }}
                </a>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <a
                  :href="`mailto:${profile.email}`"
                  class="h-9 px-3.5 rounded-full border border-dark-border bg-dark-surface text-xs font-semibold text-on-dark inline-flex items-center hover:border-highlighter transition-colors"
                >
                  Mail &rarr;
                </a>
                <button
                  type="button"
                  class="h-9 px-3.5 rounded-full border border-dark-border bg-dark-surface text-xs font-semibold text-on-dark hover:border-highlighter active:scale-95 transition-all"
                  @click="emit('copy-email')"
                >
                  {{ emailCopied ? "Copied" : "Copy" }}
                </button>
              </div>
            </div>

            <div class="py-4 flex flex-wrap items-center justify-between gap-3">
              <div class="min-w-0">
                <div class="font-mono-tabular text-xs text-on-dark-muted">WhatsApp &amp; Phone</div>
                <a
                  :href="profile.phoneHref"
                  class="font-mono-tabular text-sm sm:text-base font-semibold text-on-dark underline decoration-mint decoration-2 underline-offset-4 hover:text-mint transition-colors"
                >
                  {{ profile.phoneDisplay }}
                </a>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <a
                  :href="profile.whatsappHref"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="h-9 px-3.5 rounded-full border border-dark-border bg-dark-surface text-xs font-semibold text-on-dark inline-flex items-center hover:border-mint transition-colors"
                >
                  WhatsApp &nearr;
                </a>
                <button
                  type="button"
                  class="h-9 px-3.5 rounded-full border border-dark-border bg-dark-surface text-xs font-semibold text-on-dark hover:border-mint active:scale-95 transition-all"
                  @click="emit('copy-phone')"
                >
                  {{ phoneCopied ? "Copied" : "Copy" }}
                </button>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a
              :href="cvHref"
              target="_blank"
              rel="noopener noreferrer"
              class="pill-cta pill-cta-inverted h-10 px-5 text-xs sm:text-sm"
            >
              <span>Download CV (PDF)</span>
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>

            <a
              :href="profile.github"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-dark-outline h-10 px-4 text-xs sm:text-sm"
            >
              <span>GitHub</span>
              <span aria-hidden="true">&nearr;</span>
            </a>

            <a
              :href="profile.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-dark-outline h-10 px-4 text-xs sm:text-sm"
            >
              <span>LinkedIn</span>
              <span aria-hidden="true">&nearr;</span>
            </a>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="contact-note-card p-6 sm:p-8">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-hairline">
              <h3 class="font-display text-2xl font-semibold text-ink">
                Leave a note
              </h3>
              <span class="px-2.5 py-1 rounded-full bg-surface-muted border border-hairline font-mono-tabular text-xs text-ink-secondary">
                Direct message
              </span>
            </div>

            <form
              class="space-y-4"
              novalidate
              @submit.prevent="submitMessage"
            >
              <input
                v-model="botcheck"
                type="checkbox"
                name="botcheck"
                class="hidden"
                tabindex="-1"
                autocomplete="off"
              />

              <div>
                <label for="contact-name" class="block font-mono-tabular text-xs font-semibold uppercase tracking-wide text-ink mb-1.5">
                  Your name
                </label>
                <input
                  id="contact-name"
                  ref="nameInputEl"
                  v-model="form.name"
                  name="name"
                  type="text"
                  required
                  autocomplete="name"
                  :disabled="isSubmitting"
                  :aria-invalid="Boolean(visibleErrors.name)"
                  :aria-describedby="visibleErrors.name ? 'contact-name-error' : undefined"
                  placeholder="Your name or team"
                  class="field-input"
                  :class="{ 'field-invalid': Boolean(visibleErrors.name) }"
                  @blur="handleBlur('name')"
                />
                <div v-if="visibleErrors.name" id="contact-name-error" class="field-error">
                  <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>{{ visibleErrors.name }}</span>
                </div>
              </div>

              <div>
                <label for="contact-email" class="block font-mono-tabular text-xs font-semibold uppercase tracking-wide text-ink mb-1">
                  Email address
                </label>
                <span id="contact-email-hint" class="block text-xs text-ink-tertiary mb-1.5">
                  Format: name@company.com
                </span>
                <input
                  id="contact-email"
                  ref="emailInputEl"
                  v-model="form.email"
                  name="email"
                  type="email"
                  required
                  autocomplete="email"
                  :disabled="isSubmitting"
                  :aria-invalid="Boolean(visibleErrors.email)"
                  :aria-describedby="visibleErrors.email ? 'contact-email-hint contact-email-error' : 'contact-email-hint'"
                  placeholder="name@company.com"
                  class="field-input"
                  :class="{ 'field-invalid': Boolean(visibleErrors.email) }"
                  @blur="handleBlur('email')"
                />
                <div v-if="visibleErrors.email" id="contact-email-error" class="field-error">
                  <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>{{ visibleErrors.email }}</span>
                </div>
              </div>

              <div>
                <label for="contact-message" class="block font-mono-tabular text-xs font-semibold uppercase tracking-wide text-ink mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  ref="messageInputEl"
                  v-model="form.message"
                  name="message"
                  rows="4"
                  required
                  minlength="8"
                  :disabled="isSubmitting"
                  :aria-invalid="Boolean(visibleErrors.message)"
                  :aria-describedby="visibleErrors.message ? 'contact-message-error' : undefined"
                  placeholder="Share details about the role, project scope, or timeline..."
                  class="field-input resize-y"
                  :class="{ 'field-invalid': Boolean(visibleErrors.message) }"
                  @blur="handleBlur('message')"
                ></textarea>
                <div v-if="visibleErrors.message" id="contact-message-error" class="field-error">
                  <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>{{ visibleErrors.message }}</span>
                </div>
              </div>

              <div class="pt-1">
                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="pill-cta w-full h-11 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <svg
                    v-if="isSubmitting"
                    class="btn-spinner w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" opacity="0.25" />
                    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                  </svg>
                  <span>{{ isSubmitting ? "Sending message..." : "Send message" }}</span>
                  <span v-if="!isSubmitting" aria-hidden="true">&rarr;</span>
                </button>
              </div>

              <div
                v-if="formFeedback"
                role="status"
                class="rounded-inner border px-3.5 py-2.5 text-xs sm:text-sm font-medium flex items-start gap-2"
                :class="formFeedback.type === 'success'
                  ? 'bg-[#E9F6EE] border-success text-success'
                  : 'bg-[#FDF0EE] border-danger text-danger'"
              >
                <span>{{ formFeedback.text }}</span>
              </div>
            </form>

            <div aria-live="polite" class="visually-hidden">{{ liveAnnouncement }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onUnmounted, reactive, ref } from "vue";
import { profile } from "~/data/portfolio";

type FieldName = "name" | "email" | "message";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_LABELS: Record<FieldName, string> = {
  name: "Your name",
  email: "Email address",
  message: "Message",
};

const props = defineProps<{
  cvHref: string;
  emailCopied: boolean;
  phoneCopied: boolean;
  web3formsAccessKey: string;
}>();

const emit = defineEmits<{
  (e: "copy-email"): void;
  (e: "copy-phone"): void;
  (e: "toast", message: string): void;
}>();

const nameInputEl = ref<HTMLInputElement | null>(null);
const emailInputEl = ref<HTMLInputElement | null>(null);
const messageInputEl = ref<HTMLTextAreaElement | null>(null);

const form = reactive({ name: "", email: "", message: "" });
const touched = reactive<Record<FieldName, boolean>>({ name: false, email: false, message: false });
const botcheck = ref(false);
const isSubmitting = ref(false);
const formFeedback = ref<{ type: "success" | "error"; text: string } | null>(null);
const liveAnnouncement = ref("");
let announceTimer: ReturnType<typeof setTimeout> | null = null;

const rawErrors = computed<Record<FieldName, string>>(() => ({
  name: form.name.trim() ? "" : "Please enter your name.",
  email: EMAIL_RE.test(form.email.trim())
    ? ""
    : "Please enter a valid email address, such as name@company.com.",
  message: form.message.trim().length >= 8 ? "" : "Please enter a message of at least 8 characters.",
}));

const visibleErrors = computed<Record<FieldName, string>>(() => ({
  name: touched.name ? rawErrors.value.name : "",
  email: touched.email ? rawErrors.value.email : "",
  message: touched.message ? rawErrors.value.message : "",
}));

const announce = (text: string) => {
  if (announceTimer) clearTimeout(announceTimer);
  liveAnnouncement.value = "";
  announceTimer = setTimeout(() => {
    liveAnnouncement.value = text;
  }, 400);
};

const handleBlur = (field: FieldName) => {
  touched[field] = true;
  const err = rawErrors.value[field];
  if (err) announce(`${FIELD_LABELS[field]}: ${err}`);
};

const resetForm = () => {
  form.name = "";
  form.email = "";
  form.message = "";
  touched.name = false;
  touched.email = false;
  touched.message = false;
  botcheck.value = false;
  liveAnnouncement.value = "";
};

const submitMessage = async () => {
  if (isSubmitting.value) return;
  formFeedback.value = null;

  touched.name = true;
  touched.email = true;
  touched.message = true;

  const firstInvalid = (["name", "email", "message"] as const).find((k) => rawErrors.value[k]);
  if (firstInvalid) {
    const targetEl = { name: nameInputEl, email: emailInputEl, message: messageInputEl }[firstInvalid].value;
    targetEl?.focus();
    announce(`${FIELD_LABELS[firstInvalid]}: ${rawErrors.value[firstInvalid]}`);
    emit("toast", "Please check the highlighted fields.");
    return;
  }

  if (botcheck.value) {
    formFeedback.value = { type: "success", text: "Thank you. Your message has been sent." };
    emit("toast", "Message sent.");
    resetForm();
    return;
  }

  isSubmitting.value = true;
  try {
    if (!props.web3formsAccessKey) {
      const subject = encodeURIComponent(`Portfolio Message from ${form.name}`);
      const body = encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      formFeedback.value = {
        type: "success",
        text: `Opening your email client to send this note to ${profile.email}.`,
      };
      emit("toast", "Opening email client...");
      return;
    }

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: props.web3formsAccessKey,
        name: form.name,
        email: form.email,
        message: form.message,
        subject: `Portfolio inquiry from ${form.name}`,
        from_name: "Tito Portfolio Website",
      }),
    });

    const result = await response.json();
    if (result.success) {
      formFeedback.value = {
        type: "success",
        text: "Thank you. Your message has been delivered to Tito's inbox.",
      };
      emit("toast", "Message sent successfully.");
      resetForm();
    } else {
      const errText = result.message || `Could not deliver message. Please email ${profile.email} directly.`;
      formFeedback.value = { type: "error", text: errText };
      emit("toast", errText);
    }
  } catch {
    const netText = `Network error while sending. Please email ${profile.email} directly.`;
    formFeedback.value = { type: "error", text: netText };
    emit("toast", netText);
  } finally {
    isSubmitting.value = false;
  }
};

onUnmounted(() => {
  if (announceTimer) clearTimeout(announceTimer);
});
</script>
