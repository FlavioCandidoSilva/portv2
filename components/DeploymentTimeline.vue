<script setup lang="ts">
const { t, tm, rt } = useI18n()

interface Deployment {
  company: string
  title: string
  period: string
  model: string
  description: string
  deliverables: string[]
  stack: string
  current?: boolean
}

const labels = computed(() => ({
  deliverables: t('deployments.labels.deliverables'),
  stack: t('deployments.labels.stack'),
  current: t('deployments.labels.current'),
}))

const items = computed(() => {
  const raw = tm('deployments.items') as Deployment[]
  return raw.map((d) => ({
    company: rt(d.company),
    title: rt(d.title),
    period: rt(d.period),
    model: rt(d.model),
    description: rt(d.description),
    deliverables: (d.deliverables as string[]).map((item) =>
      typeof item === 'string' ? item : rt(item),
    ),
    stack: rt(d.stack),
    current: d.current,
  }))
})
</script>

<template>
  <UiSectionWrapper
    id="deployments"
    :title="t('deployments.title')"
    :subtitle="t('deployments.subtitle')"
  >
    <div class="relative space-y-0">
      <div
        class="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-blue-500/30 to-transparent md:left-1/2 md:-translate-x-px"
        aria-hidden="true"
      />
      <div
        v-for="(item, i) in items"
        :key="i"
        class="relative flex flex-col gap-4 pb-12 md:flex-row md:gap-8"
        :class="i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'"
      >
        <div class="hidden md:block md:w-1/2" />
        <div
          class="absolute left-4 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full border-2 border-cyan-400 bg-stack-bg md:left-1/2"
          :class="item.current ? 'shadow-[0_0_12px_rgba(34,211,238,0.6)]' : ''"
          aria-hidden="true"
        />
        <div class="ml-10 md:ml-0 md:w-1/2">
          <UiBaseCard :class="item.current ? 'border-cyan-500/30' : ''">
            <div class="mb-3 flex flex-wrap items-center gap-2">
              <span class="font-mono text-xs text-cyan-400">DEPLOY-{{ String(i + 1).padStart(2, '0') }}</span>
              <span
                v-if="item.current"
                class="rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400"
              >
                {{ labels.current }}
              </span>
            </div>
            <h3 class="text-lg font-semibold text-white">
              {{ item.company }}
            </h3>
            <p class="mt-1 text-sm font-medium text-slate-300">
              {{ item.title }}
            </p>
            <div class="mt-2 flex flex-wrap gap-2">
              <span class="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                {{ item.period }}
              </span>
              <span class="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                {{ item.model }}
              </span>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-slate-400">
              {{ item.description }}
            </p>
            <div class="mt-4">
              <p class="font-mono text-[10px] uppercase tracking-wider text-cyan-400/70">
                {{ labels.deliverables }}
              </p>
              <ul class="mt-2 space-y-1.5">
                <li
                  v-for="(bullet, j) in item.deliverables"
                  :key="j"
                  class="flex items-start gap-2 text-sm text-slate-300"
                >
                  <span class="mt-0.5 shrink-0 font-mono text-cyan-500/60">▸</span>
                  <span>{{ bullet }}</span>
                </li>
              </ul>
            </div>
            <div class="mt-4 border-t border-white/5 pt-3">
              <p class="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                {{ labels.stack }}
              </p>
              <p class="mt-1 font-mono text-xs leading-relaxed text-slate-500">
                {{ item.stack }}
              </p>
            </div>
          </UiBaseCard>
        </div>
      </div>
    </div>
  </UiSectionWrapper>
</template>
