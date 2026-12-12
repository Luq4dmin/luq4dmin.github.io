<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { profile, stats } from '../data.js'
import { useScramble, prefersReducedMotion } from '../composables.js'

const reducedMotion = prefersReducedMotion()

const nameRef = ref('Muhammad Luqman')
const { scrambleTo, stop } = useScramble(nameRef)

const displayed = ref(reducedMotion ? profile.roles[0] : '')
const roleIndex = ref(0)
const deleting = ref(false)
let timer = null

function typeLoop() {
  const word = profile.roles[roleIndex.value]
  displayed.value = deleting.value
    ? word.slice(0, displayed.value.length - 1)
    : word.slice(0, displayed.value.length + 1)

  let delay = deleting.value ? 55 : 110
  if (!deleting.value && displayed.value === word) {
    delay = 1800
    deleting.value = true
  } else if (deleting.value && displayed.value === '') {
    deleting.value = false
    roleIndex.value = (roleIndex.value + 1) % profile.roles.length
    delay = 350
  }
  timer = setTimeout(typeLoop, delay)
}

onMounted(() => {
  if (reducedMotion) return
  setTimeout(() => scrambleTo('Muhammad Luqman'), 400)
  typeLoop()
})

onUnmounted(() => {
  clearTimeout(timer)
  stop()
})

// fake terminal output
const termLines = [
  { cmd: 'whoami', out: 'resource_officer | developer | designer' },
  { cmd: 'cat location.txt', out: 'Alor Setar, Kedah, MY' },
  { cmd: 'ls skills/', out: 'java  c++  php  js  firebase  figma  adobe' },
  { cmd: 'git status', out: 'On branch career — nothing to commit, growing…' },
]
</script>

<template>
  <section id="home" class="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16">
    <div class="absolute inset-0 bg-grid"></div>
    <div class="blob w-[480px] h-[480px] bg-accent/40 -top-40 -left-32"></div>
    <div class="blob w-[420px] h-[420px] bg-accent-2/40 top-1/3 -right-32"></div>
    <div class="blob w-[300px] h-[300px] bg-accent-3/25 bottom-0 left-1/3"></div>

    <div class="relative max-w-6xl mx-auto px-6 w-full">
      <div class="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        <!-- left: identity -->
        <div>
          <p class="font-mono text-accent text-sm mb-4 tracking-widest" v-reveal>
            // welcome_to_my_terminal
          </p>

          <h1 class="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.06] glitch" v-reveal="{ delay: 80 }">
            <span v-if="reducedMotion">{{ nameRef }}</span>
            <span v-else v-html="nameRef"></span>
          </h1>

          <p class="mt-6 text-lg sm:text-xl text-muted font-mono h-8" v-reveal="{ delay: 160 }">
            <span class="text-accent">$</span> {{ displayed }}<span class="cursor-blink text-accent">▍</span>
          </p>

          <p class="mt-5 max-w-lg text-muted leading-relaxed" v-reveal="{ delay: 240 }">
            {{ profile.tagline }} Currently digitizing public-sector workflows at
            <span class="text-fg font-medium">Jabatan Hal Ehwal Agama Islam Negeri Kedah</span>.
          </p>

          <div class="mt-9 flex flex-wrap gap-4" v-reveal="{ delay: 320 }">
            <a
              href="#experience"
              class="font-mono text-sm px-7 py-3.5 rounded-md bg-gradient-to-r from-accent to-accent-2 text-white font-semibold hover:shadow-lg hover:shadow-accent/30 hover:-translate-y-0.5 transition-all"
            >
              ls ./experience/
            </a>
            <a
              href="#contact"
              class="font-mono text-sm px-7 py-3.5 rounded-md border border-line bg-bg-2 hover:border-accent/60 transition-all"
            >
              ping me
            </a>
          </div>

          <!-- stats -->
          <div class="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6" v-reveal="{ delay: 400 }">
            <div v-for="s in stats" :key="s.label" class="border-l-2 border-accent/40 pl-3">
              <p class="font-display font-bold text-2xl sm:text-3xl text-gradient">{{ s.value }}</p>
              <p class="text-xs text-muted mt-1 tracking-wide">{{ s.label }}</p>
            </div>
          </div>
        </div>

        <!-- right: terminal + avatar -->
        <div class="hidden lg:block" v-reveal="{ delay: 200 }">
          <!-- avatar -->
          <div class="flex justify-center mb-8">
            <div class="relative animate-float">
              <div class="absolute inset-0 rounded-full bg-gradient-to-tr from-accent via-accent-2 to-accent-3 blur-2xl opacity-40"></div>
              <div class="relative w-56 h-56 rounded-full p-1 bg-gradient-to-tr from-accent via-accent-2 to-accent-3">
                <img
                  :src="profile.avatar"
                  alt="Muhammad Luqman"
                  width="224"
                  height="224"
                  decoding="async"
                  class="w-full h-full rounded-full object-cover border-4 border-bg"
                />
              </div>
              <span class="absolute top-2 right-6 flex h-3 w-3" aria-hidden="true">
                <span class="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400"></span>
                <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
              </span>
            </div>
          </div>

          <!-- terminal window -->
          <div class="rounded-xl border border-line bg-bg-2/90 backdrop-blur shadow-2xl overflow-hidden">
            <div class="flex items-center gap-2 px-4 py-3 border-b border-line bg-bg-3/60">
              <span class="w-3 h-3 rounded-full bg-red-400/80"></span>
              <span class="w-3 h-3 rounded-full bg-yellow-400/80"></span>
              <span class="w-3 h-3 rounded-full bg-emerald-400/80"></span>
              <span class="ml-3 font-mono text-xs text-muted">luq4dmin@github:~</span>
            </div>
            <div class="p-5 font-mono text-[13px] leading-7">
              <template v-for="(t, i) in termLines" :key="i">
                <p><span class="text-accent">$</span> {{ t.cmd }}</p>
                <p class="text-muted">{{ t.out }}</p>
              </template>
              <p><span class="text-accent">$</span> <span class="cursor-blink">▍</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <a
      href="#about"
      class="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs text-muted hover:text-accent transition-colors animate-bounce"
      aria-label="Scroll down"
      >[ scroll ]</a
    >
  </section>
</template>
