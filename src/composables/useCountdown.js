import { ref, onMounted, onUnmounted } from 'vue'

export function useCountdown(targetIso) {
  const days = ref('00')
  const hours = ref('00')
  const minutes = ref('00')
  const seconds = ref('00')
  const isExpired = ref(false)

  let intervalId = null

  function update() {
    const targetTime = new Date(targetIso).getTime()
    const now = Date.now()
    const diff = targetTime - now

    if (Number.isNaN(targetTime) || diff <= 0) {
      days.value = '00'
      hours.value = '00'
      minutes.value = '00'
      seconds.value = '00'
      isExpired.value = true
      if (intervalId) {
        window.clearInterval(intervalId)
        intervalId = null
      }
      return
    }

    isExpired.value = false
    const totalSeconds = Math.floor(diff / 1000)
    const d = Math.floor(totalSeconds / 86400)
    const h = Math.floor((totalSeconds % 86400) / 3600)
    const m = Math.floor((totalSeconds % 3600) / 60)
    const s = totalSeconds % 60

    days.value = String(d).padStart(2, '0')
    hours.value = String(h).padStart(2, '0')
    minutes.value = String(m).padStart(2, '0')
    seconds.value = String(s).padStart(2, '0')
  }

  onMounted(() => {
    update()
    if (!isExpired.value) {
      intervalId = window.setInterval(update, 1000)
    }
  })

  onUnmounted(() => {
    if (intervalId) {
      window.clearInterval(intervalId)
      intervalId = null
    }
  })

  return {
    days,
    hours,
    minutes,
    seconds,
    isExpired,
  }
}
