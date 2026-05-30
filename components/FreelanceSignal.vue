<script setup lang="ts">
const { t, tm, rt } = useI18n()

const services = computed(() => {
  const raw = tm('freelance.services') as string[]
  return raw.map((s) => (typeof s === 'string' ? s : rt(s)))
})
</script>

<template>
  <UiSectionWrapper>
    <div class="glass-panel relative overflow-hidden p-8 md:p-12">
      <div
        class="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5"
        aria-hidden="true"
      />
      <div class="relative max-w-3xl">
        <h2 class="text-2xl font-bold text-white md:text-3xl">
          {{ t('freelance.title') }}
        </h2>
        <p class="mt-4 text-slate-400 leading-relaxed">
          {{ t('freelance.description') }}
        </p>
        <ul class="mt-8 grid gap-2 sm:grid-cols-2">
          <li
            v-for="(service, i) in services"
            :key="i"
            class="flex items-center gap-2 text-sm text-slate-300"
          >
            <span class="text-cyan-400">▸</span>
            {{ service }}
          </li>
        </ul>
        <UiPrimaryButton
          href="#contact-signal"
          class="mt-8"
        >
          {{ t('freelance.cta') }}
        </UiPrimaryButton>
      </div>
    </div>
  </UiSectionWrapper>
</template>
