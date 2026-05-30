<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  tag?: string
}>()
</script>

<template>
  <div class="mb-8">
    <span
      v-if="tag"
      class="mb-2 inline-block font-mono text-xs uppercase tracking-widest text-cyan-400/80"
    >
      {{ tag }}
    </span>
    <h2 class="text-2xl font-bold text-white md:text-3xl">
      {{ title }}
    </h2>
    <p
      v-if="subtitle"
      class="mt-2 text-slate-400"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
