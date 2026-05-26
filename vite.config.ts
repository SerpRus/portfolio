import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
          additionalData: `
            @use "sass:math";
            @use "sass:list";
            @use "@/scss/abstracts/_functions.scss" as *;
            @use "@/scss/abstracts/_mixins.scss" as *;
            @use "@/scss/abstracts/_variables.scss" as *;
            @use "@/scss/base/_fonts.scss" as *;
            @use "@/scss/base/_generic.scss" as *;
        `
      },
    },
  },
});
