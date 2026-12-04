<template>
  <div class="pointer-events-none relative mx-auto w-full">
    <!-- Mahkota Permata Khatam kecil di puncak tengah navigasi -->
    <div
      class="pointer-events-none absolute -top-2.5 left-1/2 z-20 -translate-x-1/2"
      aria-hidden="true"
    >
      <svg viewBox="0 0 44 16" class="h-4 w-11 drop-shadow-sm" fill="none">
        <path
          d="M2 13 C10 13, 14 7, 22 2 C30 7, 34 13, 42 13"
          fill="#1B2B11"
          stroke="#E8C56B"
          stroke-width="1.2"
        />
        <path
          d="M22 4.5 L25.5 9.5 L22 14.5 L18.5 9.5 Z"
          fill="#E8C56B"
          stroke="#192810"
          stroke-width="0.6"
        />
        <circle cx="22" cy="9.5" r="1.2" fill="#192810" />
      </svg>
    </div>

    <nav
      aria-label="Navigasi bagian undangan"
      class="pointer-events-auto relative flex items-center justify-between gap-1 overflow-hidden rounded-2xl border border-[#D8B256]/80 bg-gradient-to-b from-[#233817] via-[#1B2B11] to-[#14210C] px-2 py-1.5 shadow-[0_14px_34px_-8px_rgba(16,25,10,0.75)] ring-1 ring-[#F4E2B2]/25 ring-inset"
    >
      <!-- Garis ukiran emas halus di sisi kiri & kanan dock -->
      <span
        class="pointer-events-none absolute inset-y-2 left-1 w-px bg-gradient-to-b from-transparent via-[#E8C56B]/45 to-transparent"
        aria-hidden="true"
      />
      <span
        class="pointer-events-none absolute inset-y-2 right-1 w-px bg-gradient-to-b from-transparent via-[#E8C56B]/45 to-transparent"
        aria-hidden="true"
      />

      <button
        v-for="item in items"
        :key="item.id"
        type="button"
        @click="$emit('navigate', item.id)"
        :aria-current="activeSection === item.id ? 'true' : undefined"
        class="relative z-10 flex min-h-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] leading-tight transition-all duration-200"
        :class="
          activeSection === item.id
            ? 'bg-gradient-to-b from-[#FFF9EC] to-[#F2E0B6] font-bold text-[#192810] shadow-[0_2px_10px_rgba(232,197,107,0.35)] ring-1 ring-[#D8B256]'
            : 'font-medium text-[#F4E2B2]/90 hover:bg-white/10 hover:text-[#FFF9EC]'
        "
      >
        <!-- Pembuka: Gerbang Kubah Melayu-Islami -->
        <svg
          v-if="item.icon === 'home'"
          viewBox="0 0 24 24"
          class="h-[18px] w-[18px] shrink-0"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M5 20V12c0-4.2 3.4-7.2 7-9 3.6 1.8 7 4.8 7 9v8" />
          <path d="M3 20h18" />
          <path d="M9.5 20v-5a2.5 2.5 0 0 1 5 0v5" />
        </svg>

        <!-- Mempelai: Cincin Berikat & Permata -->
        <svg
          v-else-if="item.icon === 'rings'"
          viewBox="0 0 24 24"
          class="h-[18px] w-[18px] shrink-0"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="9.2" cy="13.5" r="4.8" />
          <circle cx="14.8" cy="11.5" r="4.8" />
          <path d="M12 4.2 L13.1 6 L12 7.8 L10.9 6 Z" />
        </svg>

        <!-- Acara: Kalender Hari Bahagia -->
        <svg
          v-else-if="item.icon === 'calendar'"
          viewBox="0 0 24 24"
          class="h-[18px] w-[18px] shrink-0"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
          <line x1="16" y1="3" x2="16" y2="7" />
          <line x1="8" y1="3" x2="8" y2="7" />
          <line x1="3.5" y1="10.5" x2="20.5" y2="10.5" />
          <path d="M12 13.3 L13 15.2 L12 17.1 L11 15.2 Z" fill="currentColor" stroke="none" />
        </svg>

        <!-- Lokasi: Penunjuk Peta -->
        <svg
          v-else-if="item.icon === 'map'"
          viewBox="0 0 24 24"
          class="h-[18px] w-[18px] shrink-0"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 21s6.5-5.8 6.5-10.8a6.5 6.5 0 1 0-13 0C5.5 15.2 12 21 12 21z" />
          <circle cx="12" cy="10.2" r="2.3" />
        </svg>

        <!-- Ucapan: Kartu Doa & Ucapan -->
        <svg
          v-else
          viewBox="0 0 24 24"
          class="h-[18px] w-[18px] shrink-0"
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
          <circle cx="9.2" cy="11.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="12.2" cy="11.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="15.2" cy="11.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>

        <span class="truncate">{{ item.label }}</span>
      </button>
    </nav>
  </div>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
  },
  activeSection: {
    type: String,
    default: 'pembuka',
  },
})

defineEmits(['navigate'])
</script>
