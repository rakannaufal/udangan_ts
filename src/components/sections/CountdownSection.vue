<template>
  <section
    id="countdown"
    class="reveal-section px-6 py-6 text-center"
    aria-labelledby="heading-countdown"
  >
    <MalayCardFrame>
      <div class="px-5 pb-7 pt-3">
        <h2
          id="heading-countdown"
          class="font-display text-[1.65rem] font-bold tracking-tight text-sage-dark"
        >
          {{ isExpired ? countdown.finishedTitle : countdown.heading }}
        </h2>

        <p class="mt-1 text-[13px] font-medium tracking-wide text-ink-muted">
          {{ countdown.subheading }}
        </p>

        <!-- Pesan khusus jika waktu telah lewat -->
        <p
          v-if="isExpired"
          class="mt-4 rounded-2xl border border-gold/40 bg-sage px-4 py-4 text-sm leading-relaxed text-cream"
        >
          {{ countdown.finishedMessage }}
        </p>

        <!-- Penghitung waktu mundur bernuansa beludru hijau tua & bingkai emas -->
        <div
          v-else
          class="mt-5 grid grid-cols-4 gap-2.5"
          role="timer"
          aria-live="off"
        >
          <div
            v-for="unit in units"
            :key="unit.label"
            class="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-gold/70 bg-sage px-2 py-3.5 shadow-sm ring-1 ring-gold/25 ring-inset"
          >
            <span
              class="mb-1 h-1.5 w-1.5 rotate-45 bg-gold-light/75"
              aria-hidden="true"
            />
            <span
              class="tabular-nums font-display text-2xl font-bold text-gold-light sm:text-[1.75rem]"
            >
              {{ unit.value }}
            </span>
            <span class="mt-0.5 text-[11px] font-medium text-cream/90">
              {{ unit.label }}
            </span>
          </div>
        </div>
      </div>
    </MalayCardFrame>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import MalayCardFrame from '@/components/ornaments/MalayCardFrame.vue'
import { useCountdown } from '@/composables/useCountdown'

const props = defineProps({
  countdown: {
    type: Object,
    required: true,
  },
})

const { days, hours, minutes, seconds, isExpired } = useCountdown(
  props.countdown.targetIso
)

const units = computed(() => [
  { label: 'Hari', value: days.value },
  { label: 'Jam', value: hours.value },
  { label: 'Menit', value: minutes.value },
  { label: 'Detik', value: seconds.value },
])
</script>
