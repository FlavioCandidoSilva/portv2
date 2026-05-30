<script setup lang="ts">
const { t, tm, rt } = useI18n()

const layers = computed(() => {
  const raw = tm('architecture.layers') as string[]
  return raw.map((l) => (typeof l === 'string' ? l : rt(l)))
})
</script>

<template>
  <UiSectionWrapper
    id="architecture-map"
    :title="t('architecture.title')"
    :subtitle="t('architecture.subtitle')"
  >
    <div class="grid gap-12 lg:grid-cols-2 lg:items-center">
      <div class="relative flex flex-col items-center">
        <div
          v-for="(layer, i) in layers"
          :key="i"
          class="relative w-full max-w-md"
        >
          <div
            class="glass-panel-hover mx-auto w-full px-6 py-3 text-center font-mono text-sm text-slate-200 motion-safe:transition-all"
            :style="{ animationDelay: `${i * 0.1}s` }"
          >
            {{ layer }}
          </div>
          <div
            v-if="i < layers.length - 1"
            class="flex justify-center py-2"
            aria-hidden="true"
          >
            <svg
              width="24"
              height="32"
              viewBox="0 0 24 32"
              class="text-cyan-500/50"
            >
              <line
                x1="12"
                y1="0"
                x2="12"
                y2="24"
                stroke="currentColor"
                stroke-width="2"
                stroke-dasharray="4 4"
                class="motion-safe:animate-flow"
              />
              <polygon
                points="12,28 6,20 18,20"
                fill="currentColor"
                opacity="0.6"
              />
            </svg>
          </div>
        </div>
      </div>
      <p class="text-slate-400 leading-relaxed md:text-lg">
        {{ t('architecture.description') }}
      </p>
    </div>
  </UiSectionWrapper>
</template>
