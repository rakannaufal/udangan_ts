<template>
  <section
    v-if="hasItems"
    id="galeri"
    class="reveal-section px-6 py-10 text-center"
    aria-labelledby="heading-galeri"
  >
    <p
      class="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-gold-dark"
    >
      Dokumentasi
    </p>
    <h2
      id="heading-galeri"
      class="mt-1 font-display text-[2rem] font-bold tracking-tight text-sage-dark"
    >
      Galeri Kenangan
    </h2>

    <div class="mt-6 grid grid-cols-2 gap-3">
      <button
        v-for="(item, index) in items"
        :key="`${item.src}-${index}`"
        type="button"
        @click="openLightbox(index, $event)"
        class="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-gold/30 bg-cream-soft shadow-sm transition-transform duration-200 hover:scale-[1.01] focus-visible:ring-2"
        :aria-label="`Perbesar foto: ${item.alt || `Foto ${index + 1}`}`"
      >
        <img
          :src="item.src"
          :alt="item.alt || `Galeri pernikahan Teza dan Salsabila ${index + 1}`"
          :width="item.width || 800"
          :height="item.height || 1000"
          loading="lazy"
          decoding="async"
          class="h-full w-full object-cover"
        />
      </button>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <div
        v-if="activeIndex !== null"
        ref="modalRef"
        role="dialog"
        aria-modal="true"
        aria-label="Pratinjau foto galeri"
        tabindex="-1"
        @click.self="closeLightbox"
        @keydown="handleModalKeydown"
        class="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      >
        <div class="relative flex max-h-[90dvh] w-full max-w-[460px] flex-col items-center">
          <div class="mb-3 flex w-full items-center justify-between text-cream">
            <span class="tabular-nums text-xs text-cream/80">
              {{ activeIndex + 1 }} / {{ items.length }}
            </span>
            <button
              ref="closeButtonRef"
              type="button"
              @click="closeLightbox"
              aria-label="Tutup galeri"
              class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-cream transition-colors hover:bg-white/25"
            >
              <svg
                viewBox="0 0 24 24"
                class="h-5 w-5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <img
            :src="items[activeIndex].src"
            :alt="items[activeIndex].alt || 'Foto galeri'"
            class="max-h-[70dvh] w-auto rounded-2xl object-contain shadow-frame"
          />

          <p
            v-if="items[activeIndex].alt"
            class="mt-3 text-center text-xs leading-relaxed text-cream/85"
          >
            {{ items[activeIndex].alt }}
          </p>

          <div
            v-if="items.length > 1"
            class="mt-4 flex items-center justify-center gap-4"
          >
            <button
              type="button"
              @click="prevPhoto"
              aria-label="Foto sebelumnya"
              class="inline-flex h-11 min-w-[44px] items-center justify-center rounded-full bg-white/15 px-4 text-xs font-medium text-cream hover:bg-white/25"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              @click="nextPhoto"
              aria-label="Foto berikutnya"
              class="inline-flex h-11 min-w-[44px] items-center justify-center rounded-full bg-white/15 px-4 text-xs font-medium text-cream hover:bg-white/25"
            >
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})

const hasItems = computed(() => Array.isArray(props.items) && props.items.length > 0)
const activeIndex = ref(null)
const closeButtonRef = ref(null)
let lastTriggerEl = null

async function openLightbox(index, event) {
  lastTriggerEl = event?.currentTarget || null
  activeIndex.value = index
  await nextTick()
  closeButtonRef.value?.focus()
}

function closeLightbox() {
  activeIndex.value = null
  if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
    lastTriggerEl.focus()
  }
}

function nextPhoto() {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value + 1) % props.items.length
}

function prevPhoto() {
  if (activeIndex.value === null) return
  activeIndex.value =
    (activeIndex.value - 1 + props.items.length) % props.items.length
}

function handleModalKeydown(e) {
  if (e.key === 'Escape') {
    closeLightbox()
  } else if (e.key === 'ArrowRight') {
    nextPhoto()
  } else if (e.key === 'ArrowLeft') {
    prevPhoto()
  }
}
</script>
