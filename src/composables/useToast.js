import { reactive } from 'vue'

const toastState = reactive({
  visible: false,
  message: '',
  type: 'success', // 'success' | 'error' | 'info'
})

let hideTimer = null

export function useToast() {
  function hideToast() {
    toastState.visible = false
    if (hideTimer) {
      window.clearTimeout(hideTimer)
      hideTimer = null
    }
  }

  function showToast(message, type = 'success', duration = 3200) {
    if (hideTimer) {
      window.clearTimeout(hideTimer)
    }

    toastState.message = message
    toastState.type = type
    toastState.visible = true

    hideTimer = window.setTimeout(() => {
      toastState.visible = false
      hideTimer = null
    }, duration)
  }

  return {
    toastState,
    showToast,
    hideToast,
  }
}
