<script setup lang="ts">
const props = defineProps<{
  axes: string[]
  values?: number[]
}>()

const defaultValues = [0.9, 0.85, 0.8, 0.88, 0.82, 0.75]
const vals = computed(() => props.values ?? defaultValues)

const cx = 150
const cy = 150
const maxR = 100
const levels = 4

function point(angleIndex: number, value: number) {
  const angle = (Math.PI * 2 * angleIndex) / props.axes.length - Math.PI / 2
  const r = maxR * value
  return {
    x: cx + r * Math.cos(angle),
    y: cy + r * Math.sin(angle),
  }
}

const polygonPoints = computed(() =>
  vals.value
    .map((v, i) => {
      const p = point(i, v)
      return `${p.x},${p.y}`
    })
    .join(' '),
)

const gridPolygons = computed(() =>
  Array.from({ length: levels }, (_, level) => {
    const ratio = (level + 1) / levels
    return props.axes
      .map((_, i) => {
        const p = point(i, ratio)
        return `${p.x},${p.y}`
      })
      .join(' ')
  }),
)

const axisLines = computed(() =>
  props.axes.map((_, i) => {
    const p = point(i, 1)
    return { x2: p.x, y2: p.y }
  }),
)

const labels = computed(() =>
  props.axes.map((label, i) => {
    const p = point(i, 1.22)
    return { label, x: p.x, y: p.y }
  }),
)
</script>

<template>
  <div class="flex justify-center">
    <svg
      viewBox="0 0 300 300"
      class="h-64 w-64 md:h-80 md:w-80"
      role="img"
      :aria-label="axes.join(', ')"
    >
      <polygon
        v-for="(pts, i) in gridPolygons"
        :key="i"
        :points="pts"
        fill="none"
        stroke="rgba(34,211,238,0.12)"
        stroke-width="1"
      />
      <line
        v-for="(line, i) in axisLines"
        :key="'axis-' + i"
        :x1="cx"
        :y1="cy"
        :x2="line.x2"
        :y2="line.y2"
        stroke="rgba(34,211,238,0.15)"
        stroke-width="1"
      />
      <polygon
        :points="polygonPoints"
        fill="rgba(34,211,238,0.15)"
        stroke="rgba(34,211,238,0.6)"
        stroke-width="2"
        class="motion-safe:transition-all motion-safe:duration-700"
      />
      <text
        v-for="(lbl, i) in labels"
        :key="'lbl-' + i"
        :x="lbl.x"
        :y="lbl.y"
        text-anchor="middle"
        dominant-baseline="middle"
        class="fill-slate-400 text-[9px] font-mono"
      >
        {{ lbl.label }}
      </text>
    </svg>
  </div>
</template>
