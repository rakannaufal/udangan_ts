import { ref, onUnmounted } from 'vue'

const MIN_DURATION_MS = 2500
const MAX_TIMEOUT_MS = 8000

function loadSingleImage(url) {
  return new Promise((resolve) => {
    const img = new Image()
    let settled = false

    const done = () => {
      if (settled) return
      settled = true
      resolve()
    }

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(done).catch(done)
      } else {
        done()
      }
    }
    img.onerror = done
    img.src = url

    if (img.complete) {
      done()
    }
  })
}

function loadAudioMetadata(src) {
  return new Promise((resolve) => {
    if (!src || !src.trim()) {
      resolve()
      return
    }

    const audio = new Audio()
    let settled = false
    let timerId = null

    const cleanup = () => {
      if (settled) return
      settled = true
      if (timerId) {
        window.clearTimeout(timerId)
        timerId = null
      }
      audio.removeEventListener('loadedmetadata', cleanup)
      audio.removeEventListener('canplay', cleanup)
      audio.removeEventListener('error', cleanup)
      audio.src = ''
      resolve()
    }

    timerId = window.setTimeout(cleanup, 2500)
    audio.preload = 'metadata'
    audio.addEventListener('loadedmetadata', cleanup, { once: true })
    audio.addEventListener('canplay', cleanup, { once: true })
    audio.addEventListener('error', cleanup, { once: true })
    audio.src = src.trim()
  })
}

export function usePreloader({ imageUrls = [], audioSrc = '' } = {}) {
  const progress = ref(0)
  const statusLabel = ref('Menyiapkan undangan...')
  const assetsReady = ref(false)
  const canReveal = ref(false)

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let rafId = null
  let fallbackIntervalId = null
  let maxTimerId = null
  let revealDelayId = null
  let isDestroyed = false

  function startLoading() {
    const startTime = performance.now()
    let lastTime = startTime
    const validImages = imageUrls.filter((u) => typeof u === 'string' && u.trim())

    // Bobot progres nyata: base 15%, font 45%, gambar 25%, audio metadata 15%
    let targetProgress = 15
    let fontsDone = false
    let imagesDone = validImages.length === 0
    let audioDone = !audioSrc || !audioSrc.trim()

    const recomputeTarget = () => {
      let score = 15
      if (fontsDone) score += 45
      if (imagesDone) score += 25
      if (audioDone) score += 15
      targetProgress = score

      if (fontsDone && imagesDone && audioDone) {
        assetsReady.value = true
        statusLabel.value = 'Menyempurnakan tampilan...'
      } else if (!fontsDone) {
        statusLabel.value = 'Memuat tipografi & ornamen...'
      } else {
        statusLabel.value = 'Menyelaraskan media...'
      }
    }

    recomputeTarget()

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          fontsDone = true
          recomputeTarget()
        })
        .catch(() => {
          fontsDone = true
          recomputeTarget()
        })
    } else {
      fontsDone = true
      recomputeTarget()
    }

    if (!imagesDone) {
      Promise.all(validImages.map(loadSingleImage)).then(() => {
        imagesDone = true
        recomputeTarget()
      })
    }

    if (!audioDone) {
      loadAudioMetadata(audioSrc).then(() => {
        audioDone = true
        recomputeTarget()
      })
    }

    const completeReveal = () => {
      if (isDestroyed || canReveal.value || revealDelayId) return
      progress.value = 100
      statusLabel.value = 'Undangan siap dibuka'
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
      if (fallbackIntervalId) {
        window.clearInterval(fallbackIntervalId)
        fallbackIntervalId = null
      }
      if (maxTimerId) {
        window.clearTimeout(maxTimerId)
        maxTimerId = null
      }
      // Beri jeda singkat agar bilah emas penuh 100% terlihat sebelum tirai terbuka
      revealDelayId = window.setTimeout(() => {
        if (!isDestroyed) {
          canReveal.value = true
        }
      }, prefersReducedMotion ? 60 : 240)
    }

    maxTimerId = window.setTimeout(() => {
      fontsDone = true
      imagesDone = true
      audioDone = true
      assetsReady.value = true
      targetProgress = 100
      completeReveal()
    }, MAX_TIMEOUT_MS)

    const updateStep = (now) => {
      if (isDestroyed || canReveal.value) return

      const dt = Math.min(0.1, Math.max(0.016, (now - lastTime) / 1000))
      lastTime = now

      const elapsed = now - startTime
      const minRatio = Math.min(1, elapsed / MIN_DURATION_MS)
      const timeCeiling = Math.floor(minRatio * 98)

      const allowedTarget =
        assetsReady.value && elapsed >= MIN_DURATION_MS
          ? 100
          : Math.min(targetProgress, timeCeiling)

      if (progress.value < allowedTarget) {
        const factor = 1 - Math.exp(-10 * dt)
        progress.value = Math.min(
          allowedTarget,
          progress.value + Math.max(0.45, (allowedTarget - progress.value) * factor)
        )
      }

      if (assetsReady.value && elapsed >= MIN_DURATION_MS && progress.value >= 99.4) {
        completeReveal()
      }
    }

    const tick = (now) => {
      if (isDestroyed || canReveal.value) return
      updateStep(now)
      if (!canReveal.value && !revealDelayId) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    fallbackIntervalId = window.setInterval(() => {
      if (document.visibilityState === 'hidden') {
        updateStep(performance.now())
      }
    }, 120)

    rafId = window.requestAnimationFrame(tick)
  }

  onUnmounted(() => {
    isDestroyed = true
    if (rafId) window.cancelAnimationFrame(rafId)
    if (fallbackIntervalId) window.clearInterval(fallbackIntervalId)
    if (maxTimerId) window.clearTimeout(maxTimerId)
    if (revealDelayId) window.clearTimeout(revealDelayId)
  })

  return {
    progress,
    statusLabel,
    canReveal,
    prefersReducedMotion,
    startLoading,
  }
}
