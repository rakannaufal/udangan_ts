<template>
  <svg
    viewBox="0 0 76 76"
    fill="none"
    class="pointer-events-none h-14 w-14 text-gold/70"
    :class="transformClass"
    aria-hidden="true"
  >
    <path
      d="M4 70 V18 C4 10.268 10.268 4 18 4 H70"
      stroke="var(--color-gold)"
      stroke-opacity="0.72"
      stroke-width="1.3"
      stroke-linecap="round"
    />
    <path
      d="M11 62 V22 C11 15.925 15.925 11 22 11 H62"
      stroke="var(--color-sage)"
      stroke-opacity="0.45"
      stroke-width="1"
      stroke-linecap="round"
    />
    <!-- Sulur Awan Larat & Pucuk Rebung Sudut (botani geometris syar'i) -->
    <path
      d="M18 36 C18 24, 24 18, 36 18 C29 21, 25 26, 25 32 C30 29, 35 25, 42 23"
      stroke="var(--color-gold)"
      stroke-opacity="0.82"
      stroke-width="1.15"
      stroke-linecap="round"
    />
    <path
      d="M14 14 L21 17 L17 21 Z"
      fill="var(--color-gold)"
      fill-opacity="0.6"
    />
    <circle cx="29" cy="29" r="1.8" fill="var(--color-sage)" fill-opacity="0.65" />
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  position: {
    type: String,
    default: 'top-left', // 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  },
})

const transformClass = computed(() => {
  switch (props.position) {
    case 'top-right':
      return 'scale-x-[-1]'
    case 'bottom-left':
      return 'scale-y-[-1]'
    case 'bottom-right':
      return 'scale-x-[-1] scale-y-[-1]'
    default:
      return ''
  }
})
</script>
