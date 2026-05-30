// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  components: [
    { path: '~~/components', pathPrefix: false },
    { path: '~~/components/ui', prefix: 'Ui' },
  ],

  imports: {
    dirs: ['~/composables', '~~/composables'],
  },

  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n', '@vueuse/nuxt'],

  css: ['~/assets/css/main.css'],

  i18n: {
    locales: [
      { code: 'pt', iso: 'pt-BR', file: 'pt.json', name: 'PT' },
      { code: 'en', iso: 'en-US', file: 'en.json', name: 'EN' },
    ],
    defaultLocale: 'pt',
    lazy: true,
    langDir: 'locales',
    restructureDir: false,
    strategy: 'no_prefix',
    detectBrowserLanguage: false,
  },

  app: {
    head: {
      title: 'Flávio Policarpo | Dev Full Stack',
      htmlAttrs: { lang: 'pt-BR' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Portfólio de Flávio Policarpo, Dev Full Stack formado em Análise e Desenvolvimento de Sistemas e pós-graduado em Engenharia de Software, com experiência em sistemas corporativos, integrações, cloud, automações, IA com Python e produtos digitais.',
        },
        {
          name: 'keywords',
          content:
            'dev full stack, desenvolvedor full stack, sistemas corporativos, integrações, automações, IA com Python, engenharia de software, backend, frontend, APIs, cloud, freelancer, desenvolvimento web',
        },
        { property: 'og:title', content: 'Flávio Policarpo | Dev Full Stack' },
        {
          property: 'og:description',
          content:
            'Portfólio de Flávio Policarpo, Dev Full Stack com experiência em sistemas corporativos, integrações, cloud, automações e IA.',
        },
        { property: 'og:image', content: '/og-image.svg' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap',
        },
      ],
    },
  },
})
