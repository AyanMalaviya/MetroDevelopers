import { execSync } from 'node:child_process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import webfontDownload from 'vite-plugin-webfont-dl';

const resolveBuildId = () => {
  const vercelSha = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7);
  let gitSha = vercelSha || '';
  if (!gitSha) {
    try {
      gitSha = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
        .toString()
        .trim();
    } catch {
      gitSha = 'local';
    }
  }
  const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
  return `${gitSha}-${stamp}`;
};

const BUILD_ID = resolveBuildId();
const BUILT_AT = new Date().toISOString();

const emitVersionJsonPlugin = () => ({
  name: 'metro-emit-version-json',
  apply: 'build',
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'version.json',
      source: JSON.stringify({ buildId: BUILD_ID, builtAt: BUILT_AT }, null, 2),
    });
  },
});

export default defineConfig(({ isSsrBuild }) => ({
  base: '/',

  define: {
    __APP_BUILD_ID__: JSON.stringify(BUILD_ID),
  },

  server: {
    proxy: {
      '/api': {
        target: 'https://www.metrodevelopers.co.in',
        changeOrigin: true,
      },
    },
  },

  plugins: [
    react(),

    // Skip version manifest, webfont download & PWA SW generation during Node SSR prerender pass
    ...(!isSsrBuild
      ? [
          emitVersionJsonPlugin(),
          // Self-hosts Google Fonts at build time — must come before VitePWA
          webfontDownload([
            'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
            'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&display=swap',
            'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap',
            'https://fonts.googleapis.com/css2?family=Kaushan+Script&display=swap',
          ]),
        ]
      : []),

    ...(!isSsrBuild
      ? [VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: [
        'favicon.ico', 'favicon.svg', 'robots.txt', 'apple-touch-icon.png',
        'icons/*.png', 'icons/*.svg',
      ],
      manifest: {
        name: 'Metro Enterprise',
        short_name: 'Metro Enterprise',
        description: 'Metro Enterprise — Industrial Shed for Sale in Moraiya, Changodar, Ahmedabad',
        theme_color: '#0b0b0d',
        background_color: '#0b0b0d',
        display: 'standalone',
        display_override: ['standalone', 'minimal-ui'],
        scope: '/',
        start_url: '/',
        orientation: 'any',
        categories: ['business', 'realestate'],
        lang: 'en-IN',
        icons: [
          { src: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-384x384.png', sizes: '384x384', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-192x192-maskable.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: '/icons/icon-512x512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ],
      },
      workbox: {
        clientsClaim: true,
        skipWaiting: true,
        cleanupOutdatedCaches: true,
        navigateFallback: null,
        maximumFileSizeToCacheInBytes: 15 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,ico,svg,woff2}'],
        globIgnores: ['images/**/*', 'icons/*.png', 'version.json'],
        runtimeCaching: [
          {
            urlPattern: /\/version\.json(?:\?.*)?$/i,
            handler: 'NetworkOnly',
          },
          {
            urlPattern: /^\/api\//i,
            handler: 'NetworkOnly',
          },
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'html-pages',
              networkTimeoutSeconds: 3,
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'google-fonts-stylesheets',
              expiration: { maxEntries: 5, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
              cacheableResponse: { statuses: [0, 200] },
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp|ico)$/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'images-cache',
              expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 7 },
            },
          },
          {
            urlPattern: /^https:\/\/maps\.googleapis\.com\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'maps-cache',
              networkTimeoutSeconds: 5,
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 },
            },
          },
        ],
      },
      devOptions: { enabled: false },
    })] : []),
  ],

  build: {
    sourcemap: isSsrBuild ? false : 'hidden',
    chunkSizeWarningLimit: 400,
    rollupOptions: isSsrBuild
      ? {}
      : {
          output: {
            manualChunks: {
              'react-vendor':    ['react', 'react-dom', 'react-router-dom'],
              'motion-vendor':   ['framer-motion'],
              'icons-vendor':    ['lucide-react', 'react-icons'],
              'countup-vendor':  ['react-countup'],
              'lightbox-vendor': ['yet-another-react-lightbox'],
              'three-vendor':    ['three'],
            },
          },
        },
  },
}));
