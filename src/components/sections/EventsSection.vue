<template>
  <section
    id="acara"
    class="reveal-section px-6 py-10 text-center"
    aria-labelledby="heading-acara"
  >
    <p
      class="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-gold-dark"
    >
      Rangkaian Acara
    </p>
    <h2
      id="heading-acara"
      class="mt-1 font-display text-[2rem] font-bold tracking-tight text-sage-dark"
    >
      Waktu &amp; Tempat
    </h2>

    <div class="mt-7 flex flex-col gap-5">
      <MalayCardFrame
        v-for="event in eventList"
        :key="event.id"
        :with-crest="false"
      >
        <article class="p-6 text-center">
          <div
            class="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/65 bg-sage text-gold-light"
            aria-hidden="true"
          >
            <svg
              v-if="event.id === 'akad'"
              viewBox="0 0 24 24"
              class="h-5 w-5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8L12 3z" />
            </svg>
            <svg
              v-else
              viewBox="0 0 24 24"
              class="h-5 w-5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <line x1="16" y1="3" x2="16" y2="7" />
              <line x1="8" y1="3" x2="8" y2="7" />
              <line x1="3" y1="11" x2="21" y2="11" />
            </svg>
          </div>

          <h3 class="font-display text-[1.75rem] font-bold text-sage-dark">
            {{ event.title }}
          </h3>

          <div class="mt-4 space-y-1.5 text-sm text-ink">
            <p class="font-semibold text-gold-dark">
              {{ event.day }}, {{ event.date }}
            </p>
            <p class="tabular-nums text-[15px] font-bold text-sage-dark">
              Pukul {{ event.time }}
            </p>
            <p class="pt-1 text-[13px] leading-relaxed text-ink-muted">
              {{ event.address }}
            </p>
          </div>

          <!-- Simpan ke Kalender -->
          <div class="mt-5 border-t border-gold/25 pt-4">
            <p class="mb-2.5 text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              Simpan ke Kalender
            </p>
            <div class="grid grid-cols-2 gap-2.5">
              <a
                :href="buildGoogleCalendarUrl(event)"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-gold/65 bg-sage px-2.5 py-2 text-[11px] font-medium text-cream transition-colors hover:bg-sage-dark sm:px-3 sm:text-xs"
              >
                <svg
                  viewBox="0 0 24 24"
                  class="h-3.5 w-3.5 shrink-0 text-gold-light sm:h-4 sm:w-4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <line x1="3" y1="11" x2="21" y2="11" />
                </svg>
                <span>Google Calendar</span>
              </a>

              <button
                type="button"
                @click="handleDownloadIcs(event)"
                class="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-gold/55 bg-cream-soft px-2.5 py-2 text-[11px] font-medium text-sage-dark transition-colors hover:bg-gold-light sm:px-3 sm:text-xs"
              >
                <svg
                  viewBox="0 0 24 24"
                  class="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Unduh .ics</span>
              </button>
            </div>
          </div>
        </article>
      </MalayCardFrame>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import MalayCardFrame from '@/components/ornaments/MalayCardFrame.vue'
import { buildGoogleCalendarUrl, downloadIcsFile } from '@/utils/calendar'
import { useToast } from '@/composables/useToast'

const props = defineProps({
  events: {
    type: Object,
    required: true,
  },
})

const { showToast } = useToast()

const eventList = computed(() => [props.events.akad, props.events.resepsi])

function handleDownloadIcs(event) {
  downloadIcsFile(event)
  showToast(`File kalender ${event.title} (.ics) berhasil diunduh.`)
}
</script>
