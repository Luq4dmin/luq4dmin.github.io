<script setup>
import SectionHeading from './SectionHeading.vue'
import { education } from '../data.js'
</script>

<template>
  <section id="education" class="relative py-28 bg-bg-2/50 border-y border-line">
    <div class="max-w-6xl mx-auto px-6">
      <SectionHeading index="04" title="Education" subtitle="A decade of formal learning across Perlis and Selangor." />

      <div class="grid md:grid-cols-3 gap-5">
        <div
          v-for="(e, i) in education"
          :key="e.degree"
          class="corner-frame card-shine group rounded-xl border border-line bg-bg-2 p-8 hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
          v-reveal="{ delay: i * 100 }"
        >
          <div class="flex items-center justify-between font-mono text-xs">
            <span class="text-accent-2 tracking-widest">{{ e.period }}</span>
            <span class="text-muted">🎓</span>
          </div>
          <h3 class="font-display font-semibold text-lg mt-4 leading-snug group-hover:text-accent transition-colors">
            {{ e.degree }}
          </h3>
          <p class="font-mono text-xs text-muted mt-1">{{ e.school }}</p>
          <p class="text-sm text-fg/70 mt-4 leading-relaxed">{{ e.detail }}</p>
          <div class="mt-auto pt-6">
            <div class="h-px bg-gradient-to-r from-accent/50 to-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
