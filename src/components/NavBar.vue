<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

const scrolled = ref(false)
const open = ref(false)
const active = ref('#home')

function onScroll() {
  scrolled.value = window.scrollY > 24
  // highlight active section
  let current = '#home'
  for (const l of links) {
    const el = document.querySelector(l.href)
    if (el && el.getBoundingClientRect().top <= 120) current = l.href
  }
  active.value = current
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="fixed top-0 inset-x-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-ink/80 backdrop-blur-xl border-b border-line py-3' : 'py-5'"
  >
    <nav class="max-w-6xl mx-auto px-6 flex items-center justify-between">
      <a href="#home" class="font-display font-bold text-lg tracking-tight group">
        <span class="text-accent font-mono">&lt;</span>
        <span class="text-gradient font-bold">luq4dmin</span>
        <span class="text-accent font-mono">/&gt;</span>
      </a>

      <!-- desktop -->
      <ul class="hidden md:flex items-center gap-1 text-sm">
        <li v-for="l in links" :key="l.href">
          <a
            :href="l.href"
            class="px-4 py-2 rounded-full transition-colors duration-200"
            :class="active === l.href ? 'text-accent bg-ink-3' : 'text-mist hover:text-snow'"
            >{{ l.label }}</a
          >
        </li>
      </ul>

      <a
        href="#contact"
        class="hidden md:inline-block text-sm font-medium px-5 py-2 rounded-full bg-gradient-to-r from-accent to-accent-2 text-ink hover:opacity-90 transition-opacity"
        >Hire me</a
      >

      <!-- mobile toggle -->
      <button
        class="md:hidden w-10 h-10 grid place-items-center rounded-lg border border-line"
        aria-label="Menu"
        @click="open = !open"
      >
        <span class="text-xl leading-none">{{ open ? '×' : '☰' }}</span>
      </button>
    </nav>

    <!-- mobile menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="open" class="md:hidden mx-6 mt-3 rounded-2xl border border-line bg-ink-2/95 backdrop-blur-xl p-2">
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          class="block px-4 py-3 rounded-xl text-sm hover:bg-ink-3"
          :class="active === l.href ? 'text-accent' : 'text-mist'"
          @click="open = false"
          >{{ l.label }}</a
        >
      </div>
    </transition>
  </header>
</template>
