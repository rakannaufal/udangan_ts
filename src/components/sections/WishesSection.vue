<template>
  <section
    id="ucapan"
    class="reveal-section px-6 py-10"
    aria-labelledby="heading-ucapan"
  >
    <div class="text-center">
      <p
        class="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-gold-dark"
      >
        RSVP &amp; Doa Restu
      </p>
      <h2
        id="heading-ucapan"
        class="mt-1 font-display text-[2rem] font-bold tracking-tight text-sage-dark"
      >
        Ucapan &amp; Kehadiran
      </h2>
      <p class="mt-2 text-[13.5px] leading-relaxed text-ink-muted">
        Sampaikan doa terbaik serta konfirmasi kehadiran Anda bagi kedua mempelai.
      </p>

      <!-- Ringkasan Kehadiran -->
      <div class="mt-4 flex items-center justify-center gap-3 text-xs">
        <span
          class="tabular-nums rounded-full border border-sage/30 bg-sage-light px-3.5 py-1.5 font-medium text-sage-dark"
        >
          InsyaAllah Hadir: {{ hadirCount }}
        </span>
        <span
          class="tabular-nums rounded-full border border-gold/45 bg-cream-elevated px-3.5 py-1.5 font-medium text-ink-muted"
        >
          Total Ucapan: {{ totalCount }}
        </span>
      </div>
    </div>

    <!-- Form RSVP & Ucapan -->
    <p
      v-if="!isOpen"
      class="mt-6 rounded-2xl border border-gold/35 bg-cream-elevated px-5 py-4 text-center text-[13px] leading-relaxed text-ink-muted"
      role="status"
    >
      Ucapan dan konfirmasi kehadiran akan dibuka<br />
      <strong class="font-semibold text-sage-dark">{{ opensAtLabel }}</strong>
    </p>
    <MalayCardFrame v-else class="mt-6" :with-crest="false">
      <form
        @submit.prevent="handleSubmit"
        novalidate
        class="p-5 sm:p-6"
      >
        <!-- Honeypot tersembunyi anti-bot -->
        <div class="sr-only" aria-hidden="true">
          <label for="wish-website">Jangan isi kolom ini</label>
          <input
            id="wish-website"
            v-model="honeypot"
            type="text"
            name="website"
            tabindex="-1"
            autocomplete="off"
          />
        </div>

        <!-- Nama & Opsi Penyamaran Publik -->
        <div>
          <label
            for="wish-name"
            class="block text-[13px] font-semibold text-sage-dark"
          >
            Nama Lengkap <span class="text-gold-dark">*</span>
          </label>
          <input
            id="wish-name"
            v-model="formName"
            type="text"
            minlength="2"
            maxlength="50"
            required
            autocomplete="name"
            placeholder="Contoh: Ahmad Fauzan"
            class="mt-1.5 min-h-[44px] w-full rounded-xl border border-gold/45 bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-sage focus:bg-white focus:outline-none"
          />
          <p class="mt-1 text-xs text-ink-muted">
            2–50 karakter
          </p>

          <!-- Pilihan Samarkan Nama dari Publik -->
          <label
            for="wish-mask-name"
            class="mt-2.5 flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-xl border border-gold/30 bg-cream-soft/65 px-3 py-2.5 text-left transition-colors hover:bg-cream-soft"
          >
            <input
              id="wish-mask-name"
              v-model="maskName"
              type="checkbox"
              class="mt-0.5 h-4 w-4 shrink-0 rounded border-gold/60 accent-sage"
            />
            <span class="text-xs leading-relaxed text-ink">
              <strong class="font-semibold text-sage-dark">Samarkan nama di tampilan publik</strong>
              <span class="block text-ink-muted">
                Nama tersimpan dalam bentuk tersamar agar privasi terjaga.
              </span>
              <span
                v-if="maskName && maskedPreview"
                class="mt-1 inline-block rounded-md bg-sage-light px-2 py-0.5 font-medium text-sage-dark"
              >
                Tampil publik: {{ maskedPreview }}
              </span>
            </span>
          </label>
        </div>

        <!-- Konfirmasi Kehadiran -->
        <fieldset class="mt-4">
          <legend class="block text-[13px] font-semibold text-sage-dark">
            Konfirmasi Kehadiran <span class="text-gold-dark">*</span>
          </legend>
          <div class="mt-2 grid grid-cols-3 gap-2">
            <label
              v-for="option in attendanceOptions"
              :key="option.value"
              class="flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border px-2 py-2 text-center text-[13px] font-semibold transition-colors"
              :class="
                formAttendance === option.value
                  ? 'border-gold/75 bg-sage text-cream'
                  : 'border-gold/40 bg-cream text-ink hover:bg-cream-soft'
              "
            >
              <input
                v-model="formAttendance"
                type="radio"
                name="attendance"
                :value="option.value"
                class="sr-only"
              />
              <span>{{ option.label }}</span>
            </label>
          </div>
        </fieldset>

        <!-- Pesan / Ucapan -->
        <div class="mt-4">
          <div class="flex items-center justify-between">
            <label
              for="wish-message"
              class="block text-[13px] font-semibold text-sage-dark"
            >
              Ucapan &amp; Doa <span class="text-gold-dark">*</span>
            </label>
            <span
              class="tabular-nums text-[11px]"
              :class="
                formMessage.trim().length > 300 ? 'text-red-700 font-medium' : 'text-ink-muted'
              "
            >
              {{ formMessage.length }} / 300
            </span>
          </div>

          <textarea
            id="wish-message"
            v-model="formMessage"
            rows="4"
            minlength="3"
            maxlength="300"
            required
            placeholder="Tuliskan ucapan serta doa untuk Teza & Caca..."
            class="mt-1.5 w-full resize-none rounded-xl border border-gold/45 bg-cream px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted/60 focus:border-sage focus:bg-white focus:outline-none"
          />
        </div>

        <!-- Pesan Error Validasi / Submit -->
        <p
          v-if="localError || submitError"
          role="alert"
          class="mt-3 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-900"
        >
          {{ localError || submitError }}
        </p>

        <button
          type="submit"
          :disabled="isSubmitting || isCooldownActive"
          class="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-gold/65 bg-sage px-5 py-3 text-sm font-medium text-cream shadow-sm transition-colors hover:bg-sage-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span v-if="isSubmitting">Mengirim Ucapan...</span>
          <span v-else-if="isCooldownActive" class="tabular-nums">
            Tunggu {{ cooldownRemaining }} detik untuk kirim lagi
          </span>
          <span v-else>Kirim Ucapan &amp; Doa</span>
        </button>
      </form>
    </MalayCardFrame>

    <!-- Daftar Ucapan -->
    <div class="mt-7">
      <div v-if="isLoadingInitial" class="space-y-3" aria-label="Memuat ucapan">
        <div
          v-for="n in 3"
          :key="n"
          class="h-24 animate-pulse rounded-2xl border border-gold/25 bg-cream-soft/80"
        />
      </div>

      <div
        v-else-if="fetchError && wishes.length === 0"
        class="rounded-2xl border border-red-200 bg-red-50 p-5 text-center text-xs text-red-900"
      >
        <p>{{ fetchError }}</p>
        <button
          type="button"
          @click="loadInitial"
          class="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-sage px-4 py-2 text-xs font-medium text-cream"
        >
          Muat Ulang
        </button>
      </div>

      <div
        v-else-if="wishes.length === 0"
        class="rounded-2xl border border-gold/35 bg-cream-elevated p-6 text-center text-[13px] leading-relaxed text-ink-muted"
      >
        Belum ada ucapan tertulis. Jadilah yang pertama mengirimkan doa restu untuk kedua mempelai.
      </div>

      <ul v-else class="space-y-3" aria-label="Daftar ucapan dan doa">
        <li
          v-for="wish in wishes"
          :key="wish.id"
          class="rounded-2xl border border-gold/40 bg-cream-elevated/95 p-4 shadow-sm"
        >
          <div class="flex items-start gap-3">
            <!-- Avatar Inisial -->
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/55 bg-sage font-display text-sm font-bold text-gold-light"
              aria-hidden="true"
            >
              {{ getInitials(wish.name) }}
            </div>

            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <p class="truncate text-sm font-bold text-sage-dark">
                  {{ wish.name }}
                </p>
                <span
                  class="shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                  :class="badgeClass(wish.attendance)"
                >
                  {{ formatAttendanceLabel(wish.attendance) }}
                </span>
              </div>

              <p class="mt-1.5 whitespace-pre-line break-words text-[13.5px] leading-relaxed text-ink">
                {{ wish.message }}
              </p>

              <p class="mt-2 text-[11px] text-ink-muted">
                {{ formatRelativeTime(wish.created_at) }}
              </p>
            </div>
          </div>
        </li>
      </ul>

      <!-- Tombol Muat Lebih Banyak -->
      <div v-if="hasMore" class="mt-5 text-center">
        <button
          type="button"
          @click="loadMore"
          :disabled="isLoadingMore"
          class="inline-flex min-h-[44px] items-center justify-center rounded-full border border-gold/55 bg-cream-elevated px-6 py-2.5 text-xs font-medium text-sage-dark transition-colors hover:bg-cream-soft disabled:opacity-60"
        >
          {{ isLoadingMore ? 'Memuat...' : 'Muat lebih banyak' }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import MalayCardFrame from '@/components/ornaments/MalayCardFrame.vue'
import { useWishes } from '@/composables/useWishes'
import { invitationConfig } from '@/config/invitation'
import { useToast } from '@/composables/useToast'
import {
  maskPublicName,
  formatRelativeTime,
  getInitials,
  formatAttendanceLabel,
} from '@/utils/formatters'

const { showToast } = useToast()
const opensAtLabel = invitationConfig.wishes.opensAtLabel

const {
  wishes,
  isLoadingInitial,
  isLoadingMore,
  isSubmitting,
  isOpen,
  fetchError,
  submitError,
  hasMore,
  hadirCount,
  totalCount,
  cooldownRemaining,
  isCooldownActive,
  loadInitial,
  loadMore,
  submitWish,
} = useWishes()

const attendanceOptions = [
  { value: 'hadir', label: 'Hadir' },
  { value: 'tidak_hadir', label: 'Tidak Hadir' },
  { value: 'ragu', label: 'Masih Ragu' },
]

const formName = ref('')
const maskName = ref(false)
const formMessage = ref('')
const formAttendance = ref('hadir')
const honeypot = ref('')
const localError = ref('')

const maskedPreview = computed(() => maskPublicName(formName.value))

function badgeClass(status) {
  switch (status) {
    case 'hadir':
      return 'bg-sage-light text-sage-dark'
    case 'tidak_hadir':
      return 'bg-cream-soft text-ink-muted'
    default:
      return 'bg-gold-light text-gold-dark'
  }
}

async function handleSubmit() {
  localError.value = ''

  const trimmedName = formName.value.trim()
  const trimmedMsg = formMessage.value.trim()

  if (trimmedName.length < 2 || trimmedName.length > 50) {
    localError.value = 'Nama harus terdiri dari 2 hingga 50 karakter.'
    return
  }

  if (trimmedMsg.length < 3 || trimmedMsg.length > 300) {
    localError.value = 'Ucapan & doa harus terdiri dari 3 hingga 300 karakter.'
    return
  }

  const publicName = maskName.value ? maskPublicName(trimmedName) : trimmedName

  const result = await submitWish({
    name: publicName,
    message: trimmedMsg,
    attendance: formAttendance.value,
    honeypot: honeypot.value,
  })

  if (result.ok) {
    if (!result.isSpam) {
      showToast('Alhamdulillah, ucapan & doa Anda berhasil dikirim.')
    }
    formName.value = ''
    maskName.value = false
    formMessage.value = ''
    formAttendance.value = 'hadir'
    honeypot.value = ''
  }
}
</script>
