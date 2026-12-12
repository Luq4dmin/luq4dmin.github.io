<script setup>
import { ref } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { skills } from '../data.js'

const filter = ref('all')
const tags = ['all', ...new Set(skills.map((s) => s.tag))]
const shown = () => filter.value === 'all' ? skills : skills.filter((s) => s.tag === filter.value)
</script>

<template>
  <section id="skills" class="relative py-28 bg-ink-2/40">
    <!-- marquee -->
    <div class="overflow-hidden border-y border-line py-4 mb-20 select-none" aria-hidden="true">
      <div class="flex whitespace-nowrap animate-marquee gap-10 w-max">
        <span v-for="i in 2" :key="i" class="flex gap-10 items-center">
          <span v-for="s in skills" :key="s.name + i" class="font-display text-xl text-mist/60">
            {{ s.name }} <span class="text-accent mx-3">✦</span>
          </span>
        </span>
      </div>
    </div>

    <div class="max-w-6xl mx-auto px-6">
      <SectionHeading index="02." title="Skills & toolbelt" subtitle="From backend logic to pixel-perfect design — here's what I bring to the table." />

      <!-- filters -->
      <div class="flex flex-wrap gap-2 mb-10" v-reveal>
        <button
          v-for="t in tags"
          :key="t"
          class="px-4 py-1.5 rounded-full text-sm border transition-all capitalize"
          :class="filter === t
            ? 'border-accent bg-accent/10 text-accent'
            : 'border-line text-mist hover:border-accent/50 hover:text-snow'"
          @click="filter = t"
        >
          {{ t }}
        </button>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="(s, i) in shown()"
          :key="s.name"
          class="card-shine rounded-2xl border border-line bg-ink-2 p-6 hover:border-accent/40 hover:-translate-y-1 transition-all duration-300"
          v-reveal="{ delay: (i % 3) * 80 }"
        >
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-display font-semibold">{{ s.name }}</h3>
            <span class="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-ink-3 text-accent">
              {{ s.tag }}
            </span>
          </div>
          <div class="h-1.5 rounded-full bg-ink-3 overflow-hidden">
            <div
              class="h-full rounded-full bg-gradient-to-r from-accent via-accent-2 to-accent-3"
              :style="{ width: s.level + '%' }"
            ></div>
          </div>
          <p class="text-right text-xs text-mist font-mono mt-2">{{ s.level }}%</p>
        </div>
      </div>
    </div>
  </section>
</template>
