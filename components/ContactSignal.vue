<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <UiSectionWrapper id="contact-signal">
    <div class="glass-panel relative overflow-hidden p-8 text-center md:p-16">
      <div
        class="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-purple-500/10"
        aria-hidden="true"
      />
      <div class="relative">
        <h2 class="text-2xl font-bold text-white md:text-4xl">
          {{ t('contact.title') }}
        </h2>
        <p class="mx-auto mt-4 max-w-2xl text-slate-400 leading-relaxed">
          {{ t('contact.description') }}
        </p>
        <div class="mt-10 flex flex-wrap justify-center gap-3">
          <UiPrimaryButton href="mailto:flaviosilvepolicarpo@gmail.com">
            {{ t('contact.cta.contact') }}
          </UiPrimaryButton>
          <UiPrimaryButton
            href="https://www.linkedin.com/in/fl%C3%A1vio-policarpo-530b43223/"
            variant="secondary"
            external
          >
            {{ t('contact.cta.linkedin') }}
          </UiPrimaryButton>
          <UiPrimaryButton
            href="https://github.com/FlavioCandidoSilva"
            variant="secondary"
            external
          >
            {{ t('contact.cta.github') }}
          </UiPrimaryButton>
          <UiPrimaryButton
            href="/cv.pdf"
            variant="secondary"
          >
            {{ t('contact.cta.cv') }}
          </UiPrimaryButton>
          <UiPrimaryButton href="https://wa.me/5584996070952" external>
            {{ t('contact.cta.quote') }}
          </UiPrimaryButton>
        </div>
      </div>
    </div>
  </UiSectionWrapper>
</template>
