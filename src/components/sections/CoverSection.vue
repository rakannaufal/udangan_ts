<template>
  <section
    id="cover"
    ref="coverRef"
    class="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-12 py-12 text-center safe-top safe-bottom sm:px-14"
    aria-label="Sampul Undangan"
  >
    <!-- Lapisan 0: Latar sampanye krem lembut berpola damask -->
    <DamaskPatternBg pattern-id="cover-damask-bg" />

    <!-- Lapisan 1: Gorden beludru hijau tua tersibak dengan tali & rumbai emas -->
    <VelvetCurtains variant="parted" uid="cover" />

    <!-- Lapisan 2 & 3: Gerbang lengkungan kubah emas, pilar beralur, dan bunga sudut -->
    <ArchFrameOverlay uid="cover" />

    <!-- Zona Aman Konten Tengah Sampul -->
    <div
      class="relative z-10 flex w-full max-w-[300px] flex-col items-center pt-10"
      :class="{ '[@media(max-height:520px)]:pt-2': guestName }"
    >
      <!-- Foto Pasangan atau Monogram Fallback T & S -->
      <div data-cover-stagger class="mb-4">
        <div
          v-if="couple.coverPhoto"
          class="mx-auto h-44 w-32 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-gold/75 bg-cream-soft p-1 shadow-card"
        >
          <img
            :src="couple.coverPhoto"
            :alt="`Foto ${couple.title}`"
            width="256"
            height="352"
            decoding="async"
            class="h-full w-full rounded-t-full rounded-b-xl object-cover"
          />
        </div>
        <KhatamMonogram v-else :monogram="couple.monogram" size="md" />
      </div>

      <p
        data-cover-stagger
        class="max-w-[47vw] text-balance font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-gold-dark min-[400px]:tracking-[0.22em]"
      >
        {{ couple.subtitle }}
      </p>

      <h1
        data-cover-stagger
        class="mt-2 font-script text-[2.25rem] leading-[1.22] text-sage-dark sm:text-[2.65rem]"
      >
        {{ couple.title }}
      </h1>

      <div
        data-cover-stagger
        class="my-3 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent"
        aria-hidden="true"
      />

      <p
        data-cover-stagger
        class="font-display text-xl font-bold tracking-wide text-sage-dark"
      >
        {{ couple.eventDateShort }}
      </p>

      <p
        data-cover-stagger
        class="mt-1 text-[13px] font-medium leading-relaxed text-ink-muted"
      >
        {{ venueLabel }}
      </p>

      <div v-if="guestName" data-cover-stagger class="mt-5 w-full max-w-[64vw]">
        <p class="text-xs font-medium text-ink-muted">Kepada Yth.</p>
        <p class="mt-1 break-words text-balance font-display text-xl font-bold leading-tight text-sage-dark">
          <bdi>{{ guestName }}</bdi>
        </p>
      </div>

      <!-- Tombol Buka Undangan berbingkai emas ganda -->
      <div data-cover-stagger class="max-w-full" :class="guestName ? 'mt-5' : 'mt-7'">
        <button
          type="button"
          @click="$emit('open')"
          class="inline-flex min-h-[48px] max-w-full items-center justify-center gap-2.5 rounded-full border border-gold/80 bg-sage px-[min(1.75rem,6vw)] py-3 text-sm font-medium tracking-wide text-cream shadow-card ring-1 ring-gold/40 ring-offset-2 ring-offset-cream transition-transform duration-150 hover:bg-sage-dark active:scale-[0.98]"
        >
          <svg
            viewBox="0 0 24 24"
            class="h-4 w-4 shrink-0 text-gold-light"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <polyline points="3 7 12 13 21 7" />
          </svg>
          <span>{{ isOpened ? 'Lihat Isi Undangan' : 'Buka Undangan' }}</span>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import DamaskPatternBg from '@/components/ornaments/DamaskPatternBg.vue'
import VelvetCurtains from '@/components/ornaments/VelvetCurtains.vue'
import ArchFrameOverlay from '@/components/ornaments/ArchFrameOverlay.vue'
import KhatamMonogram from '@/components/ornaments/KhatamMonogram.vue'

const props = defineProps({
  couple: {
    type: Object,
    required: true,
  },
  venueLabel: {
    type: String,
    required: true,
  },
  guestName: {
    type: String,
    default: '',
  },
  isOpened: {
    type: Boolean,
    default: false,
  },
  shouldAnimateStagger: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['open'])

const coverRef = ref(null)
let hasPlayedStagger = false
let ctx = null

function prepareHiddenState() {
  if (!coverRef.value) return
  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches
  const items = coverRef.value.querySelectorAll('[data-cover-stagger]')
  if (prefersReduced) {
    gsap.set(items, { opacity: 0 })
  } else {
    gsap.set(items, { opacity: 0, y: 16, scale: 0.98 })
  }
}

function playStaggerEntrance() {
  if (hasPlayedStagger || !coverRef.value) return
  hasPlayedStagger = true

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches
  const items = coverRef.value.querySelectorAll('[data-cover-stagger]')

  ctx = gsap.context(() => {
    if (prefersReduced) {
      gsap.to(items, {
        opacity: 1,
        duration: 0.35,
        stagger: 0.05,
        ease: 'power1.out',
        clearProps: 'opacity',
      })
      return
    }

    gsap.to(items, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    })
  }, coverRef.value)
}

watch(
  () => props.shouldAnimateStagger,
  (ready) => {
    if (ready) {
      playStaggerEntrance()
    }
  }
)

onMounted(() => {
  prepareHiddenState()
  if (props.shouldAnimateStagger) {
    playStaggerEntrance()
  }
})

onUnmounted(() => {
  if (ctx) {
    ctx.revert()
    ctx = null
  }
})
</script>
