<script setup>
import SectionHeading from './SectionHeading.vue'
import { profile, languages } from '../data.js'

const facts = [
  { icon: '💼', label: 'role', value: 'Resource Officer' },
  { icon: '🏛️', label: 'org', value: 'JHEAIN Kedah' },
  { icon: '🎓', label: 'studying', value: 'CS (Hons.), UiTM' },
  { icon: '📍', label: 'base', value: 'Alor Setar, Kedah' },
]
</script>

<template>
  <section id="about" class="relative py-28">
    <div class="max-w-6xl mx-auto px-6">
      <SectionHeading index="01" title="About me" />

      <div class="grid md:grid-cols-2 gap-12 items-start">
        <div v-reveal>
          <!-- code-comment style bio -->
          <div class="font-mono text-[13px] text-muted mb-6">
            <span class="text-accent-2">/**</span>
            <span class="text-accent-2"> {{ profile.bio }}</span>
            <span class="text-accent-2"> */</span>
          </div>

          <p class="text-muted leading-relaxed">
            Outside the office you'll find me shipping freelance apps, pushing pixels as a
            designer, or untangling Windows mysteries for anyone who'll listen. I believe good
            software should feel effortless — and good service should feel human.
          </p>

          <div class="mt-8 grid grid-cols-2 gap-4">
            <div
              v-for="f in facts"
              :key="f.label"
              class="corner-frame card-shine rounded-lg border border-line bg-bg-2 p-4"
            >
              <p class="text-2xl" aria-hidden="true">{{ f.icon }}</p>
              <p class="font-mono text-xs text-muted mt-2">&gt; {{ f.label }}:</p>
              <p class="font-medium text-sm mt-0.5">{{ f.value }}</p>
            </div>
          </div>
        </div>

        <!-- languages panel -->
        <div class="rounded-xl border border-line bg-bg-2 overflow-hidden" v-reveal="{ delay: 120 }">
          <div class="px-6 py-4 border-b border-line bg-bg-3/50 flex items-center justify-between">
            <h3 class="font-mono text-sm text-muted">~/languages.json</h3>
            <span class="font-mono text-xs text-accent">{{ languages.length }} entries</span>
          </div>
          <div class="p-6">
            <div v-for="lang in languages" :key="lang.name" class="mb-6 last:mb-0">
              <div class="flex justify-between text-sm mb-2 font-mono">
                <span class="font-medium">"{{ lang.name }}"</span>
                <span class="text-muted text-xs">// {{ lang.level }}</span>
              </div>
              <div
                class="h-1.5 rounded-full bg-bg-3 overflow-hidden"
                role="progressbar"
                :aria-label="`${lang.name} proficiency`"
                :aria-valuenow="lang.pct"
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <div
                  class="h-full rounded-full bg-gradient-to-r from-accent to-accent-2 transition-all duration-1000"
                  :style="{ width: lang.pct + '%' }"
                ></div>
              </div>
            </div>

            <div class="mt-8 pt-6 border-t border-line flex items-center gap-3">
              <span class="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span class="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400"></span>
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
              </span>
              <p class="font-mono text-xs text-muted">status: open_to_collaborations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
