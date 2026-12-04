<template>
  <section
    id="lokasi"
    class="reveal-section px-6 py-10 text-center"
    aria-labelledby="heading-lokasi"
  >
    <p
      class="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-gold-dark"
    >
      Peta Lokasi
    </p>
    <h2
      id="heading-lokasi"
      class="mt-1 font-display text-[2rem] font-bold tracking-tight text-sage-dark"
    >
      Lokasi Acara
    </h2>

    <MalayCardFrame class="mt-6" :with-crest="false">
      <div class="relative aspect-[4/3] w-full border-b border-gold/30 bg-cream-soft">
        <iframe
          :src="embedUrl"
          :title="`Peta lokasi ${location.venueName}`"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          class="h-full w-full border-0"
          allowfullscreen
        />
      </div>

      <div class="px-5 py-6 text-center">
        <h3 class="font-display text-2xl font-bold text-sage-dark">
          {{ location.venueName }}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-ink-muted">
          {{ location.street }}<br />
          {{ location.city }}
        </p>

        <div class="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <a
            :href="searchUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-gold/65 bg-sage px-4 py-2.5 text-xs font-medium text-cream transition-colors hover:bg-sage-dark"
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
              <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span>Buka di Google Maps</span>
          </a>

          <button
            type="button"
            @click="handleCopyAddress"
            class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-gold/55 bg-cream-soft px-4 py-2.5 text-xs font-medium text-sage-dark transition-colors hover:bg-gold-light"
          >
            <svg
              v-if="copied"
              viewBox="0 0 24 24"
              class="h-4 w-4 shrink-0 text-sage-dark"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <svg
              v-else
              viewBox="0 0 24 24"
              class="h-4 w-4 shrink-0"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <span>{{ copied ? 'Alamat Disalin' : 'Salin Alamat' }}</span>
          </button>
        </div>
      </div>
    </MalayCardFrame>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import MalayCardFrame from '@/components/ornaments/MalayCardFrame.vue'
import { getMapsEmbedUrl, getMapsSearchUrl } from '@/config/invitation'
import { copyToClipboard } from '@/utils/clipboard'
import { useToast } from '@/composables/useToast'

const props = defineProps({
  location: {
    type: Object,
    required: true,
  },
})

const { showToast } = useToast()
const copied = ref(false)

const embedUrl = computed(() => getMapsEmbedUrl())
const searchUrl = computed(() => getMapsSearchUrl())

async function handleCopyAddress() {
  const ok = await copyToClipboard(props.location.fullAddress)
  if (ok) {
    copied.value = true
    showToast('Alamat lengkap lokasi berhasil disalin.')
    window.setTimeout(() => {
      copied.value = false
    }, 2200)
  } else {
    showToast('Gagal menyalin alamat. Silakan salin secara manual.', 'error')
  }
}
</script>
