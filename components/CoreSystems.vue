<script setup lang="ts">
const { t, tm, rt } = useI18n()

interface Module {
  name: string
  description: string
}

const modules = computed(() => {
  const raw = tm('coreSystems.modules') as Module[]
  return raw.map((m) =>
    typeof m === 'object' && 'name' in m
      ? { name: rt(m.name), description: rt(m.description) }
      : m,
  )
})

const icons = ['⚙', '◫', '⇄', '☁', '⬡', '◈', '◎']
</script>

<template>
  <UiSectionWrapper
    id="core-systems"
    :title="t('coreSystems.title')"
    :subtitle="t('coreSystems.subtitle')"
  >
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <UiBaseCard
        v-for="(mod, i) in modules"
        :key="i"
        class="group"
      >
        <div class="mb-4 flex items-center justify-between">
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10 font-mono text-lg text-cyan-400 transition-colors group-hover:bg-cyan-500/20">
            {{ icons[i % icons.length] }}
          </span>
          <span class="font-mono text-[10px] text-slate-600">MOD-{{ String(i + 1).padStart(2, '0') }}</span>
        </div>
        <h3 class="font-semibold text-white">
          {{ mod.name }}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-slate-400">
          {{ mod.description }}
        </p>
      </UiBaseCard>
    </div>
  </UiSectionWrapper>
</template>
