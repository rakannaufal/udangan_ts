<template>
  <section
    id="mempelai"
    class="reveal-section px-6 py-10 text-center"
    aria-labelledby="heading-mempelai"
  >
    <p
      class="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-gold-dark"
    >
      Mempelai
    </p>
    <h2
      id="heading-mempelai"
      class="mt-1 font-display text-[2rem] font-bold tracking-tight text-sage-dark"
    >
      Pasangan Mempelai
    </h2>

    <!-- Fallback monogram T & S jika kedua foto mempelai kosong -->
    <div v-if="!groom.photo && !bride.photo" class="mt-6 flex justify-center">
      <KhatamMonogram :monogram="monogram" size="sm" />
    </div>

    <div class="mt-7 flex flex-col items-center gap-5">
      <!-- Kartu Mempelai Pria -->
      <MalayCardFrame class="w-full">
        <article class="px-6 pb-7 pt-4">
          <div
            v-if="groom.photo"
            class="mx-auto mb-5 h-48 w-36 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-gold/65 bg-cream-soft p-1"
          >
            <img
              :src="groom.photo"
              :alt="`Foto ${groom.fullName}`"
              width="288"
              height="384"
              loading="lazy"
              decoding="async"
              class="h-full w-full rounded-t-full rounded-b-xl object-cover"
            />
          </div>

          <p class="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
            Mempelai Pria
          </p>
          <h3
            class="mt-1.5 font-display text-[1.85rem] font-bold leading-tight tracking-tight text-sage-dark"
          >
            {{ groom.fullName }}
          </h3>
          <p class="mt-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {{ groom.relationLabel }}
          </p>
          <p class="mt-1 text-[14.5px] font-medium leading-relaxed text-ink">
            {{ groom.father }} &amp; {{ groom.mother }}
          </p>
        </article>
      </MalayCardFrame>

      <!-- Pemisah Berbingkai Awan Larat Melayu -->
      <div class="flex items-center justify-center gap-3 py-1" aria-hidden="true">
        <svg viewBox="0 0 80 18" class="h-4 w-16 text-gold" fill="none">
          <path
            d="M2 9 H48 C56 9, 60 3, 68 3 C72 3, 74 6, 70 9 C74 12, 72 15, 68 15 C60 15, 56 9, 48 9"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linecap="round"
          />
        </svg>
        <div
          class="flex h-11 w-11 items-center justify-center rounded-full border border-gold/65 bg-cream-elevated shadow-sm ring-1 ring-gold/25"
        >
          <span class="font-display text-2xl font-semibold italic leading-none text-gold-dark">&amp;</span>
        </div>
        <svg viewBox="0 0 80 18" class="h-4 w-16 scale-x-[-1] text-gold" fill="none">
          <path
            d="M2 9 H48 C56 9, 60 3, 68 3 C72 3, 74 6, 70 9 C74 12, 72 15, 68 15 C60 15, 56 9, 48 9"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linecap="round"
          />
        </svg>
      </div>

      <!-- Kartu Mempelai Wanita -->
      <MalayCardFrame class="w-full">
        <article class="px-6 pb-7 pt-4">
          <div
            v-if="bride.photo"
            class="mx-auto mb-5 h-48 w-36 overflow-hidden rounded-t-full rounded-b-2xl border-2 border-gold/65 bg-cream-soft p-1"
          >
            <img
              :src="bride.photo"
              :alt="`Foto ${bride.fullName}`"
              width="288"
              height="384"
              loading="lazy"
              decoding="async"
              class="h-full w-full rounded-t-full rounded-b-xl object-cover"
            />
          </div>

          <p class="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
            Mempelai Wanita
          </p>
          <h3
            class="mt-1.5 font-display text-[1.85rem] font-bold leading-tight tracking-tight text-sage-dark"
          >
            {{ bride.fullName }}
          </h3>
          <p class="mt-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {{ bride.relationLabel }}
          </p>
          <p class="mt-1 text-[14.5px] font-medium leading-relaxed text-ink">
            {{ bride.father }} &amp; {{ bride.mother }}
          </p>
        </article>
      </MalayCardFrame>
    </div>
  </section>
</template>

<script setup>
import KhatamMonogram from '@/components/ornaments/KhatamMonogram.vue'
import MalayCardFrame from '@/components/ornaments/MalayCardFrame.vue'

defineProps({
  monogram: {
    type: String,
    default: 'T & S',
  },
  groom: {
    type: Object,
    required: true,
  },
  bride: {
    type: Object,
    required: true,
  },
})
</script>
