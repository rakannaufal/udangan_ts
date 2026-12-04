<template>
  <svg
    class="pointer-events-none absolute inset-0 h-full w-full"
    :class="opacityClass"
    aria-hidden="true"
  >
    <defs>
      <pattern
        :id="patternId"
        width="72"
        height="72"
        patternUnits="userSpaceOnUse"
      >
        <g fill="none" :stroke="strokeColor" stroke-width="0.9">
          <!-- Bintang 8 sudut Khatam (dua bujur sangkar berotasi 45 derajat) -->
          <rect x="20" y="20" width="32" height="32" />
          <rect
            x="20"
            y="20"
            width="32"
            height="32"
            transform="rotate(45 36 36)"
          />
          <circle cx="36" cy="36" r="8" />
          <!-- Garis penghubung kisi geometris ke sudut petak -->
          <path d="M0 0 L20 20 M72 0 L52 20 M0 72 L20 52 M72 72 L52 52" />
          <path d="M36 0 L36 13 M36 59 L36 72 M0 36 L13 36 M59 36 L72 36" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" :fill="`url(#${patternId})`" />
  </svg>
</template>

<script setup>
defineProps({
  patternId: {
    type: String,
    default: 'khatam-grid',
  },
  strokeColor: {
    type: String,
    default: '#B8964E',
  },
  opacityClass: {
    type: String,
    default: 'opacity-[0.06]',
  },
})
</script>
