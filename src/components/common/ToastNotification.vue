<template>
  <div
    class="pointer-events-none fixed inset-x-0 top-4 z-[70] flex justify-center px-4"
    aria-live="polite"
    aria-atomic="true"
  >
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-2 scale-95"
    >
      <div
        v-if="toastState.visible"
        role="status"
        class="pointer-events-auto flex max-w-[420px] items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-card"
        :class="toneClasses"
      >
        <svg
          v-if="toastState.type === 'error'"
          viewBox="0 0 20 20"
          class="h-4 w-4 shrink-0"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.75-11.5a.75.75 0 011.5 0v4.25a.75.75 0 01-1.5 0V6.5zm.75 8a1 1 0 100-2 1 1 0 000 2z"
            clip-rule="evenodd"
          />
        </svg>
        <svg
          v-else
          viewBox="0 0 20 20"
          class="h-4 w-4 shrink-0"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clip-rule="evenodd"
          />
        </svg>
        <span>{{ toastState.message }}</span>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useToast } from '@/composables/useToast'

const { toastState } = useToast()

const toneClasses = computed(() => {
  if (toastState.type === 'error') {
    return 'border-red-300 bg-red-50 text-red-900'
  }
  return 'border-gold bg-[#192810] text-cream shadow-frame'
})
</script>
