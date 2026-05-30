<script setup lang="ts">
withDefaults(
  defineProps<{
    hover?: boolean
    padding?: 'sm' | 'md' | 'lg'
  }>(),
  {
    hover: true,
    padding: 'md',
  },
)

const paddingClass = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}
</script>

<template>
  <div
    :class="[
      hover ? 'glass-panel-hover' : 'glass-panel',
      paddingClass[padding],
    ]"
  >
    <slot />
  </div>
</template>
