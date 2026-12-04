import {
  APP_DESCRIPTION,
  APP_NAME,
  APP_NAME_SHORT
} from './constants'

// https://nuxt.com/docs/api/configuration/nuxt-config
const isDeployPreview = process.env.CONTEXT === 'deploy-preview'

export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  app: {
    head: {
      title: APP_NAME,
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, user-scalable=no'
        },
        {
          name: 'description',
          content: APP_DESCRIPTION
        },
        {
          property: 'og:type',
          content: 'website'
        },
        {
          property: 'og:title',
          content: APP_NAME
        },
        {
          property: 'og:description',
          content: APP_DESCRIPTION
        },
        {
          property: 'og:url',
          content: 'https://anohi-no-tweet.munieru.app/'
        },
        {
          property: 'og:image',
          content: 'https://anohi-no-tweet.munieru.app/icon.png'
        },
        {
          property: 'og:image:width',
          content: '1024'
        },
        {
          property: 'og:image:height',
          content: '1024'
        },
        {
          name: 'twitter:card',
          content: 'summary'
        },
        {
          name: 'twitter:site',
          content: '@munieru_jp'
        }
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/x-icon',
          href: '/favicon.ico'
        },
        {
          rel: 'icon',
          type: 'image/png',
          href: '/android-chrome-192x192.png',
          sizes: '192x192'
        },
        {
          rel: 'apple-touch-icon',
          href: '/apple-touch-icon-180x180.png',
          sizes: '180x180'
        }
      ]
    }
  },
  css: [
    'element-plus/dist/index.css',
    'element-plus/theme-chalk/dark/css-vars.css',
    '~/assets/main.scss'
  ],
  modules: [
    '@nuxt/eslint',
    '@vite-pwa/nuxt',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@element-plus/nuxt',
    '@nuxt/icon'
  ],
  elementPlus: {
    importStyle: false
  },
  typescript: {
    strict: true
  },
  vite: {
    define: {
      'process.env.DEBUG': false
    }
  },
  nitro: {
    // Serve the replacement worker at the same URL as the old preview worker.
    publicAssets: isDeployPreview ? [{ dir: 'deploy-preview' }] : []
  },
  pwa: {
    disable: isDeployPreview,
    manifest: {
      name: APP_NAME,
      short_name: APP_NAME_SHORT,
      description: APP_DESCRIPTION,
      theme_color: '#1DA1F2',
      background_color: '#ffffff',
      icons: [
        {
          src: 'pwa-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: 'pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png'
        }
      ],
      display: 'standalone'
    }
  },
  piniaPluginPersistedstate: {
    storage: 'localStorage'
  }
})
