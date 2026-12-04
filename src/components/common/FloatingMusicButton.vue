<template>
  <button
    v-if="hasAudio"
    type="button"
    @click="$emit('toggle')"
    :aria-label="
      isMuted || !isPlaying
        ? 'Putar atau aktifkan suara musik latar'
        : 'Bisukan musik latar'
    "
    :aria-pressed="isPlaying && !isMuted"
    class="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D8B256]/80 bg-gradient-to-b from-[#233817] to-[#14210C] text-[#F4E2B2] shadow-[0_8px_20px_-6px_rgba(16,25,10,0.65)] ring-1 ring-[#F4E2B2]/20 ring-inset transition-transform duration-150 hover:scale-105 active:scale-95"
  >
    <!-- Ikon suara aktif -->
    <svg
      v-if="isPlaying && !isMuted"
      viewBox="0 0 24 24"
      class="h-5 w-5"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>

    <!-- Ikon suara nonaktif / mute -->
    <svg
      v-else
      viewBox="0 0 24 24"
      class="h-5 w-5 text-[#F4E2B2]/65"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  </button>
</template>

<script setup>
defineProps({
  hasAudio: {
    type: Boolean,
    default: false,
  },
  isPlaying: {
    type: Boolean,
    default: false,
  },
  isMuted: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['toggle'])
</script>
