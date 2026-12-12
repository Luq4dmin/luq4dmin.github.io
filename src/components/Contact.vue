<script setup>
import { profile } from '../data.js'

const channels = [
  { icon: '✉️', label: 'email', value: profile.email, href: `mailto:${profile.email}`, external: false },
  { icon: '📱', label: 'phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^\d+]/g, '')}`, external: false },
  { icon: '🐙', label: 'github', value: '@Luq4dmin', href: profile.github, external: true },
  {
    icon: '📍',
    label: 'location',
    value: profile.location,
    href: 'https://www.google.com/maps/search/?api=1&query=Alor+Setar%2C+Kedah%2C+Malaysia',
    external: true,
  },
]
</script>

<template>
  <section id="contact" class="relative py-28 overflow-hidden">
    <div class="blob w-[400px] h-[400px] bg-accent-2/30 -bottom-32 -right-24"></div>
    <div class="blob w-[320px] h-[320px] bg-accent/25 top-10 -left-24"></div>

    <div class="relative max-w-4xl mx-auto px-6 text-center">
      <p class="font-mono text-accent text-sm mb-2 tracking-widest" v-reveal>// 05</p>
      <h2 class="font-display font-bold text-4xl sm:text-5xl" v-reveal="{ delay: 60 }">
        Let's <span class="font-mono text-accent">$</span> build something
        <span class="text-gradient">together</span>
      </h2>
      <p class="text-muted mt-5 max-w-xl mx-auto" v-reveal="{ delay: 120 }">
        Got a project, a problem to solve, or just want to say hi? My inbox is always open.
      </p>

      <div class="mt-12 grid sm:grid-cols-2 gap-4 text-left font-mono text-sm" v-reveal="{ delay: 200 }">
        <a
          v-for="c in channels"
          :key="c.label"
          :href="c.href"
          :target="c.external ? '_blank' : undefined"
          :rel="c.external ? 'noopener noreferrer' : undefined"
          class="corner-frame card-shine group flex items-center gap-4 rounded-lg border border-line bg-bg-2 p-5 hover:-translate-y-1 transition-all"
        >
          <span class="text-2xl" aria-hidden="true">{{ c.icon }}</span>
          <span class="min-w-0">
            <span class="block text-xs text-muted">&gt; {{ c.label }}:</span>
            <span class="block font-medium group-hover:text-accent transition-colors break-all">{{ c.value }}</span>
          </span>
        </a>
      </div>
    </div>
  </section>

  <footer class="border-t border-line py-8">
    <div class="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-muted">
      <p>
        <span class="text-accent">&lt;/&gt;</span> vue3 · tailwind4 · bun — designed &amp; built by luq4dmin
      </p>
      <p>© {{ new Date().getFullYear() }} {{ profile.fullName }}</p>
      <a href="#home" class="hover:text-accent transition-colors">cd ~ ↑</a>
    </div>
  </footer>
</template>
