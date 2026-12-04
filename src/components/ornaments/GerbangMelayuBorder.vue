<template>
  <svg
    viewBox="0 0 480 112"
    fill="none"
    preserveAspectRatio="xMidYMax slice"
    class="pointer-events-none block w-full select-none"
    :class="flipped ? 'scale-y-[-1]' : ''"
    aria-hidden="true"
  >
    <defs>
      <!-- Pola satu periode kubah besar + kubah kecil + pita daun (terinspirasi ukiran Melayu merah-emas) -->
      <pattern
        :id="patternId"
        width="120"
        height="112"
        patternUnits="userSpaceOnUse"
      >
        <!-- Latar merah delima tua -->
        <rect width="120" height="112" :fill="bgColor" />

        <!-- Pita bawah emas dengan lubang daun ganda (baris 2x2) -->
        <rect x="0" y="95" width="120" height="17" fill="#C9A351" />
        <g :fill="bgColor">
          <path
            d="M4 102 C3 99, 1 97, 1 97 C3 97, 5 99, 5 102 Z M7 102 C7 99, 9 97, 11 97 C11 97, 9 99, 8 102 Z M4 109 C3 106, 1 104, 1 104 C3 104, 5 106, 5 109 Z M7 109 C7 106, 9 104, 11 104 C11 104, 9 106, 8 109 Z"
          />
          <path
            transform="translate(12,0)"
            d="M4 102 C3 99, 1 97, 1 97 C3 97, 5 99, 5 102 Z M7 102 C7 99, 9 97, 11 97 C11 97, 9 99, 8 102 Z M4 109 C3 106, 1 104, 1 104 C3 104, 5 106, 5 109 Z M7 109 C7 106, 9 104, 11 104 C11 104, 9 106, 8 109 Z"
          />
          <path
            transform="translate(24,0)"
            d="M4 102 C3 99, 1 97, 1 97 C3 97, 5 99, 5 102 Z M7 102 C7 99, 9 97, 11 97 C11 97, 9 99, 8 102 Z M4 109 C3 106, 1 104, 1 104 C3 104, 5 106, 5 109 Z M7 109 C7 106, 9 104, 11 104 C11 104, 9 106, 8 109 Z"
          />
          <path
            transform="translate(36,0)"
            d="M4 102 C3 99, 1 97, 1 97 C3 97, 5 99, 5 102 Z M7 102 C7 99, 9 97, 11 97 C11 97, 9 99, 8 102 Z M4 109 C3 106, 1 104, 1 104 C3 104, 5 106, 5 109 Z M7 109 C7 106, 9 104, 11 104 C11 104, 9 106, 8 109 Z"
          />
          <path
            transform="translate(48,0)"
            d="M4 102 C3 99, 1 97, 1 97 C3 97, 5 99, 5 102 Z M7 102 C7 99, 9 97, 11 97 C11 97, 9 99, 8 102 Z M4 109 C3 106, 1 104, 1 104 C3 104, 5 106, 5 109 Z M7 109 C7 106, 9 104, 11 104 C11 104, 9 106, 8 109 Z"
          />
          <path
            transform="translate(60,0)"
            d="M4 102 C3 99, 1 97, 1 97 C3 97, 5 99, 5 102 Z M7 102 C7 99, 9 97, 11 97 C11 97, 9 99, 8 102 Z M4 109 C3 106, 1 104, 1 104 C3 104, 5 106, 5 109 Z M7 109 C7 106, 9 104, 11 104 C11 104, 9 106, 8 109 Z"
          />
          <path
            transform="translate(72,0)"
            d="M4 102 C3 99, 1 97, 1 97 C3 97, 5 99, 5 102 Z M7 102 C7 99, 9 97, 11 97 C11 97, 9 99, 8 102 Z M4 109 C3 106, 1 104, 1 104 C3 104, 5 106, 5 109 Z M7 109 C7 106, 9 104, 11 104 C11 104, 9 106, 8 109 Z"
          />
          <path
            transform="translate(84,0)"
            d="M4 102 C3 99, 1 97, 1 97 C3 97, 5 99, 5 102 Z M7 102 C7 99, 9 97, 11 97 C11 97, 9 99, 8 102 Z M4 109 C3 106, 1 104, 1 104 C3 104, 5 106, 5 109 Z M7 109 C7 106, 9 104, 11 104 C11 104, 9 106, 8 109 Z"
          />
          <path
            transform="translate(96,0)"
            d="M4 102 C3 99, 1 97, 1 97 C3 97, 5 99, 5 102 Z M7 102 C7 99, 9 97, 11 97 C11 97, 9 99, 8 102 Z M4 109 C3 106, 1 104, 1 104 C3 104, 5 106, 5 109 Z M7 109 C7 106, 9 104, 11 104 C11 104, 9 106, 8 109 Z"
          />
          <path
            transform="translate(108,0)"
            d="M4 102 C3 99, 1 97, 1 97 C3 97, 5 99, 5 102 Z M7 102 C7 99, 9 97, 11 97 C11 97, 9 99, 8 102 Z M4 109 C3 106, 1 104, 1 104 C3 104, 5 106, 5 109 Z M7 109 C7 106, 9 104, 11 104 C11 104, 9 106, 8 109 Z"
          />
        </g>

        <!-- Pilar cincin pemisah antar kubah -->
        <g stroke="#C9A351" stroke-width="2.2" fill="none">
          <line x1="25" y1="95" x2="25" y2="87" />
          <circle cx="25" cy="83" r="4.2" :fill="bgColor" />
          <line x1="95" y1="95" x2="95" y2="87" />
          <circle cx="95" cy="83" r="4.2" :fill="bgColor" />
        </g>

        <!-- Kubah Utama Tinggi (x = 60, puncak y = 4, pinggang berlekuk + sayap lancip + bunga awan larat) -->
        <g stroke="#C9A351" stroke-linecap="round" stroke-linejoin="round">
          <path
            d="M28 80 C24 72, 26 61, 33 56 L28 53 C34 49, 36 41, 29 36 C37 33, 41 26, 44 21 C49 14, 55 8, 60 4 C65 8, 71 14, 76 21 C79 26, 83 33, 91 36 C84 41, 86 49, 92 53 L87 56 C94 61, 96 72, 92 80"
            stroke-width="2.4"
          />
          <!-- Sumbu tengah + sulur awan larat + roset bunga 3 kelopak -->
          <line x1="60" y1="15" x2="60" y2="94" stroke-width="1.8" />
          <!-- Pucuk bunga atas -->
          <path
            d="M60 15 C56 20, 53 24, 60 28 C67 24, 64 20, 60 15 Z"
            fill="#C9A351"
            stroke-width="1.2"
          />
          <path d="M51 27 C55 28, 57 31, 60 33 C63 31, 65 28, 69 27" stroke-width="1.6" />
          <!-- Silang daun tengah -->
          <path d="M40 39 C48 41, 55 46, 60 52 C65 46, 72 41, 80 39" stroke-width="1.6" />
          <path d="M43 52 C49 52, 55 49, 60 44 C65 49, 71 52, 77 52" stroke-width="1.5" />
          <!-- Roset bunga bawah & sulur melingkar -->
          <path
            d="M60 61 C54 61, 49 65, 49 71 C53 71, 56 70, 60 75 C64 70, 67 71, 71 71 C71 65, 66 61, 60 61 Z"
            fill="#C9A351"
            fill-opacity="0.28"
            stroke-width="1.6"
          />
          <path
            d="M60 88 C52 88, 45 84, 39 87 C35 89, 34 84, 38 82"
            stroke-width="1.7"
          />
          <path
            d="M60 88 C68 88, 75 84, 81 87 C85 89, 86 84, 82 82"
            stroke-width="1.7"
          />
        </g>

        <!-- Kubah Kecil Samping (terbelah di x=0 dan x=120 agar seamless) -->
        <g stroke="#C9A351" stroke-linecap="round" stroke-linejoin="round">
          <!-- Setengah Kanan dari kubah kiri (pusat x = 0) -->
          <path
            d="M0 44 C5 48, 9 53, 13 56 L10 59 C16 63, 18 71, 21 80"
            stroke-width="2.1"
          />
          <line x1="0" y1="50" x2="0" y2="94" stroke-width="1.8" />
          <path d="M0 57 C5 59, 9 63, 7 69 C5 73, 1 70, 0 67" stroke-width="1.5" />
          <path d="M0 86 C6 86, 12 83, 14 78 C15 74, 10 74, 9 77" stroke-width="1.6" />

          <!-- Setengah Kiri dari kubah kanan (pusat x = 120) -->
          <path
            d="M120 44 C115 48, 111 53, 107 56 L110 59 C104 63, 102 71, 99 80"
            stroke-width="2.1"
          />
          <line x1="120" y1="50" x2="120" y2="94" stroke-width="1.8" />
          <path d="M120 57 C115 59, 111 63, 113 69 C115 73, 119 70, 120 67" stroke-width="1.5" />
          <path d="M120 86 C114 86, 108 83, 106 78 C105 74, 110 74, 111 77" stroke-width="1.6" />
        </g>
      </pattern>
    </defs>
    <rect width="480" height="112" :fill="`url(#${patternId})`" />
  </svg>
</template>

<script setup>
defineProps({
  patternId: {
    type: String,
    default: 'gerbang-melayu-tile',
  },
  bgColor: {
    type: String,
    default: '#6B161E',
  },
  flipped: {
    type: Boolean,
    default: false,
  },
})
</script>
