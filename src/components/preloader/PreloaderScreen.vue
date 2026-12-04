<template>
  <div
    ref="rootRef"
    class="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden select-none"
    role="status"
    aria-live="polite"
    aria-label="Memuat undangan pernikahan"
  >
    <!-- Panggung Jendela Gorden (Maks 480px terpusat tepat di atas CoverSection) -->
    <div
      class="relative mx-auto h-full w-full max-w-[480px] overflow-hidden shadow-frame"
    >
      <!-- Gorden Beludru SVG yang menutup penuh lalu menyibak melengkung mulus menjadi posisi Cover -->
      <div ref="curtainsWrapRef" class="pointer-events-none absolute inset-0 z-10">
        <VelvetCurtains variant="closed" uid="preloader" />
      </div>

      <!-- Bingkai Gerbang Emas + Pilar + Bunga Sudut -->
      <div ref="archOverlayRef" class="pointer-events-none absolute inset-0 z-20">
        <ArchFrameOverlay uid="preloader" />
      </div>

      <!-- Konten Tengah Loading: cukup animasi logo yang seragam + Basmalah -->
      <div
        ref="centerContentRef"
        class="safe-top safe-bottom relative z-30 flex h-full w-full flex-col items-center justify-center px-10 text-center"
      >
        <div
          ref="emblemWrapRef"
          class="mb-5 drop-shadow-[0_12px_28px_rgba(16,25,10,0.55)]"
        >
          <KhatamMonogram :monogram="monogram" size="lg" />
        </div>

        <div
          ref="textScrimRef"
          class="flex w-full max-w-[280px] flex-col items-center rounded-2xl bg-[#18260F]/85 px-5 py-3.5 shadow-card ring-1 ring-[#E8C56B]/35 backdrop-blur-[2px]"
        >
          <p
            ref="bismillahArabicRef"
            lang="ar"
            dir="rtl"
            class="font-arabic text-[1.55rem] leading-[2.05] text-[#FFF9EC] sm:text-[1.75rem]"
          >
            {{ basmalahArabic }}
          </p>

          <p
            ref="bismillahLatinRef"
            class="mt-1 font-display text-[15px] font-semibold italic tracking-wide text-gold-light sm:text-base"
          >
            {{ basmalahLatin }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import ArchFrameOverlay from '@/components/ornaments/ArchFrameOverlay.vue'
import VelvetCurtains from '@/components/ornaments/VelvetCurtains.vue'
import KhatamMonogram from '@/components/ornaments/KhatamMonogram.vue'
import { usePreloader } from '@/composables/usePreloader'

const props = defineProps({
  monogram: {
    type: String,
    required: true,
  },
  basmalahArabic: {
    type: String,
    required: true,
  },
  basmalahLatin: {
    type: String,
    required: true,
  },
  imageUrls: {
    type: Array,
    default: () => [],
  },
  audioSrc: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['doors-opening', 'completed'])

const rootRef = ref(null)
const curtainsWrapRef = ref(null)
const archOverlayRef = ref(null)
const centerContentRef = ref(null)
const emblemWrapRef = ref(null)
const textScrimRef = ref(null)
const bismillahArabicRef = ref(null)
const bismillahLatinRef = ref(null)

const { canReveal, prefersReducedMotion, startLoading } = usePreloader({
  imageUrls: props.imageUrls,
  audioSrc: props.audioSrc,
})

let ctx = null
let hasStartedExit = false

const PARTED_PATHS = {
  '.curtain-body-left': 'M0 0 H196 C154 170, 92 340, 48 525 C78 635, 96 735, 102 844 H0 Z',
  '.curtain-fold-left': 'M28 0 C22 180, 18 350, 32 525 C46 640, 56 740, 58 844',
  '.curtain-sheen-left': 'M112 0 C90 175, 62 345, 42 525 C62 635, 76 740, 82 844',
  '.curtain-trim-left': 'M192 0 C150 170, 88 340, 44 525 C74 635, 92 735, 98 844',
  '.curtain-stitch-left': 'M187 0 C145 170, 83 340, 39 525 C69 635, 87 735, 93 844',
  '.curtain-body-right': 'M480 0 H284 C326 170, 388 340, 432 525 C402 635, 384 735, 378 844 H480 Z',
  '.curtain-fold-right': 'M452 0 C458 180, 462 350, 448 525 C434 640, 424 740, 422 844',
  '.curtain-sheen-right': 'M368 0 C390 175, 418 345, 438 525 C418 635, 404 740, 398 844',
  '.curtain-trim-right': 'M288 0 C330 170, 392 340, 436 525 C406 635, 388 735, 382 844',
  '.curtain-stitch-right': 'M293 0 C335 170, 397 340, 441 525 C411 635, 393 735, 387 844',
}

function runEntranceAnimation() {
  if (!rootRef.value) return

  if (prefersReducedMotion) {
    gsap.fromTo(
      centerContentRef.value,
      { opacity: 0 },
      { opacity: 1, duration: 0.35, ease: 'power1.out' }
    )
    return
  }

  ctx = gsap.context(() => {
    const drawPaths = emblemWrapRef.value?.querySelectorAll('.khatam-draw-path') || []
    const monogramText = emblemWrapRef.value?.querySelector('.khatam-monogram-text')
    const dots = emblemWrapRef.value?.querySelector('.khatam-dots')
    const ring = emblemWrapRef.value?.querySelector('.khatam-ring')

    drawPaths.forEach((path) => {
      if (typeof path.getTotalLength === 'function') {
        const len = path.getTotalLength()
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
        })
      }
    })

    gsap.set(monogramText, { opacity: 0, scale: 0.86 })
    gsap.set(dots, { opacity: 0, scale: 0.9, transformOrigin: 'center center' })
    gsap.set(ring, { opacity: 0 })
    gsap.set(
      [textScrimRef.value, bismillahArabicRef.value, bismillahLatinRef.value],
      { opacity: 0, y: 12 }
    )

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })

    tl.to(ring, { opacity: 1, duration: 0.4 })
      .to(
        drawPaths,
        {
          strokeDashoffset: 0,
          duration: 1.05,
          stagger: 0.1,
          ease: 'power2.inOut',
        },
        '-=0.25'
      )
      .to(
        dots,
        {
          opacity: 1,
          scale: 1,
          duration: 0.35,
        },
        '-=0.4'
      )
      .to(
        monogramText,
        {
          opacity: 1,
          scale: 1,
          duration: 0.48,
          ease: 'back.out(1.2)',
        },
        '-=0.5'
      )
      .to(
        [textScrimRef.value, bismillahArabicRef.value, bismillahLatinRef.value],
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.1,
        },
        '-=0.35'
      )
      // Denyut napas lembut pada logo selama menunggu gorden terbuka
      .to(emblemWrapRef.value, {
        scale: 1.03,
        duration: 0.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
  }, rootRef.value)
}

function runSmoothCurtainMorph() {
  if (hasStartedExit || !rootRef.value) return
  hasStartedExit = true

  if (prefersReducedMotion) {
    emit('doors-opening')
    gsap.to(rootRef.value, {
      opacity: 0,
      duration: 0.4,
      ease: 'power1.out',
      onComplete: () => emit('completed'),
    })
    return
  }

  const exitTl = gsap.timeline({
    onComplete: () => emit('completed'),
  })

  // 1. Pudarkan perlahan konten logo & Basmalah
  exitTl.to(centerContentRef.value, {
    opacity: 0,
    scale: 0.95,
    duration: 0.32,
    ease: 'power2.out',
  })

  // 2. Sibakkan gorden beludru secara organik melengkung menuju bentuk tirai ikat tali di Cover
  exitTl.addLabel('curtainOpen', '-=0.05')
  exitTl.add(() => {
    emit('doors-opening')
  }, 'curtainOpen+=0.25')

  Object.entries(PARTED_PATHS).forEach(([selector, targetD]) => {
    const el = curtainsWrapRef.value?.querySelector(selector)
    if (el) {
      exitTl.to(
        el,
        {
          attr: { d: targetD },
          duration: 1.35,
          ease: 'power3.inOut',
        },
        'curtainOpen'
      )
    }
  })

  // 3. Ayunkan tali rumbai emas bersamaan saat pinggang gorden merapat terikat
  const leftTassel = curtainsWrapRef.value?.querySelector('.curtain-tassel-left')
  const rightTassel = curtainsWrapRef.value?.querySelector('.curtain-tassel-right')

  if (leftTassel) {
    exitTl.fromTo(
      leftTassel,
      { opacity: 0, scale: 0.75, rotation: 14, transformOrigin: '10px 508px' },
      { opacity: 1, scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(1.4)' },
      'curtainOpen+=0.62'
    )
  }
  if (rightTassel) {
    exitTl.fromTo(
      rightTassel,
      { opacity: 0, scale: 0.75, rotation: -14, transformOrigin: '470px 508px' },
      { opacity: 1, scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(1.4)' },
      'curtainOpen+=0.62'
    )
  }

  // 4. Lepaskan preloader mulus tepat di atas Cover yang bentuk tirai & gerbangnya identik
  exitTl.to(
    rootRef.value,
    {
      opacity: 0,
      duration: 0.18,
      ease: 'power1.out',
    },
    '>-0.05'
  )
}

watch(canReveal, (ready) => {
  if (ready) {
    runSmoothCurtainMorph()
  }
})

onMounted(() => {
  runEntranceAnimation()
  startLoading()
})

onUnmounted(() => {
  if (ctx) {
    ctx.revert()
    ctx = null
  }
})
</script>
