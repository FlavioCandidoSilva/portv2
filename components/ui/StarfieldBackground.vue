<script setup lang="ts">
const stars = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 7) % 100}%`,
  top: `${(i * 23 + 11) % 100}%`,
  size: i % 3 === 0 ? 2 : 1,
  opacity: 0.15 + (i % 5) * 0.08,
  delay: `${(i % 10) * 0.5}s`,
}))
</script>

<template>
  <div
    class="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    aria-hidden="true"
  >
    <div class="absolute inset-0 grid-bg opacity-40" />
    <span
      v-for="star in stars"
      :key="star.id"
      class="absolute rounded-full bg-white motion-safe:animate-pulse-slow"
      :style="{
        left: star.left,
        top: star.top,
        width: `${star.size}px`,
        height: `${star.size}px`,
        opacity: star.opacity,
        animationDelay: star.delay,
      }"
    />
    <div
      class="absolute -top-1/4 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-500/5 blur-3xl"
    />
    <div
      class="absolute bottom-0 right-0 h-[400px] w-[600px] rounded-full bg-purple-500/5 blur-3xl"
    />
  </div>
</template>
