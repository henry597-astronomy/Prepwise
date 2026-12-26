import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['icons/intetance-logo.png', 'icons/intetance-logo-192.png', 'icons/intetance-logo-512.png', 'icons/intetance-logo-maskable-512.png'],
      manifest: {
        name: 'Prepwise MatricMaster',
        short_name: 'Prepwise',
        description: 'Offline-first Grade 12 matric examination preparation.',
        theme_color: '#080d22',
        background_color: '#080d22',
        display: 'standalone',
        start_url: './',
        scope: './',
        icons: [
          { src: './icons/intetance-logo-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: './icons/intetance-logo-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: './icons/intetance-logo-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        navigateFallback: 'index.html',
        clientsClaim: true,
        skipWaiting: true,
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{js,css,html,svg,png,webp}'],
      },
    }),
  ],
  resolve: {
    alias: { '@': '/src' },
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
