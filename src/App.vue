<template>
  <div class="relative min-h-[100dvh] w-full overflow-x-clip bg-sage-dark">
    <!-- Latar belakang dekoratif untuk tampilan desktop -->
    <div
      class="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <IslamicPatternBg
        pattern-id="desktop-outer-pattern"
        stroke-color="#C89B3C"
        opacity-class="opacity-[0.1]"
      />
      <div
        class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,155,60,0.16),rgba(16,25,10,0.62)_72%)]"
      />
    </div>

    <!-- Layar Loading + Jendela Gorden Tertutup yang Terbuka Saat Masuk / Refresh -->
    <PreloaderScreen
      v-if="!preloaderCompleted"
      :monogram="invitationConfig.couple.monogram"
      :basmalah-arabic="invitationConfig.opening.basmalahArabic"
      :basmalah-latin="invitationConfig.opening.basmalahLatin"
      :image-urls="importantImages"
      :audio-src="invitationConfig.audio.src"
      @doors-opening="handleDoorsOpening"
      @completed="handlePreloaderCompleted"
    />

    <!-- Notifikasi Toast (aria-live) -->
    <ToastNotification />

    <!-- Frame Utama Undangan (Mobile-first, maksimal 480px di desktop) -->
    <div
      ref="frameRef"
      class="relative z-10 mx-auto min-h-[100dvh] w-full max-w-[480px] bg-cream shadow-frame ring-1 ring-gold/40"
    >
      <CoverSection
        :couple="invitationConfig.couple"
        :venue-label="`${invitationConfig.location.venueName}, Pekanbaru`"
        :guest-name="guestName"
        :is-opened="isInvitationOpened"
        :should-animate-stagger="doorsOpening"
        @open="handleOpenInvitation"
      />

      <main
        v-show="isInvitationOpened"
        ref="mainContentRef"
        class="relative overflow-hidden"
      >
        <!-- Pola Damask Krem lembut berlanjut di seluruh isi undangan -->
        <DamaskPatternBg pattern-id="body-damask-bg" />

        <!-- Pilar tipis emas menyambung dari gerbang sampul ke seluruh isi -->
        <div
          class="pointer-events-none absolute inset-y-0 left-0 z-10 w-1.5"
          style="
            background: linear-gradient(
              90deg,
              #7a5314 0%,
              #e3be68 55%,
              #9e7321 100%
            );
          "
          aria-hidden="true"
        />
        <div
          class="pointer-events-none absolute inset-y-0 right-0 z-10 w-1.5"
          style="
            background: linear-gradient(
              90deg,
              #9e7321 0%,
              #e3be68 45%,
              #7a5314 100%
            );
          "
          aria-hidden="true"
        />

        <div class="relative z-10">
          <OpeningSection :opening="invitationConfig.opening" />

          <AyatSection :ayat="invitationConfig.ayat" />

          <CoupleSection
            :monogram="invitationConfig.couple.monogram"
            :groom="invitationConfig.groom"
            :bride="invitationConfig.bride"
          />

          <CountdownSection :countdown="invitationConfig.countdown" />

          <EventsSection :events="invitationConfig.events" />

          <LocationSection :location="invitationConfig.location" />

          <GallerySection :items="invitationConfig.gallery" />

          <GiftSection :gift="invitationConfig.gift" />

          <WishesSection />

          <InvitedBySection :families="invitationConfig.turutMengundang" />

          <ClosingSection
            :closing="invitationConfig.closing"
            :whatsapp="invitationConfig.whatsapp"
          />
        </div>
      </main>
    </div>

    <!-- Tirai gradasi bawah lembut agar konten gulir tidak mengintip di bawah dock -->
    <div
      v-if="isInvitationOpened"
      class="pointer-events-none fixed inset-x-0 bottom-0 z-30"
      aria-hidden="true"
    >
      <div
        class="mx-auto h-24 w-full max-w-[468px] bg-gradient-to-t from-cream via-cream/75 to-transparent"
      />
    </div>

    <!-- Kontrol Mengambang: Tombol Musik + Navigasi Bawah -->
    <div
      v-if="isInvitationOpened"
      class="bottom-nav-offset pointer-events-none fixed inset-x-0 z-40 px-4"
    >
      <div class="mx-auto flex w-full max-w-[448px] flex-col items-end gap-2.5">
        <FloatingMusicButton
          :has-audio="hasAudio"
          :is-playing="isPlaying"
          :is-muted="isMuted"
          @toggle="toggleAudio"
        />

        <div class="w-full">
          <BottomNavigation
            :items="navItems"
            :active-section="activeSection"
            @navigate="scrollToSection"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { invitationConfig } from '@/config/invitation'
import { useAudioPlayer } from '@/composables/useAudioPlayer'
import { getGuestName } from '@/utils/guestName'

import IslamicPatternBg from '@/components/ornaments/IslamicPatternBg.vue'
import DamaskPatternBg from '@/components/ornaments/DamaskPatternBg.vue'
import PreloaderScreen from '@/components/preloader/PreloaderScreen.vue'
import ToastNotification from '@/components/common/ToastNotification.vue'
import FloatingMusicButton from '@/components/common/FloatingMusicButton.vue'
import BottomNavigation from '@/components/common/BottomNavigation.vue'

import CoverSection from '@/components/sections/CoverSection.vue'
import OpeningSection from '@/components/sections/OpeningSection.vue'
import AyatSection from '@/components/sections/AyatSection.vue'
import CoupleSection from '@/components/sections/CoupleSection.vue'
import CountdownSection from '@/components/sections/CountdownSection.vue'
import EventsSection from '@/components/sections/EventsSection.vue'
import LocationSection from '@/components/sections/LocationSection.vue'
import GallerySection from '@/components/sections/GallerySection.vue'
import GiftSection from '@/components/sections/GiftSection.vue'
import WishesSection from '@/components/sections/WishesSection.vue'
import InvitedBySection from '@/components/sections/InvitedBySection.vue'
import ClosingSection from '@/components/sections/ClosingSection.vue'

gsap.registerPlugin(ScrollTrigger)

const guestName = ref(getGuestName(window.location.search, window.location.hash))

function updateGuestName() {
  guestName.value = getGuestName(window.location.search, window.location.hash)
}

const { hasAudio, isPlaying, isMuted, playFromUserAction, toggleAudio } =
  useAudioPlayer(invitationConfig.audio.src)

const frameRef = ref(null)
const mainContentRef = ref(null)
const doorsOpening = ref(false)
const preloaderCompleted = ref(false)
const isInvitationOpened = ref(false)
const activeSection = ref('pembuka')

let scrollCtx = null
let sectionObserver = null

const importantImages = computed(() =>
  [
    invitationConfig.couple.coverPhoto,
    invitationConfig.groom.photo,
    invitationConfig.bride.photo,
  ].filter((src) => typeof src === 'string' && src.trim())
)

const navItems = computed(() => [
  { id: 'pembuka', label: 'Pembuka', icon: 'home' },
  { id: 'mempelai', label: 'Mempelai', icon: 'rings' },
  { id: 'acara', label: 'Acara', icon: 'calendar' },
  { id: 'lokasi', label: 'Lokasi', icon: 'map' },
  { id: 'ucapan', label: 'Ucapan', icon: 'chat' },
])

function updateScrollLock(locked) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('invitation-locked', locked)
  document.body.classList.toggle('invitation-locked', locked)
}

function handleDoorsOpening() {
  doorsOpening.value = true
}

function handlePreloaderCompleted() {
  preloaderCompleted.value = true
  // Short screens can scroll the cover while the main section stays hidden.
  updateScrollLock(false)
}

function setupScrollRevealAnimations() {
  if (!mainContentRef.value || scrollCtx) return

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  const sections = mainContentRef.value.querySelectorAll('.reveal-section')

  scrollCtx = gsap.context(() => {
    sections.forEach((section) => {
      if (prefersReduced) {
        gsap.fromTo(
          section,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.35,
            ease: 'power1.out',
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              once: true,
            },
          }
        )
      } else {
        gsap.fromTo(
          section,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true,
            },
          }
        )
      }
    })
  }, mainContentRef.value)

  ScrollTrigger.refresh()
}

function setupActiveNavObserver() {
  if (sectionObserver || typeof window === 'undefined') return

  const updateActiveByScroll = () => {
    const ids = navItems.value.map((item) => item.id)
    const anchorY = window.innerHeight * 0.35
    let current = ids[0]

    for (const id of ids) {
      const el = document.getElementById(id)
      if (!el) continue
      const rect = el.getBoundingClientRect()
      if (rect.top <= anchorY) {
        current = id
      }
    }

    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 48
    ) {
      current = ids[ids.length - 1]
    }

    activeSection.value = current
  }

  window.addEventListener('scroll', updateActiveByScroll, { passive: true })
  updateActiveByScroll()
  sectionObserver = {
    disconnect: () => {
      window.removeEventListener('scroll', updateActiveByScroll)
    },
  }
}

function scrollToSection(id) {
  const target = document.getElementById(id)
  if (!target) return

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  target.scrollIntoView({
    behavior: prefersReduced ? 'auto' : 'smooth',
    block: 'start',
  })
  activeSection.value = id
}

async function handleOpenInvitation() {
  if (!isInvitationOpened.value) {
    isInvitationOpened.value = true

    // Mulai musik latar hanya setelah klik pengguna (kebijakan autoplay peramban)
    if (hasAudio.value) {
      playFromUserAction()
    }

    await nextTick()
    setupScrollRevealAnimations()
    setupActiveNavObserver()
  }

  scrollToSection('pembuka')
}

onMounted(() => {
  updateScrollLock(true)
  window.addEventListener('hashchange', updateGuestName)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', updateGuestName)
  updateScrollLock(false)
  if (scrollCtx) {
    scrollCtx.revert()
    scrollCtx = null
  }
  if (sectionObserver) {
    sectionObserver.disconnect()
    sectionObserver = null
  }
})
</script>
