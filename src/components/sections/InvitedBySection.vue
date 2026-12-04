<template>
  <section
    id="turut-mengundang"
    class="reveal-section px-6 py-6 text-center"
    aria-labelledby="heading-turut-mengundang"
  >
    <MalayCardFrame>
      <div class="px-6 pb-7 pt-3">
        <h2
          id="heading-turut-mengundang"
          class="font-display text-[1.65rem] font-bold tracking-tight text-sage-dark"
        >
          Turut Mengundang
        </h2>

        <ul class="mt-4 space-y-2.5 text-[14.5px] font-semibold text-ink">
          <li
            v-for="(family, idx) in families"
            :key="idx"
            class="rounded-xl border border-gold/30 bg-cream-soft/80 px-4 py-2.5 text-sage-dark"
          >
            {{ family }}
          </li>
        </ul>
      </div>
    </MalayCardFrame>
  </section>
</template>

<script setup>
import MalayCardFrame from '@/components/ornaments/MalayCardFrame.vue'

defineProps({
  families: {
    type: Array,
    required: true,
  },
})
</script>
