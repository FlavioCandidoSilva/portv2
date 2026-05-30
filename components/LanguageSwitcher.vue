<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()

async function switchLocale(code: string) {
  await setLocale(code)
}
</script>

<template>
  <div
    class="flex items-center rounded-lg border border-white/10 bg-white/5 p-0.5"
    role="group"
    :aria-label="locale === 'pt' ? 'Seletor de idioma' : 'Language selector'"
  >
    <button
      v-for="loc in locales"
      :key="loc.code"
      type="button"
      class="rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-all focus-ring"
      :class="
        locale === loc.code
          ? 'bg-cyan-500/20 text-cyan-300'
          : 'text-slate-500 hover:text-slate-300'
      "
      :aria-pressed="locale === loc.code"
      @click="switchLocale(loc.code)"
    >
      {{ loc.name }}
    </button>
  </div>
</template>
