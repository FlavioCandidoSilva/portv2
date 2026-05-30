<script setup lang="ts">
const { t, tm, rt } = useI18n()

interface Category {
  title: string
  description: string
  tags: string[]
}

const categories = computed(() => {
  const raw = tm('stackMatrix.categories') as Category[]
  return raw.map((c) => ({
    title: rt(c.title),
    description: rt(c.description),
    tags: (c.tags as string[]).map((tag) => rt(tag)),
  }))
})

const radarAxes = computed(() => {
  const raw = tm('stackMatrix.radarAxes') as string[]
  return raw.map((a) => rt(a))
})
</script>

<template>
  <UiSectionWrapper
    id="stack-matrix"
    :title="t('stackMatrix.title')"
    :subtitle="t('stackMatrix.subtitle')"
  >
    <div class="mb-12 flex flex-col items-center gap-8 lg:flex-row lg:justify-center">
      <div class="glass-panel p-6">
        <h3 class="mb-4 text-center font-mono text-sm text-cyan-400/80">
          {{ t('stackMatrix.radarTitle') }}
        </h3>
        <SkillRadarChart :axes="radarAxes" />
      </div>
    </div>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <UiBaseCard
        v-for="(cat, i) in categories"
        :key="i"
        class="group"
      >
        <h3 class="font-semibold text-white group-hover:text-cyan-300 transition-colors">
          {{ cat.title }}
        </h3>
        <p class="mt-2 text-sm text-slate-400">
          {{ cat.description }}
        </p>
        <div class="mt-4 flex flex-wrap gap-1.5">
          <UiTechTag
            v-for="tag in cat.tags"
            :key="tag"
            :label="tag"
          />
        </div>
      </UiBaseCard>
    </div>
  </UiSectionWrapper>
</template>
