<template>
  <section
    v-if="hasGiftContent"
    id="amplop"
    class="reveal-section px-6 py-10 text-center"
    aria-labelledby="heading-amplop"
  >
    <p
      class="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-gold-dark"
    >
      Tanda Kasih
    </p>
    <h2
      id="heading-amplop"
      class="mt-1 font-display text-[2rem] font-bold tracking-tight text-sage-dark"
    >
      Amplop Digital
    </h2>

    <p class="mt-3 text-[13.5px] leading-relaxed text-ink-muted sm:text-sm">
      {{ gift.intro }}
    </p>

    <!-- Daftar Rekening Bank -->
    <div v-if="accounts.length > 0" class="mt-6 flex flex-col gap-4">
      <article
        v-for="(account, idx) in accounts"
        :key="`${account.accountNumber}-${idx}`"
        class="rounded-3xl border border-gold/30 bg-cream-elevated p-5 text-center shadow-card"
      >
        <p class="text-xs font-semibold uppercase tracking-wider text-gold-dark">
          {{ account.bankName }}
        </p>
        <p
          class="tabular-nums mt-2 font-display text-2xl font-bold tracking-wider text-sage-dark"
        >
          {{ account.accountNumber }}
        </p>
        <p class="mt-1 text-xs text-ink-muted">
          a.n. {{ account.accountHolder }}
        </p>

        <button
          type="button"
          @click="copyAccountNumber(account.accountNumber, idx)"
          class="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-sage/30 bg-sage-light/70 px-5 py-2 text-xs font-medium text-sage-dark transition-colors hover:bg-sage hover:text-cream"
        >
          <svg
            v-if="copiedIndex === idx"
            viewBox="0 0 24 24"
            class="h-4 w-4 shrink-0"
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
          <span>{{ copiedIndex === idx ? 'Nomor Disalin' : 'Salin Nomor' }}</span>
        </button>
      </article>
    </div>

    <!-- QRIS Opsional -->
    <div
      v-if="hasQris"
      class="mt-5 rounded-3xl border border-gold/30 bg-cream-elevated p-6 text-center shadow-card"
    >
      <p class="text-xs font-semibold uppercase tracking-wider text-gold-dark">
        QRIS
      </p>
      <div class="mx-auto mt-4 w-52 overflow-hidden rounded-2xl border border-gold/25 bg-white p-2">
        <img
          :src="gift.qris.image"
          :alt="gift.qris.label || 'Kode QRIS Amplop Digital'"
          :width="gift.qris.width || 600"
          :height="gift.qris.height || 600"
          loading="lazy"
          decoding="async"
          class="h-auto w-full object-contain"
        />
      </div>
      <p v-if="gift.qris.label" class="mt-3 text-xs font-medium text-ink-muted">
        {{ gift.qris.label }}
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { copyToClipboard } from '@/utils/clipboard'
import { useToast } from '@/composables/useToast'

const props = defineProps({
  gift: {
    type: Object,
    required: true,
  },
})

const { showToast } = useToast()
const copiedIndex = ref(null)

const accounts = computed(() =>
  Array.isArray(props.gift?.accounts)
    ? props.gift.accounts.filter((a) => a && a.accountNumber)
    : []
)

const hasQris = computed(() => Boolean(props.gift?.qris?.image?.trim()))
const hasGiftContent = computed(() => accounts.value.length > 0 || hasQris.value)

async function copyAccountNumber(accountNumber, idx) {
  const ok = await copyToClipboard(accountNumber)
  if (ok) {
    copiedIndex.value = idx
    showToast('Nomor rekening berhasil disalin.')
    window.setTimeout(() => {
      if (copiedIndex.value === idx) {
        copiedIndex.value = null
      }
    }, 2200)
  } else {
    showToast('Gagal menyalin nomor rekening.', 'error')
  }
}
</script>
