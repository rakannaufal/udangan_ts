<template>
  <div
    class="relative overflow-hidden rounded-3xl border border-gold/55 bg-cream-elevated/95 shadow-card ring-1 ring-gold/20"
  >
    <!-- Garis tepi emas tipis bagian dalam -->
    <div
      class="pointer-events-none absolute inset-2 rounded-[1.15rem] border border-gold/25"
      aria-hidden="true"
    />

    <!-- Ornamen sudut Awan Larat simetris di keempat sudut kartu -->
    <CornerArabesque
      position="top-left"
      class="absolute left-1.5 top-1.5 h-9 w-9 opacity-80"
    />
    <CornerArabesque
      position="top-right"
      class="absolute right-1.5 top-1.5 h-9 w-9 opacity-80"
    />
    <CornerArabesque
      position="bottom-left"
      class="absolute bottom-1.5 left-1.5 h-9 w-9 opacity-80"
    />
    <CornerArabesque
      position="bottom-right"
      class="absolute bottom-1.5 right-1.5 h-9 w-9 opacity-80"
    />

    <!-- Mahkota kecil pucuk selembayung di tengah atas kartu (opsional) -->
    <div
      v-if="withCrest"
      class="pointer-events-none flex justify-center pt-3"
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 18" class="h-4 w-20 text-gold" fill="none">
        <path
          d="M4 9 H28 L35 3 L40 9 L45 3 L52 9 H76"
          stroke="currentColor"
          stroke-width="1.15"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <circle cx="40" cy="13" r="2" fill="#273C1A" />
      </svg>
    </div>

    <div class="relative z-10">
      <slot />
    </div>
  </div>
</template>

<script setup>
import CornerArabesque from '@/components/ornaments/CornerArabesque.vue'

defineProps({
  withCrest: {
    type: Boolean,
    default: true,
  },
})
</script>
