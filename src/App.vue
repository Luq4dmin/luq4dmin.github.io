<script setup>
import { ref, onMounted } from 'vue'
import NavBar from './components/NavBar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Experience from './components/Experience.vue'
import Education from './components/Education.vue'
import Contact from './components/Contact.vue'
import SectionHeading from './components/SectionHeading.vue'
import { vReveal } from './composables.js'

const booting = ref(true)
const bootLines = [
  '> initializing portfolio.exe',
  '> loading modules: vue3, tailwind, creative',
  '> verifying identity: luq4dmin',
  '> access granted',
]
const visibleLines = ref([])

onMounted(async () => {
  for (const line of bootLines) {
    await new Promise((r) => setTimeout(r, 280))
    visibleLines.value = [...visibleLines.value, line]
  }
  await new Promise((r) => setTimeout(r, 450))
  booting.value = false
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
      class="fixed inset-0 z-[100] bg-bg flex items-center justify-center"
    >
      <div class="font-mono text-sm space-y-2 px-6 w-full max-w-md">
        <p v-for="(line, i) in visibleLines" :key="i" :class="i === bootLines.length - 1 ? 'text-accent' : 'text-muted'">
          {{ line }}
        </p>
        <span class="cursor-blink text-accent">▍</span>
      </div>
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
