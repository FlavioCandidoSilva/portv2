# Flávio StackOS — Portfólio

Portfólio profissional bilíngue (PT/EN) de Flávio Policarpo — Dev Full Stack.

## Stack

- Nuxt 4 / Vue 3
- TypeScript
- Tailwind CSS
- @nuxtjs/i18n
- @vueuse/nuxt

## Executar localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Build de produção

```bash
npm run build
npm run preview
```

## Estrutura

- `app/app.vue` — layout global
- `app/pages/index.vue` — página principal
- `app/assets/css/main.css` — estilos e tokens
- `components/` — seções e UI (raiz do projeto)
- `composables/` — typewriter, scroll reveal
- `locales/pt.json` e `locales/en.json` — conteúdo i18n
- `public/` — favicon, OG image, CV (adicione `cv.pdf` para o botão de download)

## Personalização

- **Currículo:** coloque seu PDF em `public/cv.pdf`
- **Contato:** email e WhatsApp em `components/ContactSignal.vue` e `AppFooter.vue`
- **Novos cases:** edite o array `caseLogs.items` em `locales/pt.json` e `locales/en.json`

## Conceito

Flávio StackOS Visual dark, estilo mission control / SaaS premium.
