<template>
  <section
    id="pembuka"
    class="reveal-section relative pb-6 text-center"
    aria-labelledby="heading-pembuka"
  >
    <!-- Pita ukiran Gerbang Kubah Melayu emas-hijau di bagian puncak isi undangan -->
    <div class="mb-7 h-12 overflow-hidden border-b border-gold/45 opacity-95">
      <GerbangMelayuBorder
        pattern-id="opening-gerbang-tile"
        bg-color="#273C1A"
      />
    </div>

    <div class="px-8">
      <p
        lang="ar"
        dir="rtl"
        class="font-arabic text-[1.6rem] leading-[2.2] text-sage-dark sm:text-[1.85rem]"
      >
        {{ opening.basmalahArabic }}
      </p>

      <h2
        id="heading-pembuka"
        class="mt-3 font-display text-[1.25rem] font-bold leading-snug text-sage-dark"
      >
        {{ opening.salam }}
      </h2>

      <p class="mt-4 text-[14.5px] leading-[1.75] text-ink">
        {{ opening.message }}
      </p>

      <div class="mt-6">
        <ArchDivider />
      </div>
    </div>
  </section>
</template>

<script setup>
import ArchDivider from '@/components/ornaments/ArchDivider.vue'
import GerbangMelayuBorder from '@/components/ornaments/GerbangMelayuBorder.vue'

defineProps({
  opening: {
    type: Object,
    required: true,
  },
})
</script>
