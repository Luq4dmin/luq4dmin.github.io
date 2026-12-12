<script setup>
defineProps({
  index: String,
  title: String,
  subtitle: String,
})
</script>

<template>
  <div class="mb-14" v-reveal>
    <p class="font-mono text-accent text-sm mb-2 tracking-widest">// {{ index }}</p>
    <h2 class="font-display font-bold text-3xl sm:text-4xl flex items-center gap-3">
      {{ title }}
      <span class="h-px flex-1 bg-gradient-to-r from-accent/50 via-line to-transparent"></span>
    </h2>
    <p v-if="subtitle" class="text-muted mt-3 max-w-xl">{{ subtitle }}</p>
  </div>
</template>
