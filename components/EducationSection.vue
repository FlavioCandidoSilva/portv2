<script setup lang="ts">
const { t, tm, rt } = useI18n()

interface EduItem {
  title: string
  description: string
}

const items = computed(() => {
  const raw = tm('education.items') as EduItem[]
  return raw.map((e) => ({
    title: rt(e.title),
    description: rt(e.description),
  }))
})
</script>

<template>
  <UiSectionWrapper
    :title="t('education.title')"
    :subtitle="t('education.subtitle')"
  >
    <div class="grid gap-6 md:grid-cols-3">
      <UiBaseCard
        v-for="(item, i) in items"
        :key="i"
      >
        <span class="font-mono text-xs text-blue-400/70">EDU-{{ String(i + 1).padStart(2, '0') }}</span>
        <h3 class="mt-3 font-semibold text-white">
          {{ item.title }}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-slate-400">
          {{ item.description }}
        </p>
      </UiBaseCard>
    </div>
  </UiSectionWrapper>
</template>
