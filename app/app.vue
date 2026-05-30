<script setup lang="ts">
const { locale, t } = useI18n()

useHead({
  htmlAttrs: {
    lang: computed(() => (locale.value === 'pt' ? 'pt-BR' : 'en')),
  },
})

useSeoMeta({
  title: () => t('meta.title'),
  description: () => t('meta.description'),
  ogTitle: () => t('meta.title'),
  ogDescription: () => t('meta.description'),
})
</script>

<template>
  <div class="relative min-h-screen">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-stack-bg focus-ring"
    >
      {{ t('skipLink') }}
    </a>
    <UiStarfieldBackground />
    <AppHeader />
    <main
      id="main-content"
      class="relative z-10"
    >
      <NuxtPage />
    </main>
    <AppFooter />
  </div>
</template>
