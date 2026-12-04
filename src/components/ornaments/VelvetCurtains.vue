<template>
  <!-- Gorden Beludru Hijau Tua (mendukung mode 'parted' di Cover dan animasi morph smooth di Preloader) -->
  <svg
    viewBox="0 0 480 844"
    preserveAspectRatio="none"
    class="pointer-events-none absolute inset-0 h-full w-full select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="`velvet-l-${uid}`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#17230F" />
        <stop offset="28%" stop-color="#354C21" />
        <stop offset="54%" stop-color="#1D2C12" />
        <stop offset="78%" stop-color="#48632D" />
        <stop offset="100%" stop-color="#223416" />
      </linearGradient>
      <linearGradient :id="`velvet-r-${uid}`" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0%" stop-color="#17230F" />
        <stop offset="28%" stop-color="#354C21" />
        <stop offset="54%" stop-color="#1D2C12" />
        <stop offset="78%" stop-color="#48632D" />
        <stop offset="100%" stop-color="#223416" />
      </linearGradient>
      <linearGradient :id="`gold-cord-${uid}`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F6DF98" />
        <stop offset="55%" stop-color="#C89B3C" />
        <stop offset="100%" stop-color="#7D5718" />
      </linearGradient>
    </defs>

    <!-- Gorden Kiri -->
    <g class="curtain-group-left">
      <path
        class="curtain-body-left"
        :d="variant === 'closed' ? CLOSED_LEFT : PARTED_LEFT"
        :fill="`url(#velvet-l-${uid})`"
      />
      <!-- Bayangan lipatan kain kiri -->
      <path
        class="curtain-fold-left"
        :d="variant === 'closed' ? CLOSED_FOLD_LEFT : PARTED_FOLD_LEFT"
        fill="none"
        stroke="#101809"
        stroke-opacity="0.46"
        stroke-width="11"
      />
      <path
        class="curtain-sheen-left"
        :d="variant === 'closed' ? CLOSED_SHEEN_LEFT : PARTED_SHEEN_LEFT"
        fill="none"
        stroke="#5D7B3B"
        stroke-opacity="0.28"
        stroke-width="8"
      />
      <!-- Pita emas sepanjang tepi belahan dalam kiri -->
      <path
        class="curtain-trim-left"
        :d="variant === 'closed' ? CLOSED_TRIM_LEFT : PARTED_TRIM_LEFT"
        fill="none"
        stroke="#D8AC4E"
        stroke-width="5.5"
      />
      <path
        class="curtain-stitch-left"
        :d="variant === 'closed' ? CLOSED_STITCH_LEFT : PARTED_STITCH_LEFT"
        fill="none"
        stroke="#F6DF98"
        stroke-width="1.2"
        stroke-dasharray="5 3"
      />

      <!-- Tali ikat emas & rumbai bullion kiri -->
      <g
        class="curtain-tassel-left"
        :style="variant === 'closed' ? 'opacity: 0' : 'opacity: 1'"
      >
        <path
          d="M10 508 Q29 532 52 524"
          fill="none"
          :stroke="`url(#gold-cord-${uid})`"
          stroke-width="7"
          stroke-linecap="round"
        />
        <g transform="translate(46, 526)">
          <circle cx="0" cy="0" r="5" fill="#F2D27A" stroke="#7D5718" stroke-width="1" />
          <path d="M-8 6 H8 L12 46 H-12 Z" :fill="`url(#gold-cord-${uid})`" stroke="#6B470F" stroke-width="0.9" />
          <line x1="-6" y1="12" x2="-8" y2="46" stroke="#6B470F" stroke-width="0.8" />
          <line x1="0" y1="12" x2="0" y2="46" stroke="#6B470F" stroke-width="0.8" />
          <line x1="6" y1="12" x2="8" y2="46" stroke="#6B470F" stroke-width="0.8" />
        </g>
      </g>
    </g>

    <!-- Gorden Kanan -->
    <g class="curtain-group-right">
      <path
        class="curtain-body-right"
        :d="variant === 'closed' ? CLOSED_RIGHT : PARTED_RIGHT"
        :fill="`url(#velvet-r-${uid})`"
      />
      <path
        class="curtain-fold-right"
        :d="variant === 'closed' ? CLOSED_FOLD_RIGHT : PARTED_FOLD_RIGHT"
        fill="none"
        stroke="#101809"
        stroke-opacity="0.46"
        stroke-width="11"
      />
      <path
        class="curtain-sheen-right"
        :d="variant === 'closed' ? CLOSED_SHEEN_RIGHT : PARTED_SHEEN_RIGHT"
        fill="none"
        stroke="#5D7B3B"
        stroke-opacity="0.28"
        stroke-width="8"
      />
      <!-- Pita emas sepanjang tepi belahan dalam kanan -->
      <path
        class="curtain-trim-right"
        :d="variant === 'closed' ? CLOSED_TRIM_RIGHT : PARTED_TRIM_RIGHT"
        fill="none"
        stroke="#D8AC4E"
        stroke-width="5.5"
      />
      <path
        class="curtain-stitch-right"
        :d="variant === 'closed' ? CLOSED_STITCH_RIGHT : PARTED_STITCH_RIGHT"
        fill="none"
        stroke="#F6DF98"
        stroke-width="1.2"
        stroke-dasharray="5 3"
      />

      <!-- Tali ikat emas & rumbai bullion kanan -->
      <g
        class="curtain-tassel-right"
        :style="variant === 'closed' ? 'opacity: 0' : 'opacity: 1'"
      >
        <path
          d="M470 508 Q451 532 428 524"
          fill="none"
          :stroke="`url(#gold-cord-${uid})`"
          stroke-width="7"
          stroke-linecap="round"
        />
        <g transform="translate(434, 526)">
          <circle cx="0" cy="0" r="5" fill="#F2D27A" stroke="#7D5718" stroke-width="1" />
          <path d="M-8 6 H8 L12 46 H-12 Z" :fill="`url(#gold-cord-${uid})`" stroke="#6B470F" stroke-width="0.9" />
          <line x1="-6" y1="12" x2="-8" y2="46" stroke="#6B470F" stroke-width="0.8" />
          <line x1="0" y1="12" x2="0" y2="46" stroke="#6B470F" stroke-width="0.8" />
          <line x1="6" y1="12" x2="8" y2="46" stroke="#6B470F" stroke-width="0.8" />
        </g>
      </g>
    </g>
  </svg>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'parted', // 'parted' | 'closed'
  },
  uid: {
    type: String,
    default: 'cover',
  },
})

// Koordinat tepat terikat sama jumlah & jenis perintah Bezier-nya agar GSAP morph mulus 60fps
const CLOSED_LEFT = 'M0 0 H241 C241 170, 241 340, 241 525 C241 635, 241 735, 241 844 H0 Z'
const PARTED_LEFT = 'M0 0 H196 C154 170, 92 340, 48 525 C78 635, 96 735, 102 844 H0 Z'

const CLOSED_FOLD_LEFT = 'M72 0 C72 180, 72 350, 72 525 C72 640, 72 740, 72 844'
const PARTED_FOLD_LEFT = 'M28 0 C22 180, 18 350, 32 525 C46 640, 56 740, 58 844'

const CLOSED_SHEEN_LEFT = 'M165 0 C165 175, 165 345, 165 525 C165 635, 165 740, 165 844'
const PARTED_SHEEN_LEFT = 'M112 0 C90 175, 62 345, 42 525 C62 635, 76 740, 82 844'

const CLOSED_TRIM_LEFT = 'M238 0 C238 170, 238 340, 238 525 C238 635, 238 735, 238 844'
const PARTED_TRIM_LEFT = 'M192 0 C150 170, 88 340, 44 525 C74 635, 92 735, 98 844'

const CLOSED_STITCH_LEFT = 'M233 0 C233 170, 233 340, 233 525 C233 635, 233 735, 233 844'
const PARTED_STITCH_LEFT = 'M187 0 C145 170, 83 340, 39 525 C69 635, 87 735, 93 844'

const CLOSED_RIGHT = 'M480 0 H239 C239 170, 239 340, 239 525 C239 635, 239 735, 239 844 H480 Z'
const PARTED_RIGHT = 'M480 0 H284 C326 170, 388 340, 432 525 C402 635, 384 735, 378 844 H480 Z'

const CLOSED_FOLD_RIGHT = 'M408 0 C408 180, 408 350, 408 525 C408 640, 408 740, 408 844'
const PARTED_FOLD_RIGHT = 'M452 0 C458 180, 462 350, 448 525 C434 640, 424 740, 422 844'

const CLOSED_SHEEN_RIGHT = 'M315 0 C315 175, 315 345, 315 525 C315 635, 315 740, 315 844'
const PARTED_SHEEN_RIGHT = 'M368 0 C390 175, 418 345, 438 525 C418 635, 404 740, 398 844'

const CLOSED_TRIM_RIGHT = 'M242 0 C242 170, 242 340, 242 525 C242 635, 242 735, 242 844'
const PARTED_TRIM_RIGHT = 'M288 0 C330 170, 392 340, 436 525 C406 635, 388 735, 382 844'

const CLOSED_STITCH_RIGHT = 'M247 0 C247 170, 247 340, 247 525 C247 635, 247 735, 247 844'
const PARTED_STITCH_RIGHT = 'M293 0 C335 170, 397 340, 441 525 C411 635, 393 735, 387 844'
</script>
