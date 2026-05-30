<script setup lang="ts">
type StatusType = 'online' | 'running' | 'stable' | 'active' | 'monitored'

const props = defineProps<{
  label: string
  value: string
  type?: StatusType
}>()

const dotClass: Record<StatusType, string> = {
  online: 'status-dot-online',
  running: 'status-dot-running',
  stable: 'status-dot-online',
  active: 'status-dot-running',
  monitored: 'status-dot-online',
}
</script>

<template>
  <div class="flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5">
    <span class="text-xs text-slate-500">{{ label }}</span>
    <div class="flex items-center gap-2">
      <span
        class="status-dot"
        :class="dotClass[type ?? 'online']"
      />
      <span class="font-mono text-xs font-medium text-slate-200">{{ value }}</span>
    </div>
  </div>
</template>
