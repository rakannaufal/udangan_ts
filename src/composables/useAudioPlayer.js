import { ref, computed, onUnmounted } from 'vue'

export function useAudioPlayer(audioSrc) {
  const hasAudio = computed(() => Boolean(audioSrc && audioSrc.trim()))
  const isPlaying = ref(false)
  const isMuted = ref(false)
  const hasStarted = ref(false)

  let audioInstance = null

  function ensureAudio() {
    if (!hasAudio.value || typeof window === 'undefined') return null
    if (!audioInstance) {
      audioInstance = new Audio(audioSrc.trim())
      audioInstance.loop = false
      audioInstance.preload = 'metadata'
      audioInstance.volume = 0.65

      audioInstance.addEventListener('play', () => {
        isPlaying.value = true
      })
      audioInstance.addEventListener('pause', () => {
        isPlaying.value = false
      })
      audioInstance.addEventListener('error', () => {
        isPlaying.value = false
      })
    }
    return audioInstance
  }

  async function playFromUserAction() {
    const audio = ensureAudio()
    if (!audio) return false

    try {
      audio.muted = isMuted.value
      await audio.play()
      hasStarted.value = true
      isPlaying.value = true
      return true
    } catch {
      isPlaying.value = false
      return false
    }
  }

  async function toggleAudio() {
    const audio = ensureAudio()
    if (!audio) return

    if (!hasStarted.value || audio.paused) {
      isMuted.value = false
      audio.muted = false
      await playFromUserAction()
      return
    }

    isMuted.value = !isMuted.value
    audio.muted = isMuted.value
  }

  onUnmounted(() => {
    if (audioInstance) {
      audioInstance.pause()
      audioInstance.src = ''
      audioInstance = null
    }
  })

  return {
    hasAudio,
    isPlaying,
    isMuted,
    hasStarted,
    playFromUserAction,
    toggleAudio,
  }
}
