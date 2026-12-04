<template>
  <div
    class="pointer-events-none absolute inset-0 overflow-hidden select-none"
    aria-hidden="true"
  >
    <!-- Pilar Emas Kiri & Kanan Beralur -->
    <div
      class="absolute inset-y-0 left-0 w-3 sm:w-3.5"
      style="
        background: linear-gradient(
          90deg,
          #7a5314 0%,
          #d9aa4e 32%,
          #f3d586 52%,
          #a97c26 80%,
          #6f4b11 100%
        );
      "
    >
      <div class="mx-auto mt-32 h-full w-px bg-[#6B470F]/45" />
    </div>
    <div
      class="absolute inset-y-0 right-0 w-3 sm:w-3.5"
      style="
        background: linear-gradient(
          90deg,
          #6f4b11 0%,
          #a97c26 20%,
          #f3d586 48%,
          #d9aa4e 68%,
          #7a5314 100%
        );
      "
    >
      <div class="mx-auto mt-32 h-full w-px bg-[#6B470F]/45" />
    </div>

    <!-- Gerbang Lengkungan Kubah Emas Atas + Kisi Mashrabiya + Keystone Roset + Rumbai Emas -->
    <svg
      viewBox="0 0 480 205"
      preserveAspectRatio="none"
      class="absolute inset-x-0 top-0 h-36 w-full sm:h-44"
    >
      <defs>
        <linearGradient :id="`arch-gold-${uid}`" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F5DC93" />
          <stop offset="45%" stop-color="#C89B3C" />
          <stop offset="100%" stop-color="#7D5718" />
        </linearGradient>
        <pattern
          :id="`mashrabiya-${uid}`"
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <rect width="28" height="28" fill="#463210" />
          <rect
            x="6"
            y="6"
            width="16"
            height="16"
            fill="none"
            stroke="#DFB658"
            stroke-width="1.3"
          />
          <rect
            x="6"
            y="6"
            width="16"
            height="16"
            transform="rotate(45 14 14)"
            fill="none"
            stroke="#DFB658"
            stroke-width="1.3"
          />
          <circle cx="14" cy="14" r="2.2" fill="#F2D27A" />
        </pattern>
      </defs>

      <!-- Kisi ukiran mashrabiya di atas lengkungan gerbang -->
      <path
        d="M0 0 H480 V178 C448 116, 362 72, 240 48 C118 72, 32 116, 0 178 Z"
        :fill="`url(#mashrabiya-${uid})`"
      />

      <!-- Bingkai tebal lengkungan ogee emas -->
      <path
        d="M0 178 C32 116, 118 72, 240 48 C362 72, 448 116, 480 178 L480 194 C446 128, 360 84, 240 60 C120 84, 34 128, 0 194 Z"
        :fill="`url(#arch-gold-${uid})`"
        stroke="#6B470F"
        stroke-width="1.2"
      />

      <!-- Garis ukiran tepi dalam emas -->
      <path
        d="M12 180 C44 124, 126 84, 240 62 C354 84, 436 124, 468 180"
        fill="none"
        stroke="#F6DF98"
        stroke-width="1.5"
      />

      <!-- 10 gantungan lentera tetes emas bertangkai terhubung rapat ke lengkungan -->
      <g :fill="`url(#arch-gold-${uid})`" stroke="#6B470F" stroke-width="0.6">
        <line x1="72" y1="118" x2="72" y2="132" stroke="#D9AA4E" stroke-width="1" />
        <path d="M72 130 L75 142 Q72 148 69 142 Z" />

        <line x1="104" y1="98" x2="104" y2="111" stroke="#D9AA4E" stroke-width="1" />
        <path d="M104 109 L107 121 Q104 127 101 121 Z" />

        <line x1="139" y1="81" x2="139" y2="93" stroke="#D9AA4E" stroke-width="1" />
        <path d="M139 91 L142 103 Q139 109 136 103 Z" />

        <line x1="175" y1="69" x2="175" y2="81" stroke="#D9AA4E" stroke-width="1" />
        <path d="M175 79 L178 91 Q175 97 172 91 Z" />

        <line x1="210" y1="60" x2="210" y2="72" stroke="#D9AA4E" stroke-width="1" />
        <path d="M210 70 L213 82 Q210 88 207 82 Z" />

        <line x1="270" y1="60" x2="270" y2="72" stroke="#D9AA4E" stroke-width="1" />
        <path d="M270 70 L273 82 Q270 88 267 82 Z" />

        <line x1="305" y1="69" x2="305" y2="81" stroke="#D9AA4E" stroke-width="1" />
        <path d="M305 79 L308 91 Q305 97 302 91 Z" />

        <line x1="341" y1="81" x2="341" y2="93" stroke="#D9AA4E" stroke-width="1" />
        <path d="M341 91 L344 103 Q341 109 338 103 Z" />

        <line x1="376" y1="98" x2="376" y2="111" stroke="#D9AA4E" stroke-width="1" />
        <path d="M376 109 L379 121 Q376 127 373 121 Z" />

        <line x1="408" y1="118" x2="408" y2="132" stroke="#D9AA4E" stroke-width="1" />
        <path d="M408 130 L411 142 Q408 148 405 142 Z" />
      </g>

      <!-- Keystone Puncak Gerbang: Medali Roset 8 Kelopak (posisinya bersih dari tepi atas) -->
      <g transform="translate(240, 52)">
        <path
          d="M0 -30 L20 -12 L16 14 L0 30 L-16 14 L-20 -12 Z"
          :fill="`url(#arch-gold-${uid})`"
          stroke="#6B470F"
          stroke-width="1.5"
        />
        <circle cx="0" cy="-1" r="12" fill="#2A3E1A" stroke="#F4D786" stroke-width="1.4" />
        <g fill="#EED07B">
          <ellipse cx="0" cy="-6" rx="2.1" ry="4.6" />
          <ellipse cx="0" cy="4" rx="2.1" ry="4.6" />
          <ellipse cx="-5" cy="-1" rx="4.6" ry="2.1" />
          <ellipse cx="5" cy="-1" rx="4.6" ry="2.1" />
          <circle cx="0" cy="-1" r="2.4" fill="#FAF6EE" />
        </g>
        <line x1="0" y1="28" x2="0" y2="35" stroke="#D9AA4E" stroke-width="1.4" />
        <path d="M0 33 L4 44 L0 50 L-4 44 Z" fill="#D9AA4E" stroke="#6B470F" stroke-width="0.8" />
      </g>
    </svg>

    <!-- Rangkaian Bunga Botani Gading & Emas di Sudut Kiri Atas -->
    <svg
      viewBox="0 0 130 130"
      class="absolute left-1 top-1 h-24 w-24 sm:h-28 sm:w-28"
    >
      <path d="M12 68 C22 48, 38 42, 54 48 C40 60, 26 68, 12 68 Z" fill="#2F4620" />
      <path d="M46 16 C56 30, 58 46, 48 62 C40 46, 38 30, 46 16 Z" fill="#3B5728" />
      <path d="M18 92 C32 80, 46 78, 56 88 C42 94, 28 96, 18 92 Z" fill="#C89B3C" />
      <path d="M68 12 C78 24, 92 28, 106 20 C90 12, 78 10, 68 12 Z" fill="#D4AA4C" />
      <g transform="translate(34, 36)">
        <circle cx="0" cy="-10" r="8.5" fill="#FAF6EE" stroke="#E5D5B5" stroke-width="0.8" />
        <circle cx="9.5" cy="-3" r="8.5" fill="#FAF6EE" stroke="#E5D5B5" stroke-width="0.8" />
        <circle cx="6" cy="8.5" r="8.5" fill="#FAF6EE" stroke="#E5D5B5" stroke-width="0.8" />
        <circle cx="-6" cy="8.5" r="8.5" fill="#FAF6EE" stroke="#E5D5B5" stroke-width="0.8" />
        <circle cx="-9.5" cy="-3" r="8.5" fill="#FAF6EE" stroke="#E5D5B5" stroke-width="0.8" />
        <circle cx="0" cy="0" r="5.5" fill="#E8C258" />
      </g>
      <g transform="translate(68, 24) scale(0.75)">
        <circle cx="0" cy="-9" r="8" fill="#F6DF8D" />
        <circle cx="9" cy="0" r="8" fill="#F6DF8D" />
        <circle cx="0" cy="9" r="8" fill="#F6DF8D" />
        <circle cx="-9" cy="0" r="8" fill="#F6DF8D" />
        <circle cx="0" cy="0" r="5" fill="#C89B3C" />
      </g>
      <g transform="translate(24, 68) scale(0.72)">
        <circle cx="0" cy="-9" r="8" fill="#FAF6EE" />
        <circle cx="9" cy="0" r="8" fill="#FAF6EE" />
        <circle cx="0" cy="9" r="8" fill="#FAF6EE" />
        <circle cx="-9" cy="0" r="8" fill="#FAF6EE" />
        <circle cx="0" cy="0" r="5" fill="#DFB658" />
      </g>
    </svg>

    <!-- Rangkaian Bunga Botani Gading & Emas di Sudut Kanan Atas (cermin) -->
    <svg
      viewBox="0 0 130 130"
      class="absolute right-1 top-1 h-24 w-24 scale-x-[-1] sm:h-28 sm:w-28"
    >
      <path d="M12 68 C22 48, 38 42, 54 48 C40 60, 26 68, 12 68 Z" fill="#2F4620" />
      <path d="M46 16 C56 30, 58 46, 48 62 C40 46, 38 30, 46 16 Z" fill="#3B5728" />
      <path d="M18 92 C32 80, 46 78, 56 88 C42 94, 28 96, 18 92 Z" fill="#C89B3C" />
      <path d="M68 12 C78 24, 92 28, 106 20 C90 12, 78 10, 68 12 Z" fill="#D4AA4C" />
      <g transform="translate(34, 36)">
        <circle cx="0" cy="-10" r="8.5" fill="#FAF6EE" stroke="#E5D5B5" stroke-width="0.8" />
        <circle cx="9.5" cy="-3" r="8.5" fill="#FAF6EE" stroke="#E5D5B5" stroke-width="0.8" />
        <circle cx="6" cy="8.5" r="8.5" fill="#FAF6EE" stroke="#E5D5B5" stroke-width="0.8" />
        <circle cx="-6" cy="8.5" r="8.5" fill="#FAF6EE" stroke="#E5D5B5" stroke-width="0.8" />
        <circle cx="-9.5" cy="-3" r="8.5" fill="#FAF6EE" stroke="#E5D5B5" stroke-width="0.8" />
        <circle cx="0" cy="0" r="5.5" fill="#E8C258" />
      </g>
      <g transform="translate(68, 24) scale(0.75)">
        <circle cx="0" cy="-9" r="8" fill="#F6DF8D" />
        <circle cx="9" cy="0" r="8" fill="#F6DF8D" />
        <circle cx="0" cy="9" r="8" fill="#F6DF8D" />
        <circle cx="-9" cy="0" r="8" fill="#F6DF8D" />
        <circle cx="0" cy="0" r="5" fill="#C89B3C" />
      </g>
      <g transform="translate(24, 68) scale(0.72)">
        <circle cx="0" cy="-9" r="8" fill="#FAF6EE" />
        <circle cx="9" cy="0" r="8" fill="#FAF6EE" />
        <circle cx="0" cy="9" r="8" fill="#FAF6EE" />
        <circle cx="-9" cy="0" r="8" fill="#FAF6EE" />
        <circle cx="0" cy="0" r="5" fill="#DFB658" />
      </g>
    </svg>

    <!-- Plakat Filigree Kisi Tetes & Buket Sudut Kiri Bawah -->
    <svg
      viewBox="0 0 130 140"
      class="absolute bottom-1.5 left-1.5 h-24 w-24 sm:h-28 sm:w-28"
    >
      <path
        d="M36 14 C56 40, 66 72, 62 134 H8 V40 C16 26, 26 18, 36 14 Z"
        fill="#33260F"
        fill-opacity="0.84"
        stroke="#D9AA4E"
        stroke-width="2"
      />
      <path
        d="M36 24 C48 46, 54 74, 52 126 H14 V46 C20 34, 28 28, 36 24 Z"
        fill="none"
        stroke="#F2D27A"
        stroke-width="1"
        stroke-dasharray="4 3"
      />
      <path d="M8 92 C26 76, 48 78, 62 94 C44 104, 24 106, 8 92 Z" fill="#293E1B" />
      <path d="M52 102 C70 94, 86 102, 96 120 C76 124, 60 118, 52 102 Z" fill="#3B5728" />
      <g transform="translate(34, 106)">
        <circle cx="0" cy="-9" r="8.5" fill="#FAF6EE" stroke="#E2D0AF" stroke-width="0.7" />
        <circle cx="9" cy="-2" r="8.5" fill="#FAF6EE" stroke="#E2D0AF" stroke-width="0.7" />
        <circle cx="5" cy="9" r="8.5" fill="#FAF6EE" stroke="#E2D0AF" stroke-width="0.7" />
        <circle cx="-6" cy="9" r="8.5" fill="#FAF6EE" stroke="#E2D0AF" stroke-width="0.7" />
        <circle cx="-9" cy="-2" r="8.5" fill="#FAF6EE" stroke="#E2D0AF" stroke-width="0.7" />
        <circle cx="0" cy="0" r="5" fill="#E8C258" />
      </g>
      <g transform="translate(64, 116) scale(0.8)">
        <circle cx="0" cy="-8" r="7.5" fill="#F6DF8D" />
        <circle cx="8" cy="0" r="7.5" fill="#F6DF8D" />
        <circle cx="0" cy="8" r="7.5" fill="#F6DF8D" />
        <circle cx="-8" cy="0" r="7.5" fill="#F6DF8D" />
        <circle cx="0" cy="0" r="4.5" fill="#C89B3C" />
      </g>
    </svg>

    <!-- Plakat Filigree Kisi Tetes & Buket Sudut Kanan Bawah (cermin) -->
    <svg
      viewBox="0 0 130 140"
      class="absolute bottom-1.5 right-1.5 h-24 w-24 scale-x-[-1] sm:h-28 sm:w-28"
    >
      <path
        d="M36 14 C56 40, 66 72, 62 134 H8 V40 C16 26, 26 18, 36 14 Z"
        fill="#33260F"
        fill-opacity="0.84"
        stroke="#D9AA4E"
        stroke-width="2"
      />
      <path
        d="M36 24 C48 46, 54 74, 52 126 H14 V46 C20 34, 28 28, 36 24 Z"
        fill="none"
        stroke="#F2D27A"
        stroke-width="1"
        stroke-dasharray="4 3"
      />
      <path d="M8 92 C26 76, 48 78, 62 94 C44 104, 24 106, 8 92 Z" fill="#293E1B" />
      <path d="M52 102 C70 94, 86 102, 96 120 C76 124, 60 118, 52 102 Z" fill="#3B5728" />
      <g transform="translate(34, 106)">
        <circle cx="0" cy="-9" r="8.5" fill="#FAF6EE" stroke="#E2D0AF" stroke-width="0.7" />
        <circle cx="9" cy="-2" r="8.5" fill="#FAF6EE" stroke="#E2D0AF" stroke-width="0.7" />
        <circle cx="5" cy="9" r="8.5" fill="#FAF6EE" stroke="#E2D0AF" stroke-width="0.7" />
        <circle cx="-6" cy="9" r="8.5" fill="#FAF6EE" stroke="#E2D0AF" stroke-width="0.7" />
        <circle cx="-9" cy="-2" r="8.5" fill="#FAF6EE" stroke="#E2D0AF" stroke-width="0.7" />
        <circle cx="0" cy="0" r="5" fill="#E8C258" />
      </g>
      <g transform="translate(64, 116) scale(0.8)">
        <circle cx="0" cy="-8" r="7.5" fill="#F6DF8D" />
        <circle cx="8" cy="0" r="7.5" fill="#F6DF8D" />
        <circle cx="0" cy="8" r="7.5" fill="#F6DF8D" />
        <circle cx="-8" cy="0" r="7.5" fill="#F6DF8D" />
        <circle cx="0" cy="0" r="4.5" fill="#C89B3C" />
      </g>
    </svg>

    <!-- Bingkai dasar lantai emas tipis di paling bawah -->
    <div
      class="absolute inset-x-0 bottom-0 h-2"
      style="
        background: linear-gradient(
          90deg,
          #7a5314 0%,
          #e3be68 35%,
          #f6df98 50%,
          #e3be68 65%,
          #7a5314 100%
        );
      "
    />
  </div>
</template>

<script setup>
defineProps({
  uid: {
    type: String,
    default: 'cover',
  },
})
</script>
