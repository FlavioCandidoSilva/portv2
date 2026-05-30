<script setup lang="ts">
const { t, tm, rt } = useI18n()

const items = computed(() => {
  const raw = tm('problems.items') as string[]
  return raw.map((item) => (typeof item === 'string' ? item : rt(item)))
})
</script>

<template>
  <UiSectionWrapper
    :title="t('problems.title')"
    :subtitle="t('problems.subtitle')"
  >
    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="(item, i) in items"
        :key="i"
        class="glass-panel-hover flex items-center gap-3 p-4"
      >
        <span class="shrink-0 font-mono text-red-400/60">✕</span>
        <span class="text-sm text-slate-300">{{ item }}</span>
      </div>
    </div>
    <p class="mt-10 text-center text-lg font-medium text-cyan-300/90 md:text-xl">
      {{ t('problems.closing') }}
    </p>
  </UiSectionWrapper>
</template>
