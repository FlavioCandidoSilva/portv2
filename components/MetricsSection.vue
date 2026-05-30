<script setup lang="ts">
const { tm, rt } = useI18n()

const items = computed(() => {
  const raw = tm('metrics.items') as string[]
  return raw.map((item) => (typeof item === 'string' ? item : rt(item)))
})
</script>

<template>
  <UiSectionWrapper>
    <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      <div
        v-for="(item, i) in items"
        :key="i"
        class="glass-panel-hover flex items-center gap-3 p-4"
      >
        <span class="font-mono text-xs text-cyan-500/60">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="text-sm font-medium text-slate-300">{{ item }}</span>
      </div>
    </div>
  </UiSectionWrapper>
</template>
