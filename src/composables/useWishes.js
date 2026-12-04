import { ref, computed, onMounted, onUnmounted } from 'vue'
import { invitationConfig } from '@/config/invitation'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { isWishSubmissionOpen } from '@/utils/wishesAvailability'

const COOLDOWN_STORAGE_KEY = 'undangan_wish_last_submit_v1'

export function useWishes() {
  const pageSize = invitationConfig.wishes.pageSize || 10
  const cooldownSeconds = invitationConfig.wishes.cooldownSeconds || 60
  const opensAt = invitationConfig.wishes.opensAt
  const isOpen = ref(isWishSubmissionOpen(opensAt))
  const isBackendUnavailable =
    import.meta.env.PROD && (!isSupabaseConfigured || !supabase)
  let opensAtClock = null

  function syncOpenState() {
    isOpen.value = isWishSubmissionOpen(opensAt)
    if (isOpen.value && opensAtClock) {
      window.clearInterval(opensAtClock)
      opensAtClock = null
    }
  }

  function startOpenStateClock() {
    syncOpenState()
    if (!isOpen.value && !opensAtClock) {
      opensAtClock = window.setInterval(syncOpenState, 1000)
    }
  }

  const wishes = ref([])
  const isLoadingInitial = ref(true)
  const isLoadingMore = ref(false)
  const isSubmitting = ref(false)
  const fetchError = ref('')
  const submitError = ref('')
  const hasMore = ref(false)
  const hadirCount = ref(0)
  const totalCount = ref(0)

  const cooldownRemaining = ref(0)
  let cooldownTimer = null
  let currentOffset = 0

  function syncCooldown() {
    if (typeof window === 'undefined') return
    try {
      const raw = window.localStorage.getItem(COOLDOWN_STORAGE_KEY)
      if (!raw) {
        cooldownRemaining.value = 0
        return
      }
      const lastTs = Number(raw)
      const elapsedSec = Math.floor((Date.now() - lastTs) / 1000)
      const remaining = Math.max(0, cooldownSeconds - elapsedSec)
      cooldownRemaining.value = remaining
      if (remaining === 0) {
        window.localStorage.removeItem(COOLDOWN_STORAGE_KEY)
      }
    } catch {
      cooldownRemaining.value = 0
    }
  }

  function startCooldownClock() {
    syncCooldown()
    if (cooldownTimer) window.clearInterval(cooldownTimer)
    cooldownTimer = window.setInterval(() => {
      syncCooldown()
      if (cooldownRemaining.value <= 0 && cooldownTimer) {
        window.clearInterval(cooldownTimer)
        cooldownTimer = null
      }
    }, 1000)
  }

  function markSubmittedNow() {
    try {
      window.localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()))
    } catch {
      // Abaikan jika storage diblokir
    }
    startCooldownClock()
  }

  async function fetchSupabaseCounts() {
    const [totalRes, hadirRes] = await Promise.all([
      supabase
        .from('wishes')
        .select('id', { count: 'exact', head: true })
        .eq('is_visible', true),
      supabase
        .from('wishes')
        .select('id', { count: 'exact', head: true })
        .eq('is_visible', true)
        .eq('attendance', 'hadir'),
    ])

    if (!totalRes.error && typeof totalRes.count === 'number') {
      totalCount.value = totalRes.count
    }
    if (!hadirRes.error && typeof hadirRes.count === 'number') {
      hadirCount.value = hadirRes.count
    }
  }

  async function loadInitial() {
    isLoadingInitial.value = true
    fetchError.value = ''
    currentOffset = 0

    if (isBackendUnavailable) {
      wishes.value = []
      hasMore.value = false
      hadirCount.value = 0
      totalCount.value = 0
      fetchError.value =
        'Ucapan daring belum terhubung. Pengelola perlu mengatur VITE_SUPABASE_PUBLISHABLE_KEY dan menerapkan migrasi Supabase.'
      isLoadingInitial.value = false
      return
    }

    if (!isSupabaseConfigured || !supabase) {
      wishes.value = []
      hasMore.value = false
      hadirCount.value = 0
      totalCount.value = 0
      fetchError.value =
        'Ucapan daring belum terhubung. Pengelola perlu mengatur VITE_SUPABASE_PUBLISHABLE_KEY dan menerapkan migrasi Supabase.'
      isLoadingInitial.value = false
      return
    }

    try {
      const { data, error } = await supabase
        .from('wishes')
        .select('id, name, message, attendance, created_at')
        .eq('is_visible', true)
        .order('created_at', { ascending: false })
        .range(0, pageSize)

      if (error) throw error

      const rows = data || []
      hasMore.value = rows.length > pageSize
      wishes.value = rows.slice(0, pageSize)
      currentOffset = wishes.value.length

      await fetchSupabaseCounts()
    } catch {
      fetchError.value =
        'Maaf, daftar ucapan belum dapat dimuat. Periksa koneksi internet Anda lalu coba muat ulang.'
    } finally {
      isLoadingInitial.value = false
    }
  }

  async function loadMore() {
    if (isLoadingMore.value || !hasMore.value) return
    isLoadingMore.value = true
    fetchError.value = ''

    if (isBackendUnavailable) {
      fetchError.value =
        'Ucapan daring belum terhubung. Pengelola perlu mengatur VITE_SUPABASE_PUBLISHABLE_KEY dan menerapkan migrasi Supabase.'
      wishes.value = []
      hasMore.value = false
      isLoadingMore.value = false
      return
    }

    if (!isSupabaseConfigured || !supabase) {
      fetchError.value =
        'Ucapan daring belum terhubung. Pengelola perlu mengatur VITE_SUPABASE_PUBLISHABLE_KEY dan menerapkan migrasi Supabase.'
      wishes.value = []
      hasMore.value = false
      isLoadingMore.value = false
      return
    }

    try {
      const { data, error } = await supabase
        .from('wishes')
        .select('id, name, message, attendance, created_at')
        .eq('is_visible', true)
        .order('created_at', { ascending: false })
        .range(currentOffset, currentOffset + pageSize)

      if (error) throw error

      const rows = data || []
      hasMore.value = rows.length > pageSize
      const appendRows = rows.slice(0, pageSize)
      wishes.value = [...wishes.value, ...appendRows]
      currentOffset += appendRows.length
    } catch {
      fetchError.value =
        'Gagal memuat ucapan lainnya. Silakan coba beberapa saat lagi.'
    } finally {
      isLoadingMore.value = false
    }
  }

  async function submitWish({ name, message, attendance, honeypot = '' }) {
    submitError.value = ''

    if (String(honeypot || '').trim() !== '') {
      return { ok: true, isSpam: true }
    }

    syncOpenState()
    if (!isOpen.value) {
      submitError.value = `Ucapan & konfirmasi kehadiran baru dapat dikirim mulai ${invitationConfig.wishes.opensAtLabel}.`
      return { ok: false, error: submitError.value, code: 'WISHES_CLOSED_UNTIL_H7' }
    }

    if (isBackendUnavailable) {
      submitError.value =
        'Pengiriman ucapan daring belum tersedia. Pengelola perlu menyelesaikan konfigurasi Supabase terlebih dahulu.'
      return { ok: false, error: submitError.value, code: 'SUPABASE_NOT_CONFIGURED' }
    }

    syncCooldown()
    if (cooldownRemaining.value > 0) {
      submitError.value = `Mohon tunggu ${cooldownRemaining.value} detik sebelum mengirim ucapan kembali.`
      return { ok: false, error: submitError.value }
    }

    const cleanName = String(name || '').trim()
    const cleanMessage = String(message || '').trim()
    const validAttendance = ['hadir', 'tidak_hadir', 'ragu'].includes(attendance)
      ? attendance
      : ''

    if (cleanName.length < 2 || cleanName.length > 50) {
      submitError.value = 'Nama harus berisi 2 hingga 50 karakter.'
      return { ok: false, error: submitError.value }
    }

    if (cleanMessage.length < 3 || cleanMessage.length > 300) {
      submitError.value = 'Ucapan & doa harus berisi 3 hingga 300 karakter.'
      return { ok: false, error: submitError.value }
    }

    if (!validAttendance) {
      submitError.value = 'Silakan pilih konfirmasi kehadiran terlebih dahulu.'
      return { ok: false, error: submitError.value }
    }

    const tempId = `temp-${Date.now()}`
    const optimisticItem = {
      id: tempId,
      name: cleanName,
      message: cleanMessage,
      attendance: validAttendance,
      created_at: new Date().toISOString(),
      isOptimistic: true,
    }

    isSubmitting.value = true

    wishes.value = [optimisticItem, ...wishes.value]
    totalCount.value += 1
    if (validAttendance === 'hadir') hadirCount.value += 1
    currentOffset += 1

    if (!isSupabaseConfigured || !supabase) {
      wishes.value = wishes.value.filter((wish) => wish.id !== tempId)
      totalCount.value = Math.max(0, totalCount.value - 1)
      if (validAttendance === 'hadir') {
        hadirCount.value = Math.max(0, hadirCount.value - 1)
      }
      currentOffset = Math.max(0, currentOffset - 1)
      submitError.value =
        'Pengiriman gagal: Supabase belum terhubung. Pengelola perlu mengatur VITE_SUPABASE_PUBLISHABLE_KEY dan menerapkan migrasi.'
      isSubmitting.value = false
      return { ok: false, error: submitError.value, code: 'SUPABASE_NOT_CONFIGURED' }
    }

    try {
      const { data, error } = await supabase
        .from('wishes')
        .insert({
          name: cleanName,
          message: cleanMessage,
          attendance: validAttendance,
          is_visible: true,
        })
        .select('id, name, message, attendance, created_at')
        .single()

      if (error) throw error

      if (!data) throw new Error('WISH_SUBMISSION_EMPTY_RESPONSE')
      wishes.value = wishes.value.map((wish) => (wish.id === tempId ? data : wish))

      markSubmittedNow()
      return { ok: true }
    } catch {
      wishes.value = wishes.value.filter((wish) => wish.id !== tempId)
      totalCount.value = Math.max(0, totalCount.value - 1)
      if (validAttendance === 'hadir') {
        hadirCount.value = Math.max(0, hadirCount.value - 1)
      }
      currentOffset = Math.max(0, currentOffset - 1)

      submitError.value =
        'Ucapan belum terkirim. Pastikan koneksi internet lancar lalu coba kembali.'
      return { ok: false, error: submitError.value }
    } finally {
      isSubmitting.value = false
    }
  }

  const isCooldownActive = computed(() => cooldownRemaining.value > 0)

  onMounted(() => {
    startCooldownClock()
    startOpenStateClock()
    loadInitial()
  })

  onUnmounted(() => {
    if (cooldownTimer) {
      window.clearInterval(cooldownTimer)
      cooldownTimer = null
    }
    if (opensAtClock) {
      window.clearInterval(opensAtClock)
      opensAtClock = null
    }
  })

  return {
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
  }
}
