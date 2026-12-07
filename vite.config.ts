import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { fileURLToPath, URL } from 'node:url';

// GitHub Pages serveert de app onder /<repo>/. Lokaal is dat gewoon '/'.
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  base,
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version ?? '0.0.0'),
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          supabase: ['@supabase/supabase-js'],
          data: ['dexie', 'dexie-react-hooks', 'zod', 'uuid'],
        },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Athanor',
        short_name: 'Athanor',
        description: 'Stronger than yesterday.',
        lang: 'nl-BE',
        theme_color: '#101418',
        background_color: '#101418',
        display: 'standalone',
        orientation: 'portrait',
        start_url: base,
        scope: base,
        icons: [
          { src: 'pwa-192.png?v=2', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png?v=2', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-512.png?v=2', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Alleen de app-shell en statische assets. Geen Supabase/API-responses.
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        // Alleen het Latijnse lettertype vooraf laden: Grieks/Cyrillisch/Vietnamees worden niet gebruikt.
        globIgnores: ['**/inter-{cyrillic,cyrillic-ext,greek,greek-ext,vietnamese}-*.woff2'],
        navigateFallback: `${base}index.html`,
        navigateFallbackDenylist: [/^\/auth\//],
        runtimeCaching: [
          // Opstartbeelden per seizoen (2/12): bij eerste gebruik bewaren, zodat ze ook offline verschijnen.
          { urlPattern: ({ url }) => url.pathname.includes('/splash/') && url.pathname.endsWith('.jpg'), handler: 'CacheFirst',
            // 7/12 (zoals Aurum v85): altijd bij GitHub navragen ("no-cache"), anders kan een oud beeld uit de browsercache van ±10 min blijven hangen; nieuwe bewaarplek zodat elk toestel één keer opnieuw ophaalt.
            options: { cacheName: 'splash-seizoen-4', expiration: { maxEntries: 20 }, fetchOptions: { cache: 'no-cache' } as unknown as RequestInit } },
        ],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
