<template>
  <div
    class="relative inline-flex items-center justify-center select-none"
    :class="sizeClasses"
    role="img"
    :aria-label="`Logo monogram ${monogram}`"
  >
    <svg
      viewBox="0 0 240 240"
      class="h-full w-full overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <!-- Lingkaran luar ganda sejajar presisi (simetri 8 arah penuh) -->
      <circle
        cx="120"
        cy="120"
        r="106"
        :stroke="goldStroke"
        :stroke-opacity="dark ? 0.55 : 0.42"
        stroke-width="1"
        class="khatam-ring"
      />
      <circle
        cx="120"
        cy="120"
        r="100"
        :stroke="goldStroke"
        :stroke-opacity="dark ? 0.35 : 0.25"
        stroke-width="0.8"
      />

      <!-- Bintang 8 sudut Khatam (dua bujur sangkar 1:1 tepat di pusat 120,120) -->
      <rect
        x="58"
        y="58"
        width="124"
        height="124"
        rx="3"
        :stroke="goldStroke"
        stroke-width="1.9"
        class="khatam-draw-path"
      />
      <rect
        x="58"
        y="58"
        width="124"
        height="124"
        rx="3"
        transform="rotate(45 120 120)"
        :stroke="goldStroke"
        stroke-width="1.9"
        class="khatam-draw-path"
      />

      <!-- Bintang 8 kelopak halus di dalam (poligon simetris D8 bebas patahan) -->
      <polygon
        points="120,44 134,86 174,66 154,106 196,120 154,134 174,174 134,154 120,196 106,154 66,174 86,134 44,120 86,106 66,66 106,86"
        :stroke="accentStroke"
        :stroke-opacity="dark ? 0.48 : 0.58"
        stroke-width="1.2"
        stroke-linejoin="round"
        class="khatam-draw-path"
      />

      <!-- Medali lingkaran tengah berlapis ganda dengan ruang napas seimbang -->
      <circle
        cx="120"
        cy="120"
        r="52"
        :fill="medallionFill"
        :stroke="goldStroke"
        stroke-width="1.8"
        class="khatam-draw-path"
      />
      <circle
        cx="120"
        cy="120"
        r="46.5"
        :stroke="goldStroke"
        stroke-opacity="0.5"
        stroke-width="0.9"
      />

      <!-- 8 titik mutiara sejajar sempurna pada radius r = 98 di 8 sudut bintang -->
      <g :fill="goldStroke" class="khatam-dots">
        <circle cx="120" cy="22" r="2.6" />
        <circle cx="189.3" cy="50.7" r="2.6" />
        <circle cx="218" cy="120" r="2.6" />
        <circle cx="189.3" cy="189.3" r="2.6" />
        <circle cx="120" cy="218" r="2.6" />
        <circle cx="50.7" cy="189.3" r="2.6" />
        <circle cx="22" cy="120" r="2.6" />
        <circle cx="50.7" cy="50.7" r="2.6" />
      </g>

      <!-- Tipografi Monogram T & S terukir presisi di pusat lingkaran -->
      <g class="khatam-monogram-text">
        <path
          d="M120 83 L123 87 L120 91 L117 87 Z"
          :fill="goldStroke"
          fill-opacity="0.85"
        />
        <path
          d="M120 149 L123 153 L120 157 L117 153 Z"
          :fill="goldStroke"
          fill-opacity="0.85"
        />

        <text
          x="120"
          y="130"
          text-anchor="middle"
          :fill="textFill"
          font-family="'Cormorant Garamond', Georgia, serif"
          font-weight="700"
        >
          <tspan font-size="34" letter-spacing="1">{{ leftInitial }}</tspan>
          <tspan
            dx="2"
            dy="-3"
            font-size="22"
            font-style="italic"
            font-weight="600"
            :fill="ampersandFill"
          >
            &amp;
          </tspan>
          <tspan dx="2" dy="3" font-size="34" letter-spacing="1">
            {{ rightInitial }}
          </tspan>
        </text>
      </g>
    </svg>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  monogram: {
    type: String,
    default: 'T & S',
  },
  size: {
    type: String,
    default: 'md', // 'sm' | 'md' | 'lg'
  },
  dark: {
    type: Boolean,
    default: false,
  },
})

const parsedInitials = computed(() => {
  const parts = String(props.monogram || 'T & S')
    .split('&')
    .map((part) => part.trim())
  return [parts[0] || 'T', parts[1] || 'S']
})

const leftInitial = computed(() => parsedInitials.value[0])
const rightInitial = computed(() => parsedInitials.value[1])

const goldStroke = computed(() => (props.dark ? '#E8C56B' : '#C89B3C'))
const accentStroke = computed(() => (props.dark ? '#F5E5B8' : '#273C1A'))
const medallionFill = computed(() => (props.dark ? '#1B2B11' : '#FFFAF0'))
const textFill = computed(() => (props.dark ? '#FAF3E4' : '#192810'))
const ampersandFill = computed(() => (props.dark ? '#E8C56B' : '#856216'))

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'h-24 w-24'
    case 'lg':
      return 'h-44 w-44 sm:h-48 sm:w-48'
    default:
      return 'h-32 w-32 sm:h-36 sm:w-36'
  }
})
</script>
