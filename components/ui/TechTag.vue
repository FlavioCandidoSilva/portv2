<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <span
    class="inline-flex items-center rounded-md border border-cyan-500/20 bg-cyan-500/5 px-2 py-0.5 font-mono text-xs text-cyan-300/90 transition-colors hover:border-cyan-500/40 hover:bg-cyan-500/10"
  >
    {{ label }}
  </span>
</template>
