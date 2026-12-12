<script setup>
import SectionHeading from './SectionHeading.vue'
import { profile, languages } from '../data.js'

const facts = [
  { icon: '💼', label: 'Role', value: 'Resource Officer' },
  { icon: '🏛️', label: 'Organisation', value: 'JHEAIN Kedah' },
  { icon: '🎓', label: 'Studying', value: 'CS (Hons.), UiTM' },
  { icon: '🌐', label: 'Languages', value: 'MS · EN · AR' },
]
</script>

<template>
  <section id="about" class="relative py-28">
    <div class="max-w-6xl mx-auto px-6">
      <SectionHeading index="01." title="About me" />

      <div class="grid md:grid-cols-2 gap-12 items-start">
        <div v-reveal>
          <p class="text-lg leading-relaxed text-snow/90">{{ profile.bio }}</p>
          <p class="mt-4 text-mist leading-relaxed">
            Outside the office you'll find me shipping freelance apps, pushing pixels as a
            designer, or untangling Windows mysteries for anyone who'll listen. I believe good
            software should feel effortless — and good service should feel human.
          </p>

          <div class="mt-8 grid grid-cols-2 gap-4">
            <div
              v-for="f in facts"
              :key="f.label"
              class="card-shine rounded-2xl border border-line bg-ink-2 p-4"
            >
              <p class="text-2xl">{{ f.icon }}</p>
              <p class="text-xs text-mist mt-2 uppercase tracking-wider">{{ f.label }}</p>
              <p class="font-medium text-sm mt-0.5">{{ f.value }}</p>
            </div>
          </div>
        </div>

        <!-- languages -->
        <div class="rounded-3xl border border-line bg-ink-2 p-8" v-reveal="{ delay: 120 }">
          <h3 class="font-display font-semibold text-xl mb-6">Languages</h3>
          <div v-for="lang in languages" :key="lang.name" class="mb-6 last:mb-0">
            <div class="flex justify-between text-sm mb-2">
              <span class="font-medium">{{ lang.name }}</span>
              <span class="text-mist font-mono text-xs">{{ lang.level }}</span>
            </div>
            <div class="h-2 rounded-full bg-ink-3 overflow-hidden">
              <div
                class="h-full rounded-full bg-gradient-to-r from-accent to-accent-2 transition-all duration-1000"
                :style="{ width: lang.pct + '%' }"
              ></div>
            </div>
          </div>

          <div class="mt-8 pt-6 border-t border-line flex items-center gap-3">
            <span class="relative flex h-2.5 w-2.5">
              <span class="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
            </span>
            <p class="text-sm text-mist">Open to collaborations & side projects</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
