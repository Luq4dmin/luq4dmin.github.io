<script setup>
import SectionHeading from './SectionHeading.vue'
import { experience } from '../data.js'
</script>

<template>
  <section id="experience" class="relative py-28">
    <div class="max-w-4xl mx-auto px-6">
      <SectionHeading index="03." title="Experience" subtitle="The road so far — public service, freelancing, and print floors." />

      <div class="relative pl-8 sm:pl-12">
        <div class="timeline-line absolute left-2 sm:left-4 top-0 bottom-0 w-px"></div>

        <div
          v-for="(job, i) in experience"
          :key="job.role"
          class="relative mb-12 last:mb-0"
          v-reveal="{ delay: i * 100 }"
        >
          <!-- node -->
          <span
            class="absolute -left-8 sm:-left-12 top-1.5 w-4 h-4 rounded-full border-2 bg-ink"
            :class="job.current ? 'border-accent shadow-[0_0_16px_rgba(34,211,238,0.6)]' : 'border-accent-2'"
          ></span>

          <div class="card-shine rounded-2xl border border-line bg-ink-2 p-7 hover:border-accent/40 transition-colors">
            <div class="flex flex-wrap items-center gap-3 mb-1">
              <h3 class="font-display font-semibold text-xl">{{ job.role }}</h3>
              <span
                v-if="job.current"
                class="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-emerald-400/10 text-emerald-400 border border-emerald-400/30"
              >
                ● Active
              </span>
            </div>
            <p class="text-mist text-sm mb-5">{{ job.org }} · {{ job.period }}</p>
            <ul class="space-y-2.5">
              <li v-for="p in job.points" :key="p" class="flex gap-3 text-sm text-snow/85 leading-relaxed">
                <span class="text-accent mt-0.5 shrink-0">▹</span>{{ p }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
