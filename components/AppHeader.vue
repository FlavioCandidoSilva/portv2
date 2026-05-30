<script setup lang="ts">
const { t } = useI18n()
const mobileOpen = ref(false)

const navItems = computed(() => [
  { href: '#overview', label: t('nav.overview') },
  { href: '#core-systems', label: t('nav.coreSystems') },
  { href: '#stack-matrix', label: t('nav.stackMatrix') },
  { href: '#deployments', label: t('nav.deployments') },
  { href: '#case-logs', label: t('nav.caseLogs') },
  { href: '#architecture-map', label: t('nav.architectureMap') },
  { href: '#ai-layer', label: t('nav.aiLayer') },
  { href: '#contact-signal', label: t('nav.contactSignal') },
])

function closeMobile() {
  mobileOpen.value = false
}

onMounted(() => {
  if (import.meta.client) {
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement
      if (target.closest('a[href^="#"]')) {
        closeMobile()
      }
    })
  }
})
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 h-16 border-b border-white/5 bg-stack-bg/80 backdrop-blur-xl"
  >
    <div class="container mx-auto grid h-full max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 xl:grid-cols-[auto_1fr_auto] xl:gap-6 xl:px-8">
      <a
        href="#overview"
        class="group flex shrink-0 flex-col justify-center focus-ring rounded-lg"
      >
        <span class="font-mono text-sm font-semibold text-white transition-colors group-hover:text-cyan-300">
          {{ t('brand.name') }}
        </span>
      </a>

      <nav
        class="hidden items-center justify-center gap-0.5 xl:flex xl:gap-1"
        :aria-label="t('nav.overview')"
      >
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="whitespace-nowrap rounded-md px-3 py-2 font-mono text-xs text-slate-400 transition-colors hover:bg-white/5 hover:text-cyan-300 focus-ring xl:text-sm"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="flex shrink-0 items-center justify-end gap-3">
        <LanguageSwitcher class="hidden md:flex" />
        <UiPrimaryButton
          href="#contact-signal"
          class="hidden whitespace-nowrap text-sm md:inline-flex"
        >
          {{ t('nav.cta') }}
        </UiPrimaryButton>

        <button
          type="button"
          class="rounded-lg border border-white/10 p-2 text-slate-300 transition-colors hover:bg-white/5 xl:hidden focus-ring"
          :aria-expanded="mobileOpen"
          :aria-label="mobileOpen ? t('nav.menuClose') : t('nav.menuOpen')"
          @click="mobileOpen = !mobileOpen"
        >
          <svg
            v-if="!mobileOpen"
            class="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
          <svg
            v-else
            class="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="mobileOpen"
        class="border-t border-white/5 bg-stack-surface/95 backdrop-blur-xl xl:hidden"
      >
        <nav class="container mx-auto flex flex-col gap-2 px-4 py-5 sm:px-6">
          <a
            v-for="item in navItems"
            :key="item.href"
            :href="item.href"
            class="rounded-lg px-3 py-2.5 font-mono text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-cyan-300"
            @click="closeMobile"
          >
            {{ item.label }}
          </a>
          <div class="mt-4 flex flex-wrap items-center gap-3 border-t border-white/5 pt-4">
            <LanguageSwitcher />
            <UiPrimaryButton
              href="#contact-signal"
              class="min-w-[140px] flex-1 justify-center whitespace-nowrap sm:flex-none"
              @click="closeMobile"
            >
              {{ t('nav.cta') }}
            </UiPrimaryButton>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>
