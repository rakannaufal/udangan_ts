<template>
  <section
    id="ayat"
    class="reveal-section px-6 py-4"
    aria-label="Firman Allah tentang Pernikahan"
  >
    <!--
      PENTING: Pastikan teks Arab QS. Ar-Rum ayat 21 di config/invitation.js
      sudah diperiksa ulang kecocokannya dengan mushaf Al-Qur'an cetak standar.
    -->
    <div
      class="relative overflow-hidden rounded-3xl border-2 border-gold/70 bg-sage px-6 py-8 text-center text-cream shadow-card ring-1 ring-gold/35 ring-offset-2 ring-offset-cream"
    >
      <IslamicPatternBg
        pattern-id="ayat-khatam-bg"
        stroke-color="#F4E2B2"
        opacity-class="opacity-[0.09]"
      />

      <!-- Ornamen sudut Awan Larat emas dalam bingkai gelap -->
      <CornerArabesque position="top-left" class="absolute left-2 top-2 h-10 w-10 opacity-75" />
      <CornerArabesque position="top-right" class="absolute right-2 top-2 h-10 w-10 opacity-75" />
      <CornerArabesque position="bottom-left" class="absolute bottom-2 left-2 h-10 w-10 opacity-75" />
      <CornerArabesque position="bottom-right" class="absolute bottom-2 right-2 h-10 w-10 opacity-75" />

      <!-- Roset 8 kelopak emas di puncak kartu ayat -->
      <div class="relative z-10 mx-auto mb-4 flex justify-center" aria-hidden="true">
        <svg viewBox="0 0 36 36" class="h-8 w-8" fill="none">
          <path
            d="M18 2 L32 18 L18 34 L4 18 Z"
            fill="#192810"
            stroke="#E8C56B"
            stroke-width="1.3"
          />
          <g fill="#F2D27A">
            <ellipse cx="18" cy="12" rx="1.8" ry="4.2" />
            <ellipse cx="18" cy="24" rx="1.8" ry="4.2" />
            <ellipse cx="12" cy="18" rx="4.2" ry="1.8" />
            <ellipse cx="24" cy="18" rx="4.2" ry="1.8" />
            <circle cx="18" cy="18" r="2.2" fill="#FAF3E4" />
          </g>
        </svg>
      </div>

      <div class="relative z-10">
        <p
          lang="ar"
          dir="rtl"
          class="font-arabic text-[1.45rem] leading-[2.55] text-cream sm:text-[1.6rem]"
        >
          {{ ayat.arabic }}
        </p>

        <div
          class="mx-auto my-5 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent"
          aria-hidden="true"
        />

        <p class="text-[13.5px] leading-[1.75] text-cream/95">
          “{{ ayat.translation }}”
        </p>

        <p
          class="mt-3.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-light"
        >
          {{ ayat.source }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import IslamicPatternBg from '@/components/ornaments/IslamicPatternBg.vue'
import CornerArabesque from '@/components/ornaments/CornerArabesque.vue'

defineProps({
  ayat: {
    type: Object,
    required: true,
  },
})
</script>
