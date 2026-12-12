<script setup>
import { ref, computed } from 'vue'
import SectionHeading from './SectionHeading.vue'
import { skills } from '../data.js'

const filter = ref('all')
const tags = ['all', ...new Set(skills.map((s) => s.tag))]
const shown = computed(() =>
  filter.value === 'all' ? skills : skills.filter((s) => s.tag === filter.value)
)
</script>

<template>
  <section id="skills" class="relative py-28 bg-bg-2/50 border-y border-line">
    <!-- marquee -->
    <div class="overflow-hidden border-b border-line py-4 mb-20 select-none" aria-hidden="true">
      <!-- two identical groups; each group carries its own trailing gap so
           translateX(-50%) loops seamlessly instead of jumping -->
      <div class="flex whitespace-nowrap animate-marquee w-max font-mono">
        <div v-for="i in 2" :key="i" class="flex gap-10 pr-10 items-center">
          <span v-for="s in skills" :key="s.name + i" class="text-sm text-muted/70">
            {{ s.name }} <span class="text-accent mx-3">▪</span>
          </span>
        </div>
      </div>
    </div>

    <div class="max-w-6xl mx-auto px-6">
      <SectionHeading index="02" title="Skills & toolbelt" subtitle="From backend logic to pixel-perfect design — here's what I bring to the table." />

      <!-- filters as CLI flags -->
      <div class="flex flex-wrap gap-2 mb-10 font-mono text-[13px]" v-reveal>
        <button
          v-for="t in tags"
          :key="t"
          type="button"
          class="px-4 py-1.5 rounded-md border transition-all"
          :class="filter === t
            ? 'border-accent bg-accent/10 text-accent'
            : 'border-line text-muted hover:border-accent/50 hover:text-fg'"
          :aria-pressed="filter === t"
          @click="filter = t"
        >
          --{{ t }}
        </button>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="(s, i) in shown"
          :key="s.name"
          class="corner-frame card-shine rounded-lg border border-line bg-bg-2 p-6 hover:-translate-y-1 transition-all duration-300"
          v-reveal="{ delay: (i % 3) * 80 }"
        >
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-display font-semibold">
              <span class="text-accent mr-1">&gt;</span>{{ s.name }}
            </h3>
            <span class="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-bg-3 text-accent">
              {{ s.tag }}
            </span>
          </div>

          <!-- level as segment blocks -->
          <div class="flex gap-1">
            <span
              v-for="seg in 10"
              :key="seg"
              class="h-2 flex-1 rounded-sm transition-colors duration-500"
              :class="seg <= Math.round(s.level / 10)
                ? 'bg-gradient-to-r from-accent to-accent-2'
                : 'bg-bg-3'"
            ></span>
          </div>
          <div class="flex justify-between mt-2 font-mono text-[11px] text-muted">
            <span>proficiency</span>
            <span class="text-accent">{{ s.level }}%</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
