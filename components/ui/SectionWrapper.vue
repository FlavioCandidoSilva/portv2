<script setup lang="ts">
import { useScrollReveal } from '~/composables/useScrollReveal'

defineProps<{
  id?: string
  title?: string
  subtitle?: string
}>()

const { target, revealClass } = useScrollReveal()
</script>

<template>
  <section
    :id="id"
    ref="target"
    class="section-anchor relative py-16 md:py-24"
  >
    <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        v-if="title"
        :class="['mb-12 md:mb-16', revealClass]"
      >
        <h2 class="text-2xl font-bold tracking-tight text-white md:text-3xl lg:text-4xl">
          {{ title }}
        </h2>
        <p
          v-if="subtitle"
          class="mt-3 max-w-2xl text-slate-400 md:text-lg"
        >
          {{ subtitle }}
        </p>
      </div>
      <div :class="revealClass">
        <slot />
      </div>
    </div>
  </section>
</template>
