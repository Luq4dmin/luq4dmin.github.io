<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { isDark, toggleTheme } from '../composables.js'

const links = [
  { href: '#home', label: 'Home', code: '00' },
  { href: '#about', label: 'About', code: '01' },
  { href: '#skills', label: 'Skills', code: '02' },
  { href: '#experience', label: 'Exp', code: '03' },
  { href: '#education', label: 'Edu', code: '04' },
  { href: '#contact', label: 'Contact', code: '05' },
]

const scrolled = ref(false)
const open = ref(false)
const active = ref('#home')
const iconSpin = ref(false)

const headerEl = ref(null)
const toggleEl = ref(null)

let observer = null
let ticking = false

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    scrolled.value = window.scrollY > 24
    ticking = false
  })
}

function syncActiveFromScroll() {
  let current = links[0].href
  for (const l of links) {
    const el = document.getElementById(l.href.slice(1))
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = l.href
  }
  active.value = current
}

function observeSections() {
  const sections = links
    .map((l) => document.getElementById(l.href.slice(1)))
    .filter(Boolean)

  if (typeof IntersectionObserver === 'undefined' || !sections.length) {
    window.addEventListener('scroll', syncActiveFromScroll, { passive: true })
    syncActiveFromScroll()
    return
  }

  // A narrow band just below the navbar; whichever section crosses it is active.
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) active.value = `#${entry.target.id}`
      })
    },
    { rootMargin: '-35% 0px -60% 0px', threshold: 0 }
  )
  sections.forEach((s) => observer.observe(s))
  syncActiveFromScroll()
}

function switchTheme() {
  iconSpin.value = true
  setTimeout(() => (iconSpin.value = false), 500)
  toggleTheme()
}

function closeMenu() {
  open.value = false
}

function onDocumentClick(e) {
  if (!open.value || !headerEl.value) return
  const inToggle = toggleEl.value && toggleEl.value.contains(e.target)
  if (!headerEl.value.contains(e.target) && !inToggle) closeMenu()
}

function onDocumentKeydown(e) {
  if (e.key === 'Escape' && open.value) closeMenu()
}

function onResize() {
  if (window.innerWidth >= 1024 && open.value) closeMenu()
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onDocumentKeydown)
  window.addEventListener('resize', onResize)
  onScroll()
  observeSections()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('scroll', syncActiveFromScroll)
  window.removeEventListener('resize', onResize)
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onDocumentKeydown)
  observer && observer.disconnect()
})
</script>

<template>
  <header
    ref="headerEl"
    class="fixed top-0 inset-x-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-bg/75 backdrop-blur-xl border-b border-line py-3' : 'py-5'"
  >
    <nav class="max-w-6xl mx-auto px-6 flex items-center justify-between gap-4">
      <a href="#home" class="font-mono text-base font-medium tracking-tight glitch" @click="closeMenu">
        <span class="text-accent">┌─</span>
        <span class="text-gradient font-bold font-display">luq4dmin</span>
        <span class="text-accent">─┐</span>
      </a>

      <!-- desktop links -->
      <ul class="hidden lg:flex items-center gap-1 font-mono text-[13px]">
        <li v-for="l in links" :key="l.href">
          <a
            :href="l.href"
            class="relative px-3 py-2 rounded-md transition-colors duration-200 group"
            :class="active === l.href ? 'text-accent' : 'text-muted hover:text-fg'"
            :aria-current="active === l.href ? 'page' : undefined"
          >
            <span class="opacity-50 mr-1">[{{ l.code }}]</span>{{ l.label }}
            <span
              class="absolute bottom-0 left-3 right-3 h-px bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
              :class="active === l.href && 'scale-x-100'"
              aria-hidden="true"
            ></span>
          </a>
        </li>
      </ul>

      <div class="flex items-center gap-3">
        <!-- theme toggle -->
        <button
          @click="switchTheme"
          class="w-10 h-10 grid place-items-center rounded-md border border-line bg-bg-2 hover:border-accent/60 transition-colors"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <span class="theme-icon text-lg leading-none" :class="iconSpin && 'spin'" aria-hidden="true">
            {{ isDark ? '☾' : '☀' }}
          </span>
        </button>

        <a
          href="#contact"
          class="hidden md:inline-block font-mono text-[13px] px-4 py-2 rounded-md bg-gradient-to-r from-accent to-accent-2 text-white hover:shadow-lg hover:shadow-accent/30 transition-shadow"
        >
          ./hire_me
        </a>

        <!-- mobile toggle -->
        <button
          ref="toggleEl"
          type="button"
          class="lg:hidden w-10 h-10 grid place-items-center rounded-md border border-line font-mono"
          aria-label="Toggle navigation menu"
          aria-controls="mobile-menu"
          :aria-expanded="open"
          @click="open = !open"
        >
          <span aria-hidden="true">{{ open ? '×' : '≡' }}</span>
        </button>
      </div>
    </nav>

    <!-- mobile menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="open"
        id="mobile-menu"
        class="lg:hidden mx-6 mt-3 rounded-xl border border-line bg-bg-2/95 backdrop-blur-xl p-2 font-mono text-sm"
      >
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          class="block px-4 py-3 rounded-lg hover:bg-bg-3"
          :class="active === l.href ? 'text-accent' : 'text-muted'"
          :aria-current="active === l.href ? 'page' : undefined"
          @click="closeMenu"
        >
          <span class="opacity-50 mr-2">[{{ l.code }}]</span>{{ l.label }}
        </a>
      </div>
    </transition>
  </header>
</template>
