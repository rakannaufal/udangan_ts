<template>
  <footer
    id="penutup"
    class="reveal-section relative pt-10 text-center"
    aria-label="Penutup Undangan"
  >
    <div class="px-6">
      <p class="text-[13.5px] leading-[1.75] text-ink-muted sm:text-sm">
        {{ closing.message }}
      </p>

      <div class="my-6">
        <ArchDivider />
      </div>

      <!-- Doa untuk Kedua Mempelai -->
      <MalayCardFrame>
        <div class="px-5 pb-6 pt-3">
          <p
            lang="ar"
            dir="rtl"
            class="font-arabic text-[1.2rem] leading-[2.45] text-sage-dark sm:text-[1.45rem]"
          >
            {{ closing.prayerArabic }}
          </p>
          <p class="mt-2 font-display text-base font-semibold italic text-gold-dark">
            {{ closing.prayerLatin }}
          </p>
          <p class="mt-2 text-[13px] leading-[1.7] text-ink-muted">
            “{{ closing.prayerTranslation }}”
          </p>
           <p class="mt-2 text-[13px] leading-[1.7] text-ink-muted">
            {{ closing.prayerIndo }}
          </p>
        </div>
      </MalayCardFrame>
   <p class="mt-8 font-display text-[1.45rem] font-bold text-sage-dark">
        {{ closing.salamArabic }}
      </p>
      <p class="mt-8 font-display text-[1.25rem] font-bold text-sage-dark">
        {{ closing.salam }}
      </p>

      <div class="mt-6">
        <p class="text-[13px] font-medium text-ink-muted">
          {{ closing.signOffPrefix }}
        </p>
        <p class="mt-1.5 font-script text-[2.35rem] leading-[1.2] text-sage-dark sm:text-[2.65rem]">
          {{ closing.signOffCouple }}
        </p>
        <p class="mt-1 text-[13px] font-medium text-ink-muted">
          {{ closing.signOffSuffix }}
        </p>
      </div>

      <!-- Tombol WhatsApp Opsional (otomatis tersembunyi bila nomor kosong) -->
      <div v-if="whatsappUrl" class="mt-7">
        <a
          :href="whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold/60 bg-sage px-6 py-2.5 text-xs font-medium text-cream transition-colors hover:bg-sage-dark"
        >
          <svg
            viewBox="0 0 24 24"
            class="h-4 w-4 shrink-0 text-gold-light"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path
              d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
            />
          </svg>
          <span>{{ whatsapp.buttonLabel }}</span>
        </a>
      </div>
    </div>

    <!-- Ornamen Gerbang Ukiran Emas Penutup & Credit Pembuat -->
    <div class="mt-10 pb-28">
      <div class="h-14 overflow-hidden border-y border-gold/45 opacity-95">
        <GerbangMelayuBorder
          pattern-id="closing-gerbang-tile"
          bg-color="#273C1A"
          :flipped="true"
        />
      </div>

      <div class="mt-5 px-6 text-center">
        <p
          class="inline-flex items-center gap-1 rounded-full bg-cream-elevated/90 px-4 py-0.5 text-xs text-ink-muted ring-1 ring-gold/30"
        >
          <span>{{ credit.label }}</span>
          <a
            :href="credit.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[44px] items-center gap-1.5 px-1 font-semibold text-sage-dark underline decoration-gold/75 underline-offset-4 transition-colors hover:text-gold-dark"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-3.5 w-3.5 shrink-0 text-gold-dark"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span>{{ credit.handle }}</span>
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { invitationConfig } from '@/config/invitation'
import ArchDivider from '@/components/ornaments/ArchDivider.vue'
import MalayCardFrame from '@/components/ornaments/MalayCardFrame.vue'
import GerbangMelayuBorder from '@/components/ornaments/GerbangMelayuBorder.vue'

const credit = invitationConfig.credit

const props = defineProps({
  closing: {
    type: Object,
    required: true,
  },
  whatsapp: {
    type: Object,
    default: () => ({ number: '' }),
  },
})

const whatsappUrl = computed(() => {
  const num = String(props.whatsapp?.number || '').replace(/\D/g, '')
  if (!num) return ''
  const text = encodeURIComponent(props.whatsapp.defaultMessage || '')
  return `https://wa.me/${num}${text ? `?text=${text}` : ''}`
})
</script>
