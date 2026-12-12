<script setup>
defineProps({
  index: String,
  title: String,
  subtitle: String,
})
</script>

<template>
  <div class="mb-14" v-reveal>
    <p class="font-mono text-accent text-sm mb-2 tracking-widest">{{ index }}</p>
    <h2 class="font-display font-bold text-3xl sm:text-4xl">{{ title }}</h2>
    <p v-if="subtitle" class="text-mist mt-3 max-w-xl">{{ subtitle }}</p>
    <div class="mt-4 h-px w-24 bg-gradient-to-r from-accent to-accent-2"></div>
  </div>
</template>
