<script setup lang="ts">
const { t, tm, rt } = useI18n()

interface CaseItem {
  name: string
  context: string
  challenge: string
  solution: string
  technologies: string
  impact: string
}

const items = computed(() => {
  const raw = tm('caseLogs.items') as CaseItem[]
  return raw.map((c) => ({
    name: rt(c.name),
    context: rt(c.context),
    challenge: rt(c.challenge),
    solution: rt(c.solution),
    technologies: rt(c.technologies),
    impact: rt(c.impact),
  }))
})

const labels = computed(() => ({
  context: t('caseLogs.labels.context'),
  challenge: t('caseLogs.labels.challenge'),
  solution: t('caseLogs.labels.solution'),
  technologies: t('caseLogs.labels.technologies'),
  impact: t('caseLogs.labels.impact'),
}))
</script>

<template>
  <UiSectionWrapper
    id="case-logs"
    :title="t('caseLogs.title')"
    :subtitle="t('caseLogs.subtitle')"
  >
    <div class="space-y-6">
      <UiBaseCard
        v-for="(item, i) in items"
        :key="i"
      >
        <div class="mb-4 flex items-center gap-2">
          <span class="font-mono text-xs text-purple-400/80">CASE-{{ String(i + 1).padStart(2, '0') }}</span>
        </div>
        <h3 class="text-xl font-semibold text-white">
          {{ item.name }}
        </h3>
        <dl class="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt class="font-mono text-xs text-cyan-400/70">
              {{ labels.context }}
            </dt>
            <dd class="mt-1 text-sm text-slate-400">
              {{ item.context }}
            </dd>
          </div>
          <div>
            <dt class="font-mono text-xs text-cyan-400/70">
              {{ labels.challenge }}
            </dt>
            <dd class="mt-1 text-sm text-slate-400">
              {{ item.challenge }}
            </dd>
          </div>
          <div>
            <dt class="font-mono text-xs text-cyan-400/70">
              {{ labels.solution }}
            </dt>
            <dd class="mt-1 text-sm text-slate-400">
              {{ item.solution }}
            </dd>
          </div>
          <div>
            <dt class="font-mono text-xs text-cyan-400/70">
              {{ labels.technologies }}
            </dt>
            <dd class="mt-1 text-sm font-mono text-slate-300">
              {{ item.technologies }}
            </dd>
          </div>
          <div class="sm:col-span-2">
            <dt class="font-mono text-xs text-emerald-400/70">
              {{ labels.impact }}
            </dt>
            <dd class="mt-1 text-sm text-slate-300">
              {{ item.impact }}
            </dd>
          </div>
        </dl>
      </UiBaseCard>
    </div>
  </UiSectionWrapper>
</template>
