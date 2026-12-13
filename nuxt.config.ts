import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1, minimum-scale=1, user-scalable=no, shrink-to-fit=no, viewport-fit=cover',
      title: 'Nikita Aleksov',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },

  modules: [
    '@nuxt/eslint',
    '@tresjs/nuxt',
    '@nuxt/icon/module'
  ],
  
  css: ['~/assets/css/main.css'],

  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  typescript: {
    typeCheck: true,
    strict: true,
    shim: false,
  },

  eslint: {
    config: {
      standalone: false,
    },
  },

  vite: {
    ssr: {
      // Resolve Vue in linked VGUI dependencies through Nuxt's shared runtime.
      noExternal: ['@alexovn/vgui-vue', 'reka-ui'],
    },
    plugins: [
      tailwindcss()
    ]
  },

  compatibilityDate: '2026-10-11',
  devtools: { enabled: true }
})
