import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { fileURLToPath } from 'node:url'

export default defineConfig(({ mode }) => ({
  // الوضع التجريبي (npm run demo): Firebase وهمي ببيانات تجريبية داخل المتصفح
  resolve: mode === 'demo' ? {
    alias: {
      'firebase/app': fileURLToPath(new URL('./src/demo/fake-app.js', import.meta.url)),
      'firebase/auth': fileURLToPath(new URL('./src/demo/fake-auth.js', import.meta.url)),
      'firebase/firestore': fileURLToPath(new URL('./src/demo/fake-firestore.js', import.meta.url)),
    },
  } : undefined,
  plugins: [
    react(),
    tailwindcss(),
    // يجعل التطبيق قابلاً للتنزيل على الموبايل والكمبيوتر (PWA)
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'favicon.svg', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: 'Golden School - البوابة المدرسية',
        short_name: 'Golden School',
        description: 'منصة إدارة مدرسية متكاملة: الحضور، الجداول، الواجبات والعلامات',
        lang: 'ar',
        dir: 'rtl',
        theme_color: '#1e1b4b',
        background_color: '#1e1b4b',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        navigateFallback: '/index.html',
      },
      devOptions: { enabled: mode !== 'demo' },
    }),
  ],
}))
