<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { profile, stats } from '../data.js'

const displayed = ref('')
const roleIndex = ref(0)
const deleting = ref(false)
let timer = null

function typeLoop() {
  const word = profile.roles[roleIndex.value]
  displayed.value = deleting.value ? word.slice(0, displayed.value.length - 1) : word.slice(0, displayed.value.length + 1)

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

onMounted(typeLoop)
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <section id="home" class="relative min-h-screen flex items-center overflow-hidden pt-24">
    <!-- backdrop -->
    <div class="absolute inset-0 bg-grid"></div>
    <div class="blob w-[480px] h-[480px] bg-accent/40 -top-40 -left-32"></div>
    <div class="blob w-[420px] h-[420px] bg-accent-2/40 top-1/3 -right-32"></div>
    <div class="blob w-[300px] h-[300px] bg-accent-3/25 bottom-0 left-1/3"></div>

    <div class="relative max-w-6xl mx-auto px-6 w-full">
      <div class="grid md:grid-cols-[1.2fr_0.8fr] gap-14 items-center">
        <div>
          <p class="font-mono text-accent text-sm mb-4 tracking-widest" v-reveal>
            &gt; hello_world, I'm
          </p>
          <h1 class="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05]" v-reveal="{ delay: 80 }">
            {{ profile.name.split(' ')[0] }}<br />
            <span class="text-gradient">{{ profile.name.split(' ').slice(1).join(' ') }}</span>
          </h1>

          <p class="mt-6 text-xl text-mist h-8 font-mono" v-reveal="{ delay: 160 }">
            <span class="text-snow">&gt;</span> {{ displayed }}<span class="cursor-blink text-accent">▍</span>
          </p>

          <p class="mt-5 max-w-lg text-mist leading-relaxed" v-reveal="{ delay: 240 }">
            {{ profile.tagline }} Based in {{ profile.location }}.
          </p>

          <div class="mt-9 flex flex-wrap gap-4" v-reveal="{ delay: 320 }">
            <a
              href="#experience"
              class="px-7 py-3.5 rounded-full bg-gradient-to-r from-accent to-accent-2 text-ink font-semibold hover:shadow-lg hover:shadow-accent/25 hover:-translate-y-0.5 transition-all"
            >
              View my work
            </a>
            <a
              href="#contact"
              class="px-7 py-3.5 rounded-full border border-line font-medium hover:border-accent/60 hover:bg-ink-3 transition-all"
            >
              Get in touch
            </a>
          </div>

          <!-- stats -->
          <div class="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6" v-reveal="{ delay: 400 }">
            <div v-for="s in stats" :key="s.label">
              <p class="font-display font-bold text-3xl text-gradient">{{ s.value }}</p>
              <p class="text-xs text-mist mt-1 tracking-wide">{{ s.label }}</p>
            </div>
          </div>
        </div>

        <!-- avatar card -->
        <div class="hidden md:flex justify-center" v-reveal="{ delay: 200 }">
          <div class="relative animate-float">
            <div class="absolute inset-0 rounded-full bg-gradient-to-tr from-accent via-accent-2 to-accent-3 blur-2xl opacity-40"></div>
            <div class="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full p-1.5 bg-gradient-to-tr from-accent via-accent-2 to-accent-3">
              <img
                :src="profile.avatar"
                alt="Muhammad Luqman"
                class="w-full h-full rounded-full object-cover border-4 border-ink"
              />
            </div>
            <span class="absolute -top-1 right-8 flex h-3 w-3">
              <span class="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
            </span>
            <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-ink-2/90 backdrop-blur px-5 py-2 text-xs font-mono text-mist">
              📍 {{ profile.location }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <a
      href="#about"
      class="absolute bottom-8 left-1/2 -translate-x-1/2 text-mist hover:text-accent transition-colors text-2xl animate-bounce"
      aria-label="Scroll down"
      >↓</a
    >
  </section>
</template>
