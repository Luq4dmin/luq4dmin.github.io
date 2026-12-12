<script setup>
import { profile } from '../data.js'

const channels = [
  { icon: '✉️', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: '📱', label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
  { icon: '🐙', label: 'GitHub', value: '@Luq4dmin', href: profile.github },
  { icon: '📄', label: 'Resume', value: 'View full CV', href: 'https://luq4dmin.github.io' },
]
</script>

<template>
  <section id="contact" class="relative py-28 overflow-hidden">
    <div class="blob w-[400px] h-[400px] bg-accent-2/30 -bottom-32 -right-24"></div>
    <div class="blob w-[320px] h-[320px] bg-accent/25 top-10 -left-24"></div>

    <div class="relative max-w-4xl mx-auto px-6 text-center">
      <p class="font-mono text-accent text-sm mb-2 tracking-widest" v-reveal>05.</p>
      <h2 class="font-display font-bold text-4xl sm:text-5xl" v-reveal="{ delay: 60 }">
        Let's build something <span class="text-gradient">together</span>
      </h2>
      <p class="text-mist mt-5 max-w-xl mx-auto" v-reveal="{ delay: 120 }">
        Got a project, a problem to solve, or just want to say hi? My inbox is always open.
      </p>

      <div class="mt-12 grid sm:grid-cols-2 gap-4 text-left" v-reveal="{ delay: 200 }">
        <a
          v-for="c in channels"
          :key="c.label"
          :href="c.href"
          target="_blank"
          rel="noopener"
          class="card-shine group flex items-center gap-4 rounded-2xl border border-line bg-ink-2 p-5 hover:border-accent/50 hover:-translate-y-1 transition-all"
        >
          <span class="text-2xl">{{ c.icon }}</span>
          <span>
            <span class="block text-xs uppercase tracking-widest text-mist">{{ c.label }}</span>
            <span class="block font-medium group-hover:text-accent transition-colors">{{ c.value }}</span>
          </span>
        </a>
      </div>
    </div>
  </section>

  <footer class="border-t border-line py-8">
    <div class="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-mist">
      <p class="font-mono text-xs">
        <span class="text-accent">&lt;/&gt;</span> Built with Vue 3 + Tailwind CSS
      </p>
      <p>© {{ new Date().getFullYear() }} {{ profile.fullName }}</p>
      <a href="#home" class="hover:text-accent transition-colors">Back to top ↑</a>
    </div>
  </footer>
</template>
