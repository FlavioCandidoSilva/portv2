<script setup lang="ts">
const { t, tm, rt } = useI18n()

const cards = computed(() => {
  const raw = tm('aiLayer.cards') as string[]
  return raw.map((c) => (typeof c === 'string' ? c : rt(c)))
})
</script>

<template>
  <UiSectionWrapper
    id="ai-layer"
    :title="t('aiLayer.title')"
    :subtitle="t('aiLayer.description')"
  >
    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="(card, i) in cards"
        :key="i"
        class="glass-panel-hover flex items-start gap-3 p-4"
      >
        <span class="mt-0.5 font-mono text-emerald-400/80">▸</span>
        <span class="text-sm text-slate-300">{{ card }}</span>
      </div>
    </div>
  </UiSectionWrapper>
</template>
