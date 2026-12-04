import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const rawSiteUrl =
    env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    process.env.URL ||
    ''
  const siteUrl = rawSiteUrl.replace(/\/+$/, '')

  return {
    plugins: [
      vue(),
      {
        name: 'inject-site-url-meta',
        transformIndexHtml(html) {
          const ogImage = siteUrl ? `${siteUrl}/og-preview.png` : '/og-preview.png'
          const canonical = siteUrl ? `${siteUrl}/` : ''
          return html
            .replace(/__OG_IMAGE__/g, ogImage)
            .replace(/__OG_URL__/g, canonical || '/')
        },
      },
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks: {
            vue: ['vue'],
            gsap: ['gsap'],
            supabase: ['@supabase/supabase-js'],
          },
        },
      },
    },
  }
})
