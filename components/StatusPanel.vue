<script setup lang="ts">
const { t } = useI18n()

const statusItems = computed(() => [
  { label: t('hero.status.role'), value: t('hero.status.roleValue'), type: 'stable' as const },
  { label: t('hero.status.api'), value: t('hero.status.apiValue'), type: 'online' as const },
  { label: t('hero.status.queue'), value: t('hero.status.queueValue'), type: 'running' as const },
  { label: t('hero.status.cloud'), value: t('hero.status.cloudValue'), type: 'stable' as const },
  { label: t('hero.status.ai'), value: t('hero.status.aiValue'), type: 'active' as const },
  { label: t('hero.status.critical'), value: t('hero.status.criticalValue'), type: 'monitored' as const },
  { label: t('hero.status.health'), value: t('hero.status.healthValue'), type: 'stable' as const },
  { label: t('hero.status.integrations'), value: t('hero.status.integrationsValue'), type: 'active' as const },
  { label: t('hero.status.company'), value: t('hero.status.companyValue'), type: 'online' as const },
])
</script>

<template>
  <div class="glass-panel relative overflow-hidden p-4 md:p-5">
    <div
      class="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5"
      aria-hidden="true"
    />
    <div class="relative">
      <div class="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
        <span class="font-mono text-xs text-cyan-400/80">stackos://mission-control</span>
        <span class="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
          <span class="status-dot status-dot-online" />
          LIVE
        </span>
      </div>
      <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <UiStatusBadge
          v-for="(item, i) in statusItems"
          :key="i"
          :label="item.label"
          :value="item.value"
          :type="item.type"
        />
      </div>
      <div
        class="mt-4 flex gap-1"
        aria-hidden="true"
      >
        <div
          v-for="n in 12"
          :key="n"
          class="h-8 flex-1 rounded-sm bg-cyan-500/10 motion-safe:animate-pulse-slow"
          :style="{ animationDelay: `${n * 0.15}s`, opacity: 0.3 + (n % 4) * 0.15 }"
        />
      </div>
    </div>
  </div>
</template>
