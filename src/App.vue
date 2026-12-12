<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import NavBar from './components/NavBar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Experience from './components/Experience.vue'
import Education from './components/Education.vue'
import Contact from './components/Contact.vue'
import { prefersReducedMotion } from './composables.js'

const bootLines = [
  '> initializing portfolio.exe',
  '> loading modules: vue3, tailwind, creative',
  '> verifying identity: luq4dmin',
  '> access granted',
]

// The boot screen is decorative: skip it entirely for reduced-motion users.
const booting = ref(!prefersReducedMotion())
const visibleLines = ref([])
let timers = []

const sleep = (ms) =>
  new Promise((resolve) => timers.push(setTimeout(resolve, ms)))

function unlockScroll() {
  document.body.style.overflow = ''
}

function finishBoot() {
  booting.value = false
  unlockScroll()
}

function skipBoot() {
  if (booting.value) finishBoot()
}

function onKeydown(e) {
  if (!booting.value) return
  if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    skipBoot()
  }
}

onMounted(async () => {
  document.addEventListener('keydown', onKeydown)
  if (!booting.value) return
  document.body.style.overflow = 'hidden'

  for (const line of bootLines) {
    if (!booting.value) return
    await sleep(280)
    if (!booting.value) return
    visibleLines.value = [...visibleLines.value, line]
  }
  await sleep(450)
  if (booting.value) finishBoot()
})

onUnmounted(() => {
  timers.forEach(clearTimeout)
  document.removeEventListener('keydown', onKeydown)
  unlockScroll()
})
</script>

<template>
  <!-- boot screen -->
  <Transition
    enter-active-class="transition-opacity duration-700"
    leave-active-class="transition-opacity duration-500"
    leave-to-class="opacity-0"
  >
    <div
      v-if="booting"
      class="fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center cursor-pointer"
      role="presentation"
      @click="skipBoot"
    >
      <div class="font-mono text-sm space-y-2 px-6 w-full max-w-md">
        <p v-for="(line, i) in visibleLines" :key="i" :class="i === bootLines.length - 1 ? 'text-accent' : 'text-muted'">
          {{ line }}
        </p>
        <span class="cursor-blink text-accent">▍</span>
      </div>
      <p class="mt-10 font-mono text-[11px] text-muted/70">[ click or press esc to skip ]</p>
    </div>
  </Transition>

  <div class="scanlines">
    <NavBar />
    <main class="relative z-[2]">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Contact />
    </main>
  </div>
</template>
