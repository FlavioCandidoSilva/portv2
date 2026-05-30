<script setup lang="ts">
type Variant = 'primary' | 'secondary' | 'ghost'

const props = withDefaults(
  defineProps<{
    href?: string
    variant?: Variant
    external?: boolean
    type?: 'button' | 'submit'
  }>(),
  {
    variant: 'primary',
    type: 'button',
  },
)

const variantClass: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-500/40 text-cyan-100 hover:from-cyan-500/30 hover:to-blue-500/30 hover:border-cyan-400/60',
  secondary:
    'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10 hover:border-white/25',
  ghost:
    'bg-transparent border-transparent text-slate-300 hover:text-cyan-300 hover:bg-white/5',
}

const classes = computed(
  () =>
    `inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-300 focus-ring ${variantClass[props.variant]}`,
)
</script>

<template>
  <a
    v-if="href"
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :class="classes"
  >
    <slot />
  </a>
  <button
    v-else
    :type="type"
    :class="classes"
  >
    <slot />
  </button>
</template>
