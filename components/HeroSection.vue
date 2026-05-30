<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section
    id="overview"
    class="section-anchor relative min-h-screen flex items-center pt-24 pb-16"
  >
    <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p class="mb-4 font-mono text-xs uppercase tracking-widest text-cyan-400/80">
            {{ t('brand.tagline') }}
          </p>
          <h1 class="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span class="text-gradient">{{ t('brand.role') }}</span>
          </h1>
          <p class="mt-6 text-lg font-medium text-slate-200 md:text-xl">
            {{ t('hero.headline') }}
          </p>
          <p class="mt-4 max-w-xl text-slate-400 leading-relaxed">
            {{ t('hero.subheadline') }}
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <UiPrimaryButton href="#core-systems">
              {{ t('hero.cta.explore') }}
            </UiPrimaryButton>
            <UiPrimaryButton
              href="#deployments"
              variant="secondary"
            >
              {{ t('hero.cta.experience') }}
            </UiPrimaryButton>
            <UiPrimaryButton
              href="#contact-signal"
              variant="secondary"
            >
              {{ t('hero.cta.project') }}
            </UiPrimaryButton>
            <UiPrimaryButton
              href="#contact-signal"
              variant="ghost"
            >
              {{ t('hero.cta.contact') }}
            </UiPrimaryButton>
          </div>
        </div>
        <div class="relative">
          <div
            class="absolute -inset-4 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 blur-2xl"
            aria-hidden="true"
          />
          <StatusPanel />
        </div>
      </div>
    </div>
  </section>
</template>
