<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <!-- Cahaya sampanye krem lembut di bagian tengah -->
    <div
      class="absolute inset-0"
      style="
        background: radial-gradient(
          ellipse 85% 75% at 50% 44%,
          #fcf5e6 0%,
          #f5e8ce 58%,
          #e8d3ab 100%
        );
      "
    />

    <!-- Pola Damask Arabesque bernuansa gading keemasan halus -->
    <svg
      class="absolute inset-0 h-full w-full opacity-[0.18]"
      aria-hidden="true"
    >
      <defs>
        <pattern
          :id="patternId"
          width="88"
          height="112"
          patternUnits="userSpaceOnUse"
        >
          <g fill="none" stroke="#B89143" stroke-width="0.9">
            <!-- Medali sulur damask di tengah -->
            <path
              d="M44 10 C55 24, 65 36, 44 56 C23 36, 33 24, 44 10 Z"
              fill="#C89B3C"
              fill-opacity="0.14"
            />
            <path
              d="M44 56 C55 76, 65 88, 44 102 C23 88, 33 76, 44 56 Z"
              fill="#C89B3C"
              fill-opacity="0.14"
            />
            <!-- Kelopak samping melengkung -->
            <path d="M44 26 C32 34, 20 38, 12 56 C20 74, 32 78, 44 86" />
            <path d="M44 26 C56 34, 68 38, 76 56 C68 74, 56 78, 44 86" />
            <!-- Sambungan sudut agar pola menyambung mulus -->
            <path d="M0 0 C12 12, 12 22, 0 34 M88 0 C76 12, 76 22, 88 34" />
            <path d="M0 78 C12 90, 12 100, 0 112 M88 78 C76 90, 76 100, 88 112" />
            <circle cx="44" cy="56" r="3.5" fill="#C89B3C" fill-opacity="0.22" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" :fill="`url(#${patternId})`" />
    </svg>
  </div>
</template>

<script setup>
defineProps({
  patternId: {
    type: String,
    default: 'damask-cream-bg',
  },
})
</script>
