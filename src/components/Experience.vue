<script setup>
import SectionHeading from './SectionHeading.vue'
import { experience } from '../data.js'
</script>

<template>
  <section id="experience" class="relative py-28">
    <div class="max-w-4xl mx-auto px-6">
      <SectionHeading index="03" title="Experience" subtitle="The road so far — public service, freelancing, and print floors." />

      <div class="relative">
        <!-- rail sits at the marker centre: 8px on mobile, 16px from sm up -->
        <div class="timeline-line absolute left-[7.5px] sm:left-[15.5px] top-0 bottom-0 w-px" aria-hidden="true"></div>

        <div
          v-for="(job, i) in experience"
          :key="job.role"
          class="relative mb-12 pl-8 last:mb-0 sm:pl-12"
          v-reveal="{ delay: i * 100 }"
        >
          <span
            class="absolute left-2 sm:left-4 top-[35px] w-4 h-4 -translate-x-1/2 rounded-full border-2 bg-bg"
            :class="job.current ? 'border-accent shadow-[0_0_16px_rgba(34,211,238,0.6)]' : 'border-accent-2'"
            aria-hidden="true"
          ></span>

          <div class="corner-frame card-shine rounded-lg border border-line bg-bg-2 p-7">
            <div class="flex flex-wrap items-center gap-3 mb-1">
              <h3 class="font-display font-semibold text-xl">
                <span class="text-accent font-mono mr-2">&gt;</span>{{ job.role }}
              </h3>
              <span
                v-if="job.current"
                class="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-emerald-400/10 text-emerald-500 dark:text-emerald-400 border border-emerald-400/30"
              >
                ● active
              </span>
            </div>
            <p class="font-mono text-xs text-muted mb-5">
              {{ job.org }} <span class="text-accent mx-1">::</span> {{ job.period }}
            </p>
            <ul class="space-y-2.5">
              <li v-for="p in job.points" :key="p" class="flex gap-3 text-sm text-fg/85 leading-relaxed">
                <span class="text-accent mt-0.5 shrink-0 font-mono" aria-hidden="true">▹</span>{{ p }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
