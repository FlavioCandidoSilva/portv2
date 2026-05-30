<script setup lang="ts">
const { t } = useI18n()
const year = new Date().getFullYear()

const links = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/fl%C3%A1vio-policarpo-530b43223/',
    external: true,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/FlavioCandidoSilva',
    external: true,
  },
  {
    label: t('footer.email'),
    href: 'mailto:flaviosilvepolicarpo@gmail.com',
    external: true,
  },
  {
    label: t('footer.whatsapp'),
    href: 'https://wa.me/5584996070952',
    external: true,
  },
]
</script>

<template>
  <footer class="relative border-t border-white/5 bg-stack-surface/50 py-12">
    <div class="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p class="font-mono text-sm font-semibold text-white">
            {{ t('brand.name') }}
          </p>
          <p class="mt-1 text-sm text-cyan-400/80">
            {{ t('brand.role') }}
          </p>
          <p class="mt-2 max-w-sm text-xs text-slate-500">
            {{ t('footer.tagline') }}
          </p>
        </div>

        <nav
          class="flex flex-wrap justify-center gap-4"
          aria-label="Social links"
        >
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="font-mono text-xs text-slate-400 transition-colors hover:text-cyan-300 focus-ring rounded"
          >
            {{ link.label }}
          </a>
        </nav>
      </div>

      <p class="mt-8 text-center font-mono text-[10px] text-slate-600">
        © {{ year }} Flávio Policarpo · StackOS
      </p>
    </div>
  </footer>
</template>
