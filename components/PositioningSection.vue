<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <UiSectionWrapper>
    <UiSectionTitle
      :title="t('positioning.title')"
      :subtitle="t('positioning.description')"
    />
    <div class="grid gap-6 md:grid-cols-2">
      <UiBaseCard>
        <div class="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 font-mono text-cyan-400">
          ◈
        </div>
        <h3 class="text-lg font-semibold text-white">
          {{ t('positioning.companies.title') }}
        </h3>
        <p class="mt-3 text-sm leading-relaxed text-slate-400">
          {{ t('positioning.companies.description') }}
        </p>
      </UiBaseCard>
      <UiBaseCard>
        <div class="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 font-mono text-purple-400">
          ◇
        </div>
        <h3 class="text-lg font-semibold text-white">
          {{ t('positioning.freelance.title') }}
        </h3>
        <p class="mt-3 text-sm leading-relaxed text-slate-400">
          {{ t('positioning.freelance.description') }}
        </p>
      </UiBaseCard>
    </div>
  </UiSectionWrapper>
</template>
